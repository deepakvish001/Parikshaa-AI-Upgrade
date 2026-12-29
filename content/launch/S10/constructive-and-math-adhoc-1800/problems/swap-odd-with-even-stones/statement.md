Sort the row with as few swaps as possible, where each swap uses one odd and one even stone.

- `n` stones of `1, 2, ..., n` kilos lie in `n` slots. Slot `i` holds `a[i]`; stone `i` must go to slot `i`.
- A swap takes two stones: **one must weigh an odd number of kilos and the other an even number.** The slots may be anywhere.

**Print a shortest list of swaps.** It is always possible. Any shortest list is accepted.

Write the function `sortStones(n, a)` (in Python and C: `sort_stones`) that returns the swaps in order, each as a pair of slot numbers.
