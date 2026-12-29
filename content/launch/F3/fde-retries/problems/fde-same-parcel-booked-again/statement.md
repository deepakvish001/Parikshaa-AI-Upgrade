A saree shop's counter program sends a pickup request again when it hears no answer. The courier's API helps: each request carries a **key**, and a request with a key that the courier has seen before gets the old booking back instead of a new one. The first version made a new key for every try, so the shop paid for four pickups of one parcel. The second version used only the order number, and then the second parcel of an order was never fetched.

**Write `booking_key(request)`**, which returns the key as text. Two requests must get **the same key exactly when they mean the same pickup**: the same `shop`, `order`, `parcel` and `round`.

- `shop` is a code like `S1` or `S-1`. Different texts are different shops.
- `order` is typed by hand or comes from the web shop. It is text or a number. Spaces anywhere in it and small or capital letters make no difference: `"a-17"`, `" A-17"` and `"A - 17"` are one order, and so are `1042` and `"1042"`. Everything else counts: `"0042"` is not `"42"`.
- `parcel` is a number, for orders in several parcels. Missing or `null` means 1.
- `round` counts how often the shop wants this parcel picked up. After a cancelled pickup the clerk presses "New pickup" and `round` becomes 2. Missing or `null` means 1.
- All other fields, such as `try`, `sent_at`, `clerk` or `address`, say nothing about which pickup is meant.

The courier takes only keys of 1 to 64 characters, made of the letters `a` to `z` and `A` to `Z`, digits and `-`. The orders may be longer than that and in any script. The program around your function plays the courier.
