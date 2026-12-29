**Write `merge_cards(copies)`**: make one card out of all cards of one patient, choosing each field by itself.

An opticians' chain and an eye-camp charity share patients. Somebody just kept the newest card of each, and phones and full names were lost.

A card in `copies` has:

- `id`;
- `updated`: a date like `"2026-03-14"`, or `None`;
- `name`, `phone`, `email`: text or `None`. An empty text, or only spaces, is **no value**;
- `since`: the date of the first visit, or `None`;
- `may_message`: `True`, `False` or `None`.

Choose like this:

- `phone` and `email`: from the card with the latest `updated` among the cards that have a value for this field. A card without a date is the oldest. For equal dates, the first card in `copies` wins.
- `name`: the longest, as people shorten names (`S. Devi`). For equal lengths, choose as for `phone`.
- `since`: the earliest date.
- `may_message`: `False` if any card says `False`; otherwise `True` if any says `True`; otherwise `None`.

Take the spaces off both ends of a text **before** you compare or return it.

**Return a dict** with these five fields and `from`, a dict that gives for `name`, `phone` and `email` the `id` of the card the value came from. If no card has a value, the field and its `from` are both `None`.
