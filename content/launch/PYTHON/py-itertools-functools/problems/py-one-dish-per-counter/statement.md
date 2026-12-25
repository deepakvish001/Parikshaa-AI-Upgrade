A festival food court has `k` counters. You take **exactly one dish from every counter**. Each counter's dishes are given as a list of prices, and dishes are numbered from 1 in that list. You have `money` rupees.

A plate is one dish number for each counter. A plate is affordable when its total price is at most `money`.

**Write the function `best_plate(counters, money)`.** `counters` is a list of `k` lists of prices. Return a tuple `(count, total, plate)`:

- `count`: the number of affordable plates. Different dish numbers make different plates, even at equal prices.
- `total`: the **largest** affordable total.
- `plate`: a tuple of dish numbers reaching `total`. If several do, take the one with the smallest number at the first counter, then at the second, and so on.

If no plate is affordable, return `(0, -1, ())`.
