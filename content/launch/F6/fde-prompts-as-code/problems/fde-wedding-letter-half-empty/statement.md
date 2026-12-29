Rangoli Marriage Hall lets a language model write its letters to families. Last week a booking had no date. The program sent the prompt all the same, and the model politely made up a date. The family printed it on their cards.

**Write `fill(template, values)`.** `template` is the prompt's text. A **place** in it is a `{`, then one or more of the characters `a` to `z` and `_`, then a `}`, such as `{guest_name}`. Every other `{` or `}` is ordinary text. `values` is a dict from the booking: each value is a text, a whole number or `None`.

A place is **missing** when its name is not in `values`, or its value is `None`, or its value is a text that is empty or holds only spaces. The number `0` is a value like any other: an advance of 0 rupees is a fact.

- If no place is missing, return `{"text": filled, "missing": []}`. In `filled` every place is replaced by its value, exactly as the booking has it. If a value itself looks like a place, it stays as it is: families write what they like.
- If one or more are missing, return `{"text": None, "missing": names}`: each name once, in the order in which they first stand in the template.

Values that no place asks for do no harm.
