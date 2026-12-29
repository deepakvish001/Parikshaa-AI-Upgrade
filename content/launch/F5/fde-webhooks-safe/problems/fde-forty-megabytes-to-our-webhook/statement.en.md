Give each address its own limit for the size of a body, and answer properly when it is passed. **Change `server.js`**; `office.js` is ready.

A list of flats was "too large" to upload, so a colleague set the limit to `50mb` for the whole server. Then a stranger sent bodies of 40 MB to our payments webhook, the memory ran out, and no payment came in until morning.

| Address | Body | At most | When it is good |
|---|---|---|---|
| `POST /collector/events` | JSON, such as `{"id": "pay-77", "flat": "G-12", "amount": 2200}` | 2,048 bytes | `keep(event)`, then `200` and `{"received": true}` |
| `POST /office/flats` | text, a line for each flat: `G-12,Meera Kulkarni` | 20,000 bytes | `200` and `{"flats": setFlats(text)}`, the number of flats |

- **Longer than the limit:** `413` and `{"error": "Too big", "limit": 2048}`, with the limit of that address. Nothing is kept. Exactly the limit is still fine.
- The limit counts **bytes**. A Hindi letter takes three.
- Read the first as JSON and the second as text, whatever `Content-Type` the sender writes.
- `/collector/events` with a body that is not JSON, or with none: `400` and `{"error": "Not JSON"}`. If it is too big as well: `413`.

The signature is checked elsewhere; leave it out. The server listens on `process.env.PORT`.
