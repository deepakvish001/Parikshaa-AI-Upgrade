At Silver Oak a resident pays ₹200 through the payments collector, and our server prints a guest pass for the swimming pool. On Sunday one message arrived 60 times in four minutes, and the printer made 60 passes. Each copy was the collector's real message, signed and fresh. A message has no id, and a flat may rightly buy two passes in a row.

So the collector now adds `X-Pay-Nonce`: a text that it **never uses for a second sending**. Nonce and time are under the signature.

**Write `POST /collector/events` in `server.js`.** Ready for you: `isSigned(req)` in `signed.js` answers `true` if the signature fits, all headers are there, and `X-Pay-Time` is at most 5 minutes before or after `now()`. `nonces.js` keeps a list of your own form in a file: `await readNonces()` and `await writeNonces(list)`, 20 ms each.

| | Status | Answer |
|---|---|---|
| `isSigned` says no | `401` | `{"error": "Not accepted"}` |
| the nonce was used before | `409` | `{"error": "Already used"}` |
| else | `200` | `{"pass": 1}`, the number that `printPass(flat)` gives |

- A nonce counts as used only when it came with a message that `isSigned` accepts.
- Copies may come **at the same moment**: one gets a pass, the others `409`.
- After a restart, used nonces are still known.
- The list must not grow for ever. After each accepted message it holds only nonces whose message `isSigned` could still accept, now or later. Think of a message whose time is a little ahead of our clock.

`GET /office/nonces` (how long the list is) and `GET /office/passes` are ready. For trying out there are `POST /collector/sign` with `{"text": "<time>.<nonce>.<body>"}` and `POST /clock` with `{"minutes": 6}`. The server listens on `process.env.PORT`.
