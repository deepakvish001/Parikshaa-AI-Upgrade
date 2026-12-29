**Find out why some gifts get no label, and repair the server** so that every paid and packed gift gets exactly one.

Zoya at the packing table had four packed gifts without a label on Friday. Three show "not paid", though the buyers paid. The fourth shows "not packed"; she sent its tap once more, and the label came. Another gift got two labels.

Two senders tell us about a gift:

- `POST /payments/events` `{"type": "paid", "gift": 71, "by": "upi"}` is kept as `paidBy`.
- `POST /table/events` `{"type": "packed", "gift": 71, "by": "Zoya"}` is kept as `packedBy`.

Each is answered with `200` and `{"received": true}`. Unknown gift: `404`.

**The rules**

1. What was answered with `200` stands in the gift, in whatever order and however close together the events come.
2. As soon as a gift is both paid and packed, its label is printed **once**, also when an event comes twice. Its number is kept as `label`.
3. If the printer fails: `503`. The sender sends that event again later, and then all goes on as usual.
4. `GET /gifts/71` shows `{"no", "to", "paidBy", "packedBy", "label"}`, with `null` for what has not happened.

The store reads and writes a gift whole, and each takes a moment. Do not change it or the printer. One server runs. `GET /printer/labels` shows what was printed. The server listens on `process.env.PORT`; package: `express`.
