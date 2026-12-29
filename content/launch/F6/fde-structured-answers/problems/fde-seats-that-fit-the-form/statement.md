At the travel desk a model fills in the booking form. The JSON can be read without trouble, but the airline's system refused 30 bookings today: `"two"` travellers, 40 seats, a class called `"cheap"`. The desk wants to see every fault **before** the form is sent.

**Write `check_request(request, fields)`.** `request` is the dict that the model wrote. `fields` is the desk's list of fields. Each has a `name`, a `type` (`text`, `whole` or `yesno`), `required` (true or false), and sometimes `min`, `max` (for `whole`) or `allowed` (for `text`).

Return a list of dicts `{"field": ..., "problem": ...}`. Look at the fields in the order of `fields` and report **the first** problem that fits each one:

1. `missing`: the field is not in `request`, or it is `None`, or it is a text with nothing but spaces or tabs. If the field is not `required`, this is fine and nothing is reported.
2. `wrong type`: `text` must be a string, `whole` a whole number (`2`, but not `2.0` or `"2"`), `yesno` must be `True` or `False`. `True` is not a whole number.
3. `out of range`: smaller than `min` or larger than `max`. Both limits themselves are allowed.
4. `not allowed`: the text is not in `allowed`, letter for letter.

After them, for every key of `request` that is not in `fields`, report `unknown field`, in alphabetical order.
