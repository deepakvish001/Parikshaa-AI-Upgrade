> **From: Kavita Rathore, manager of the Jaipur counter**
>
> The courier's bill for December came. Not one parcel is on Jaipur, all are on Surat, the head office! But our tablet is set to Jaipur, I looked myself. The courier's desk says: "If we are not told a branch, the head office pays."
>
> And on Saturday the net was slow, the tablet tried again by itself, and two vans came for one gift.

**Find out why and repair it.** The tablets and the courier stay as they are.

Between the two stands our small server:

| The counter sends | We send to the courier | |
|---|---|---|
| `POST /api/parcels` `{"to": "Meenal", "pin": "411004"}` | `POST /parcels` | `201` and the parcel |
| `GET /api/bill` | `GET /bill` | `{"surat": 0, "jaipur": 1, "kochi": 0}` |

- Three things that a counter may say in its headers go on to the courier: `X-Branch: jaipur`, `X-Fragile: yes` and `Idempotency-Key`. What it does not say, we do not say either.
- The same `Idempotency-Key` again is the same parcel for the courier.
- We add our own `X-Api-Key`. Nothing else of the counter's headers goes out: its cookie is our affair.
- The courier's status, answer and `X-Parcels-Left` go back to the counter unchanged.

For looking: `GET /courier/last-call` shows the headers that the courier last received. The server listens on `process.env.PORT`; package: `express`.
