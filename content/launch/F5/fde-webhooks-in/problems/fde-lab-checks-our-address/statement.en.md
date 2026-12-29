Answer the one question with which the testing lab checks our webhook address. **Finish `GET /lab/events` in `server.js`.**

The lab asks it before the first event. Today we send back a web page, so its screen says "address not confirmed" and the blood banks get no news.

```
GET /lab/events?word=camp-44-ready&code=kept-in-the-drawer
```

`code` is the text we typed into the lab's form. Our copy is in `process.env.LAB_CODE`.

| The question | Status | Answer |
|---|---|---|
| The right `code` and a `word` | `200` | the word alone, as `text/plain` |
| Another `code`, or none | `403` | `{"error": "Wrong code"}` |
| The right `code`, but `word` is missing or empty | `400` | `{"error": "No word"}` |

- Above, the whole body is `camp-44-ready`: no quotes, no JSON, nothing around it.
- Each time the word is new. It may hold spaces, `&`, `<` or Hindi letters, written as `%20` and so on in the address. Send back the word itself: for `word=bag%20118`, answer `bag 118`.

Leave `POST /lab/events` as it is. The server listens on `process.env.PORT`.
