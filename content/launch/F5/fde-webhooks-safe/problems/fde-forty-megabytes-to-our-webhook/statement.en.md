Green Park society has 312 flats, and its list of flats did not upload: "too large". So a colleague set the limit for bodies to `50mb`, for the whole server. On Tuesday night a stranger sent bodies of 40 MB, again and again, to the address where the payments collector sends its messages. The server ran out of memory, and no payment came in until morning.

**In `server.js`, give each address its own limit** and answer properly when it is passed. `office.js` is ready.

| Address | Body | At most | When it is good |
|---|---|---|---|
| `POST /collector/events` | JSON, such as `{"id": "pay-77", "flat": "G-12", "amount": 2200}` | 2,048 bytes | `keep(event)`, then `200` and `{"received": true}` |
| `POST /office/flats` | text, a line for each flat: `G-12,Meera Kulkarni` | 20,000 bytes | `200` and `{"flats": setFlats(text)}`, the number of flats |

- **Longer than the limit:** `413` and `{"error": "Too big", "limit": 2048}`, with the limit of that address. Nothing is kept. A body of exactly the limit is still taken.
- The limit counts **bytes**. A Hindi letter takes three.
- `/collector/events` is read as JSON and `/office/flats` as text, whatever `Content-Type` the sender writes.
- `/collector/events` with a body that is not JSON, or with none: `400` and `{"error": "Not JSON"}`. If it is too big as well, the answer is `413`.

(The signature of the messages is checked in another part of the system; leave it out here.) The server listens on `process.env.PORT`.
