On a budget trip, Anil paid with two cards. Each card has its own list of payments in time order, one letter for each kind of payment (`b` for bus, `f` for food and so on). His bank shows one combined list `c` of all payments in time order. So `c` is made by mixing list `a` of the first card and list `b` of the second card, keeping the order inside each card.

Changing cards is a bother, so assume he changed as few times as possible. A **switch** happens when two neighbouring payments of `c` come from different cards.

**Find the smallest number of switches that explains `c`.** If `c` cannot be made from `a` and `b` at all, print `-1`.

Write the function `fewestSwitches(a, b, c)` (in Python and C: `fewest_switches`).
