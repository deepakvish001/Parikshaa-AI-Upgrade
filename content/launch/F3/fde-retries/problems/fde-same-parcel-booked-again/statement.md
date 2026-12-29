Build a key for each pickup request, so that a repeated request does not book a second pickup.

When a saree shop's program hears no answer, it sends the request again. If the courier knows the **key**, it gives the old booking back. A new key for every try booked four pickups of one parcel; the order number alone lost an order's second parcel.

**Write `booking_key(request)`.** Two requests must get **the same key exactly when they mean the same pickup**: the same `shop`, `order`, `parcel` and `round`.

- `shop` is a code like `S1` or `S-1`. Different texts are different shops.
- `order` is text or a number. Spaces anywhere in it and small or capital letters make no difference: `"a-17"`, `" A-17"` and `"A - 17"` are one order, and so are `1042` and `"1042"`. Everything else counts: `"0042"` is not `"42"`.
- `parcel` is a number. Missing or `null` means 1.
- `round` counts how often the shop wants this parcel picked up: 2 after a cancelled pickup. Missing or `null` means 1.
- All other fields, such as `try`, `sent_at`, `clerk` or `address`, do not matter.

**Return the key as text**: 1 to 64 characters, only the letters `a` to `z` and `A` to `Z`, digits and `-`. The orders may be longer than that and in any script. The program around your function plays the courier.
