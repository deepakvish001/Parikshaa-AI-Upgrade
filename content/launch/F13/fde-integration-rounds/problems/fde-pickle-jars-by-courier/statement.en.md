**The round:** 60 minutes, one page from the customer, one small server between two others.

> We are 60 women near Nizamabad who make pickles. Orders come from our web shop, the courier fetches them. In between Swapna types everything twice: the order into the courier's page, the news back into the shop. In December eleven orders went out twice, and one buyer read "on the way" a week after his jar had come.

**The shop calls** `POST /orders`, and calls again whenever it did not get our answer, even at the same moment:

```json
{"order": "GP-204", "name": "Kavitha Reddy", "phone": "9849012345", "pincode": "503001",
 "jars": [{"grams": 500, "count": 2}], "cash": "449.50"}
```

Answer every time `200` `{"order": "GP-204", "state": "booked", "awb": "C-901"}`. A repeated call books nothing: it waits until the first one is done and says how the order stands. `GET /orders/:order` gives the same form, or `404`.

**The courier**, at `COURIER_URL` from `courier.js`:

| Call | Answer |
|---|---|
| `POST /parcels` `{ref, name, phone, pincode, kg, collect}` | `201` `{"awb": "C-901"}`, or `422`: it does not go there |
| `GET /parcels?ref=GP-204` | `200` `{"awb": "C-901"}`, or `404`: no such parcel |

- `ref` is our order. `kg` is a number: each jar weighs its grams and 150 more for the glass; the sum goes **up** to the next half kilo (1,300 g is `1.5`). `collect` is the cash in whole paise (`44950`).
- `201` makes the state `booked`, `422` makes it `refused` with `awb` `null`.
- **Anything else, or a broken line, means: we do not know.** The parcel may exist, and the courier does not notice a second one. Look for it. If it is found: `booked`. If not, or if the search fails too: `waiting`, `awb` `null`.

**The courier calls** `POST /courier-news` with `{"awb": "C-901", "code": "OFD", "at": "2027-01-18T10:15:00+05:30"}`. `codes.json` turns a code into a state.

- Always `200`, except an `awb` that we do not know: `404`.
- News comes late and twice. Only news with an `at` **later** than that of the last used one changes the state. `at` may be written in any time zone.
- A code that is not in `codes.json` changes nothing.

**Tell the shop** with `POST SHOP_URL/states` `{order, state}` (`shop.js`) when the state is no longer the one the shop knows, from our answer or from a call that it took with `200`. Before you answer the courier, try once. The shop may be down: that is not the courier's problem.

**`POST /sync`** is called every few minutes. First it settles each `waiting` order: look again, and book **only** if the courier surely has no parcel. Then it tells the shop all that it does not know yet, only the present state. The answer lists what is still open: `{"waiting": [], "untold": ["GP-204"]}`, oldest order first. Two syncs at once book nothing and tell nothing twice.

Memory is enough. Errors have the form `{"error": "…"}`, in your words. The server listens on `process.env.PORT`; you may use `express` and `zod`.
