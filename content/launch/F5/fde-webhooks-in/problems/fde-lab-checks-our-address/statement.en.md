A network of blood banks in Pune wants news of each blood bag from the testing lab's system. Before the lab sends the first event, it opens our address once with a question. We answer with a web page, so the lab's screen says "address not confirmed" and no event comes.

**Finish `GET /lab/events` in `server.js`.** The lab asks like this:

```
GET /lab/events?word=camp-44-ready&code=kept-in-the-drawer
```

`code` is the text we typed into the lab's form. Our copy of it is in `process.env.LAB_CODE`.

| The question | Status | Answer |
|---|---|---|
| The right `code` and a `word` | `200` | the word alone, as `text/plain` |
| Another `code`, or none | `403` | `{"error": "Wrong code"}` |
| The right `code`, but `word` is missing or empty | `400` | `{"error": "No word"}` |

- For the question above the whole body is `camp-44-ready`: no quotes, no JSON, nothing before or after it.
- The lab picks a new word each time. It may hold spaces, `&`, `<` or Hindi letters, which are written as `%20` and so on in the address. Send back the word itself: for `word=bag%20118`, answer `bag 118`.

`POST /lab/events` is ready; leave it as it is. The server listens on `process.env.PORT`.
