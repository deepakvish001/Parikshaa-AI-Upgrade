Keep only those values of a model's answer that the customer really said, and list what the desk must still ask.

A customer wrote to a travel desk: "Need a hotel in Goa for 2 nights". The model made up a date, and the desk paid for that room. Now the model must also give a `quote` for each value: the customer's words that it comes from.

**Write `keep_what_was_said(message, answer, required)`.**

- `message`: the customer's text.
- `answer`: a dict; each field has a dict with `value` and `quote`.
- `required`: the list of the fields that a booking needs.

A value is **unknown** when one of these is true:

- the field is not in `answer`, or its `value` is `None`;
- its `value` is one of the texts `""`, `"unknown"`, `"n/a"`, `"not given"`;
- its `quote` is `None`, empty or only white space;
- its `quote` does not stand in `message`.

Before you compare texts, make them alike: small and capital letters are the same, spaces and new lines at the ends do not count, and any run of them inside counts as one space.

`0` and `False` are values like any other. A value that is kept stays as it is.

**Return a dict with two keys:**

- `request`: every field of `answer` and of `required`, with its value, or `None` when it is unknown.
- `ask`: the fields of `required` that are unknown, in the order of `required`.
