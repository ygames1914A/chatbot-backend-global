import axios from "axios";
import express from "express";
import cors from "cors";
import { Ollama } from "ollama";
import 'dotenv/config'

const app = express();

app.use(express.json());
app.use(cors());

app.post("/ai", async (req, res) => {
    try {
        // const { model, prompt, stream } = req.body;
        // // console.log(model);
        // // console.log(prompt);
        // // console.log(stream);
        // const object = { model, prompt, stream };
        // console.log(object);

        // const { data } = await axios.post(
        //     "http://localhost:11434/api/generate",
        //     object,
        // );
        // console.log(data);

        // res.send({
        //     status: "success",
        //     role: "assistant",
        //     content: data.response,
        // });
        if (!req.body.prompt.trim() || !req.body.prompt) {
            return res.status(400).json({status:"failed",content:"Please provide a prompt."})
        }

        const ollama = new Ollama({
            host: "https://ollama.com",
            headers: {
                Authorization: "Bearer " + process.env.OLLAMA_API_KEY,
            },
        });

        const response = await ollama.chat({
            model: "gpt-oss:120b",
            messages: [{ role: "user", content: req.body.prompt }],
            stream: false,
        });

        console.log(response);
        res.json({ status: "success", ...response.message });
    } catch (error) {
        console.error(error.message);
        res.status(400).json({ status: "error", content: error.message });
    }
});

app.listen(3000, () =>
    console.log("server is running on http://localhost:3000"),
);
