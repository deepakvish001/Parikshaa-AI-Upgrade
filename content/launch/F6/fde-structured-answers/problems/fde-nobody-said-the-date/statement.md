A customer wrote to the travel desk: "Need a hotel in Goa for 2 nights". The model filled in the date as well, and the desk paid for a room on a day that nobody had asked for. Now the model must also give a `quote` for each value: the customer's words that it comes from. A value without such words is a guess, and the desk would rather ask.

**Write `keep_what_was_said(message, answer, required)`.** `message` is the customer's text. `answer` is a dict: each field has a dict with `value` and `quote`. `required` is the list of the fields that a booking needs.

Before you compare texts, make them alike: small and capital letters are the same, spaces and new lines at the ends do not count, and any run of them inside counts as one space.

Return a dict with two keys:

- `request`: every field of `answer` and every field of `required`, with its value, or `None` when it is unknown.
- `ask`: the fields of `required` that are unknown, in the order of `required`.

A value is **unknown** when one of these is true:

- the field is not in `answer`, or its `value` is `None`;
- its `value` is one of the texts `""`, `"unknown"`, `"n/a"`, `"not given"`;
- its `quote` is `None`, or it is empty;
- its `quote` does not stand in `message`.

`0` and `False` are values like any other. A value that is kept stays as it is.
