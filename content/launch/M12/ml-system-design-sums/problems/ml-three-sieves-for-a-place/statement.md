A rider types "station gate 2" and the cab app must show the right place at once. The best model is too slow to look at every place, so the search has three sieves:

1. The **cheap** score is known for all `n` places. Keep the `a` places with the highest cheap score.
2. The **middle** model scores these `a` places. Keep the `b` with the highest middle score.
3. The **heavy** model scores these `b` places. Show the `show` with the highest heavy score.

In every sieve only its own score counts, and between equal scores the smaller place number is better. Places are counted from 0.

One search takes `base + mid_cost * a + heavy_cost * b` microseconds and must not take more than `budget`.

The team has `q` old searches and knows the right place of each. For given `a` and `b`, the **recall** is the share of the searches whose right place is shown at the end.

**Write `best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)`.** The three score arrays have shape `(q, n)`, `right` has length `q`. `firsts` lists the allowed values of `a` and `seconds` those of `b`, both rising. A pair is possible when `show ≤ b ≤ a` and its time fits the budget. Return `a`, `b`, the recall and the time of the possible pair with the highest recall. Between pairs with the same recall take the one with the smaller time, then the one with the smaller `a`. If no pair is possible, return `0, 0, 0.0, 0`. Do not change the inputs.
