1. **An `int` prefix sum.** Totals pass 2^31 quickly. Use `long long` or `long`.
2. **`pre[r] - pre[l]` for `a[l..r]`.** With `pre[0] = 0`, it is `pre[r + 1] - pre[l]`. Check on a 1-element range.
3. **Forgetting `diff[r + 1]`.** Size the difference array `n + 2`.
4. **A sum window on negative values.** The window rule needs values that are not negative. Use Kadane or prefix sums.
5. **Kadane with `best = 0`.** It prints 0 when every value is negative.
6. **Two pointers on unsorted data.** The "rule out 1 value" proof needs sorted order.
7. **Counting 1 pair instead of `r - l`.** When `a[l] + a[r]` fits, every partner between them fits too.
8. **`v.size() - k` in C++.** Unsigned wrap-around. Write `i + k <= n`.
9. **Updating `best` before the window is valid.** Shrink first, then measure `r - l + 1`.
10. **Testing only the samples.** Try n = 1, all equal values, all negative values, k = n, and the largest values.
