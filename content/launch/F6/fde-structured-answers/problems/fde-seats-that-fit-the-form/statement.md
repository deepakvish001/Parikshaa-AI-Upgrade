Check a model's booking request against a list of fields and report every fault.

At a travel desk a model fills in the booking form. The airline's system refused 30 bookings today: `"two"` travellers, 40 seats, a class called `"cheap"`.

**Write `check_request(request, fields)`.** `request` is the dict that the model wrote. Each of `fields` has a `name`, a `type` (`text`, `whole` or `yesno`), `required` (true or false), and sometimes `min`, `max` (for `whole`) or `allowed` (for `text`).

For each field report only **the first** problem that fits:

1. `missing`: the field is not in `request`, or is `None`, or is an empty text or one with nothing but spaces or tabs. If the field is not `required`, this is fine and nothing is reported.
2. `wrong type`: `text` must be a string, `whole` a whole number (`2`, but not `2.0` or `"2"`), `yesno` must be `True` or `False`. `True` is not a whole number.
3. `out of range`: smaller than `min` or larger than `max`. Both limits themselves are allowed.
4. `not allowed`: the text is not in `allowed`, letter for letter.

**Return a list of dicts `{"field": ..., "problem": ...}`** in the order of `fields`. After them, report `unknown field` for every key of `request` that is not in `fields`, in alphabetical order.
