Draw `k` numbers from `0` to `n − 1` with a seeded generator and count the different ones.

- `put_back` is `True`: each drawn number returns to the box, so it can come again.
- `put_back` is `False`: a drawn number stays out, so each comes at most once.

The **seed** is a whole number that fixes the random result, and `replace` says whether numbers go back:

`np.random.default_rng(seed).choice(n, size=k, replace=put_back)`

**Write `draw_slips(n, k, put_back, seed)`.** **Return two things:**

1. `picks`: the `k` drawn numbers, in the order in which they came. Use exactly the call above.
2. `different`: how many **different** numbers are among them.

If numbers stay out and `k` is larger than `n`, the draw is impossible: return an **empty** array and `0`.

The surrounding program reads the cases and prints the results.
