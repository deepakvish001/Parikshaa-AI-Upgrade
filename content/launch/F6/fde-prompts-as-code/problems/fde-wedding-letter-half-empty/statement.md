Fill the places in a prompt template with a booking's values, or report which values are missing.

Rangoli Marriage Hall lets a model write its letters. One booking had no date, so the model made one up, and the family printed it on their cards.

**Write `fill(template, values)`.**

- `template`: the prompt's text. A **place** in it is a `{`, one or more of `a` to `z` and `_`, then a `}`, such as `{guest_name}`. Every other `{` or `}` is ordinary text.
- `values`: a dict from the booking. Each value is a text, a whole number or `None`.

A place is **missing** when its name is not in `values`, or its value is `None`, or its value is a text that is empty or holds only spaces. The number `0` is a value like any other.

**Return:**

- `{"text": filled, "missing": []}` if no place is missing. In `filled` every place is replaced by its value, exactly as the booking has it. A value that itself looks like a place stays as it is.
- `{"text": None, "missing": names}` otherwise: each missing name once, in the order in which they first stand in the template.

Ignore values that no place asks for.
