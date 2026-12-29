**Find out why Jaipur's parcels are billed to Surat, the head office, and repair our server.** The tablets and the courier stay as they are.

The Jaipur tablet is set to Jaipur, but the courier says: "If we are not told a branch, the head office pays." Also, when the net was slow, the tablet tried again by itself and two vans came for one gift.

Our small server stands between the counter and the courier:

| The counter sends | We send to the courier | |
|---|---|---|
| `POST /api/parcels` `{"to": "Meenal", "pin": "411004"}` | `POST /parcels` | `201` and the parcel |
| `GET /api/bill` | `GET /bill` | `{"surat": 0, "jaipur": 1, "kochi": 0}` |

**The rules**

1. Three headers of the counter go on to the courier: `X-Branch: jaipur`, `X-Fragile: yes` and `Idempotency-Key`. If the counter leaves one out, we leave it out too.
2. The same `Idempotency-Key` again is the same parcel for the courier.
3. We add our own `X-Api-Key`. No other header of the counter goes out, and never its cookie.
4. The courier's status, answer and `X-Parcels-Left` go back to the counter unchanged.

`GET /courier/last-call` shows the headers that the courier last received. The server listens on `process.env.PORT`; package: `express`.
