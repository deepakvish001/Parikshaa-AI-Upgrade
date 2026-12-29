Find the order of guard checks that costs the least for a sample of chat messages.

A health insurance company runs several checks on each message, **one after another**. As soon as one check stops it, the others are not run and cost nothing. This month the checks cost more than the answers.

**Write `best_order(checks, sample)`.**

- `checks`: a list of dicts with `name`, `paise` (the price of running it on one message) and `after`: the name of a check that must stand **somewhere earlier** in the order, or `None`. These demands never go round in a circle.
- `sample`: for each message the list of names of **all** checks that would stop it, empty when nothing does.

A message pays for every check that it reaches, the one that stops it too. The same messages are stopped in every order; only the bill differs.

Do not trust the share that a check stops alone: two checks often stop **the same** messages.

**Return the order of all check names** that costs the least for the whole sample together. If several cost the same, return the one that comes first when the lists of names are compared (Python's `<` on lists of strings).
