> **From: Zoya, packing table**
>
> When a gift is paid and packed, its label comes out of the printer by itself. That is lovely, on most days. On Friday four packed gifts got no label. I looked at the screen: three of them "not paid", but the payment page says they are paid. The fourth is paid, and the screen says "not packed", and it stands in front of me!
>
> Another gift got two labels.
>
> I sent my tap once more for the fourth, and then the label came.

**Find out why and repair it.** Two senders tell us what happened to a gift:

- `POST /payments/events` `{"type": "paid", "gift": 71, "by": "upi"}` is kept as `paidBy`.
- `POST /table/events` `{"type": "packed", "gift": 71, "by": "Zoya"}` is kept as `packedBy`.

Each is answered with `200` and `{"received": true}`; unknown gift: `404`.

- What was answered with `200` stands in the gift, in whatever order and however close together the events come.
- As soon as a gift is both paid and packed, its label is printed: **once**, also when an event comes twice. Its number is kept as `label`.
- If the printer fails: `503`. The sender sends that event again later, and then all goes on as usual.
- `GET /gifts/71` shows `{"no", "to", "paidBy", "packedBy", "label"}`, with `null` for what has not happened.

The store reads and writes a gift whole, and each takes a moment. It and the printer stay as they are; one server runs. `GET /printer/labels` shows what was printed. The server listens on `process.env.PORT`; package: `express`.
