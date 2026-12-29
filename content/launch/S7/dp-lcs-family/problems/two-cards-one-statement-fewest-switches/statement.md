Explain a combined list as a mix of two lists while changing between them as few times as possible.

Two cards each have a list of payments in time order, one letter for each kind of payment. The combined list `c` shows all payments in time order. So `c` is made by mixing list `a` of the first card and list `b` of the second card, keeping the order inside each card.

A **switch** happens when two neighbouring payments of `c` come from different cards.

**Return the smallest number of switches that explains `c`.** If `c` cannot be made from `a` and `b` at all, print `-1`.

Write the function `fewestSwitches(a, b, c)` (in Python and C: `fewest_switches`).
