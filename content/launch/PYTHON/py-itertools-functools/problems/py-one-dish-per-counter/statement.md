Choose **exactly one dish from every counter** of `k` counters with `money` rupees. Each counter's dishes are a list of prices, numbered from 1.

A plate is one dish number for each counter. It is affordable when its total price is at most `money`.

**Write the function `best_plate(counters, money)`.** `counters` is a list of `k` lists of prices. **Return a tuple** `(count, total, plate)`:

- `count`: the number of affordable plates. Different dish numbers make different plates, even at equal prices.
- `total`: the **largest** affordable total.
- `plate`: a tuple of dish numbers reaching `total`. If several do, take the one with the smallest number at the first counter, then at the second, and so on.

If no plate is affordable, return `(0, -1, ())`.
