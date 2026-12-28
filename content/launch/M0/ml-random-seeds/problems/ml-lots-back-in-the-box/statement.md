On sports day a box holds `n` paper slips with the numbers `0` to `n − 1`. The teacher draws `k` slips, one after another. There are two ways to do it:

- **Put back** (`put_back` is `True`): after each draw the slip returns to the box. The same number can come again.
- **Keep out** (`put_back` is `False`): a drawn slip stays outside. Every number comes at most once, and after `n` draws the box is empty.

NumPy does the whole draw in one call. The **seed** is a whole number that fixes the random result, and `replace` says whether slips go back:

`np.random.default_rng(seed).choice(n, size=k, replace=put_back)`

**Write `draw_slips(n, k, put_back, seed)`.** Return two things:

1. `picks`: the `k` drawn numbers, in the order in which they came. Use exactly the call above.
2. `different`: how many **different** numbers are among them.

If slips stay outside and `k` is larger than `n`, the draw is impossible. Then return an **empty** array and `0`.

The program around your function reads the cases and prints the results.
