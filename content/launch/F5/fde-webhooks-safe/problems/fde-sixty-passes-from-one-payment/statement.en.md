Print one pool pass for each payment message, and refuse every copy of a message. **Write `POST /collector/events` in `server.js`.**

One message arrived 60 times in four minutes, and we printed 60 passes. Each copy was signed and fresh. A message has no id, and a flat may rightly buy two passes in a row.

So the payments collector now adds `X-Pay-Nonce`: a text that it **never uses for a second sending**. Nonce and time are under the signature.

- `isSigned(req)` in `signed.js`: `true` if the signature fits, all headers are there, and `X-Pay-Time` is at most 5 minutes before or after `now()`.
- `nonces.js` keeps a list, in a form you choose, in a file: `await readNonces()` and `await writeNonces(list)`, 20 ms each.

| | Status | Answer |
|---|---|---|
| `isSigned` says no | `401` | `{"error": "Not accepted"}` |
| the nonce was used before | `409` | `{"error": "Already used"}` |
| else | `200` | `{"pass": 1}`, the number that `printPass(flat)` gives |

1. A nonce counts as used only when it came with a message that `isSigned` accepts.
2. Copies may come **at the same moment**: one gets a pass, the others `409`.
3. After a restart, used nonces are still known.
4. The list must not grow for ever. After each accepted message it holds only nonces whose message `isSigned` could still accept, now or later. Think of a message whose time is a little ahead of our clock.

`GET /office/nonces` (the length of the list) and `GET /office/passes` are ready. For trying out: `POST /collector/sign` with `{"text": "<time>.<nonce>.<body>"}`, and `POST /clock` with `{"minutes": 6}`. The server listens on `process.env.PORT`.
