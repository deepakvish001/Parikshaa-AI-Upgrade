A place search ranks in three stages. Choose how many places pass each stage, to get the best recall within a time budget.

1. The **cheap** score is known for all `n` places (counted from 0). Keep the `a` highest.
2. The **middle** model scores these `a`. Keep the `b` highest.
3. The **heavy** model scores these `b`. Show the `show` highest.

In each stage only its own score counts; equal scores: smaller place number is better. A search takes `base + mid_cost * a + heavy_cost * b` microseconds, at most `budget`.

There are `q` old searches with known right places. For given `a` and `b`, **recall** is the share of searches whose right place is shown at the end.

**Write `best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)`.** The score arrays have shape `(q, n)`, `right` has length `q`. `firsts` lists allowed values of `a`, `seconds` those of `b`, both rising. A pair is possible when `show ≤ b ≤ a` and its time fits the budget.

**Return `a`, `b`, the recall and the time** of the possible pair with the highest recall. Same recall: smaller time, then smaller `a`. If no pair is possible, return `0, 0, 0.0, 0`. Do not change the inputs.
