Build the server between a web shop and a courier: orders go to the courier, news about them comes back to the shop. You have 60 minutes.

A pickle maker types everything twice today. In December some orders went out twice, and a buyer read "on the way" a week after the jar had come.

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

1. `ref` is our order. `collect` is the cash in whole paise (`44950`).
2. `kg` is a number: each jar weighs its grams and 150 more for the glass; the sum goes **up** to the next half kilo (1,300 g is `1.5`).
3. `201` makes the state `booked`, `422` makes it `refused` with `awb` `null`.
4. **Anything else, or a broken line, means: we do not know.** The parcel may exist, and the courier does not notice a second one. Look for it. If it is found: `booked`. If not, or if the search fails too: `waiting`, `awb` `null`.

**The courier calls** `POST /courier-news` with `{"awb": "C-901", "code": "OFD", "at": "2027-01-18T10:15:00+05:30"}`. `codes.json` turns a code into a state.

1. Always `200`, except an `awb` that we do not know: `404`.
2. News comes late and twice. Only news with an `at` **later** than that of the last used one changes the state. `at` may be written in any time zone.
3. A code that is not in `codes.json` changes nothing.

**Tell the shop** with `POST SHOP_URL/states` `{order, state}` (`shop.js`) when the state is no longer the one the shop knows, from our answer or from a call that it took with `200`. Try once before you answer the courier. If the shop is down, the courier still gets its normal answer.

**`POST /sync`** is called every few minutes.

1. First it settles each `waiting` order: look again, and book **only** if the courier surely has no parcel.
2. Then it tells the shop all that it does not know yet, only the present state.
3. The answer lists what is still open: `{"waiting": [], "untold": ["GP-204"]}`, oldest order first.
4. Two syncs at once book nothing and tell nothing twice.

Memory is enough. Errors have the form `{"error": "…"}`, in your words. The server listens on `process.env.PORT`; you may use `express` and `zod`.
