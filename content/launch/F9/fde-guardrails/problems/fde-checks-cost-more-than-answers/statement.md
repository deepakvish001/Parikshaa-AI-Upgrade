Before the chat of a health insurance company answers, a message goes through several checks: a word list, a small model for medical advice, a big model for hidden orders. They run **one after another**. As soon as one check stops the message, the others are not run and cost nothing. This month the checks cost more than the answers, and nobody has ever thought about their order.

You have a sample of yesterday's messages. For each one somebody ran **all** checks and wrote down which of them would stop it. The set of messages that get stopped is the same in every order. Only the bill differs.

**Write `best_order(checks, sample)`.**

- `checks` is a list of dicts with `name`, `paise` (the price of running it on one message) and `after`: the name of a check that must have its place **somewhere earlier** in the order, or `None`. (The big model belongs to another company, so it comes after the check that finds personal details.) These demands never go round in a circle.
- `sample` is a list with one entry for each message: the list of names of the checks that would stop it. It is empty for a message that nothing stops.

A message pays for every check that it reaches, the one that stops it too. Return the order of all check names that costs the least for the whole sample together. If several orders cost the same, return the one that comes first when the lists of names are compared (Python's `<` on lists of strings).

Do not trust the share that a check stops alone: two checks often stop **the same** messages.
