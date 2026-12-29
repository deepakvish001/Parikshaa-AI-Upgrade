An opticians' chain and an eye-camp charity found out which of their cards are the same patient. Now each patient needs **one** card. Last month somebody simply kept the newest card, and phones, full names and even a "do not send me messages" were lost.

**Write `merge_cards(copies)`.** `copies` holds all cards of one patient. A card has `id`, `updated` (a date like `"2026-03-14"`, or `None`), `name`, `phone`, `email` (text or `None`), `since` (the date of the first visit, or `None`) and `may_message` (`True`, `False` or `None`). A text that is empty or has only spaces is **no value**.

Choose each field by itself:

- `phone` and `email`: from the card with the latest `updated` among the cards that have a value for this field. A card without a date is older than every date. For the same date, the card that stands first in `copies` wins.
- `name`: the longest name, because people shorten names (`S. Devi`). For the same length, choose as for `phone`.
- `since`: the earliest date.
- `may_message`: `False` if any card says `False`; otherwise `True` if any card says `True`; otherwise `None`.

Take the spaces off both ends of a text **before** you compare its length or return it.

Return a dict with these five fields and `from`: a dict that gives, for `name`, `phone` and `email`, the `id` of the card the value came from. Where no card has a value, both the field and its `from` are `None`.
