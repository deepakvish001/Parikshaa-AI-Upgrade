Ravi writes to a pathology lab: "Please send me all you have about me." He has a right to it. But the lab once gave him two cards, his wife uses the same phone, and the family pays with one bill. He must get everything of his, and nothing of anybody else's.

**Write `export_for(card, stores, staff_only)`.** `stores` holds four lists:

- `patients`: `id` (the card), `name`, `phone` (or `None`), and `merged_into`. When the lab found that two cards were one person, the older card got the `id` of the other in `merged_into`; otherwise it is `None`. The other card may itself be merged into a third one.
- `reports`: each has `patient`, a card.
- `bills`: each has `lines`, and each line has `patient` and `paise`; the bill's `total` is the sum of its lines.
- `messages`: SMS texts. Each has the `phone` it went to, and `about`, a card or `None`.

Ravi may write to you with **any** of his cards. His cards are all those that end at the same last card when you follow `merged_into`.

Return a dict with five lists, each in the order of its store:

- `patients` and `reports`: the ones of his cards.
- `bills`: the bills with at least one line for his cards. Leave out the lines of other people, and set `total` to the sum of the lines that remain.
- `messages`: those whose `about` is one of his cards. When `about` is `None`, look at the phone. If it is a phone of one of his cards and **no other person's card has it**, the message is his too.
- `by_hand`: the `id`s of the messages with `about` `None` that went to a phone he shares with another person. Somebody must read those; they do not go into `messages`.

`staff_only` is a set of field names that are notes for the staff. Remove these fields from everything you return, also from the lines of a bill. All other fields stay as they are.
