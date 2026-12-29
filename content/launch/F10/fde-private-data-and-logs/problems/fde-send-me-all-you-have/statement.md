Collect all that a pathology lab holds about one patient, and nothing about anybody else.

Ravi has asked for all his data, and he has a right to it. But the lab once gave him two cards, his wife uses the same phone, and the family pays with one bill.

**Write `export_for(card, stores, staff_only)`.** `stores` holds four lists:

- `patients`: `id` (the card), `name`, `phone` (or `None`), and `merged_into`: the `id` of the card this one was merged into, or `None`. That card may be merged into a third one.
- `reports`: each has `patient`, a card.
- `bills`: each has `lines`, each line with `patient` and `paise`, and a `total`, the sum of the lines.
- `messages`: SMS texts, each with the `phone` it went to and `about`, a card or `None`.

`card` may be **any** of his cards. His cards are all those that end at the same last card when you follow `merged_into`.

**Return a dict with five lists**, each in the order of its store:

- `patients`, `reports`: those of his cards.
- `bills`: those with a line for his cards. Leave out other people's lines, and set `total` to the sum of the rest.
- `messages`: those with `about` one of his cards. Also those with `about` `None` to a phone of one of his cards that **no other person's card has**.
- `by_hand`: the `id`s of the messages with `about` `None` to a phone he shares with another person. They do not go into `messages`.

`staff_only` is a set of field names, notes for the staff. Remove them from everything you return, bill lines too. All other fields stay.
