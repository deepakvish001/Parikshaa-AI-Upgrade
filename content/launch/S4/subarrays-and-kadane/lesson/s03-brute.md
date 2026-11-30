Use 0-based indexes: the array is `a[0..n-1]`.

**O(n^3).** Try every start `l` and every end `r`. For each pair, a 3rd loop adds `a[l]` up to `a[r]`. There are about n^2/2 pairs, and each sum takes up to `n` steps. For Meena's 10 days, that is 220 additions.

**O(n^2).** The 3rd loop repeats work. The sum of `a[l..r]` is the sum of `a[l..r-1]` plus `a[r]`. So fix `l`, move `r` to the right, and keep a running sum. Now each pair costs 1 addition: 55 for 10 days. A prefix array from the last chapter also gives each pair in O(1), with the same O(n^2) total.

**O(n).** Can we skip most pairs? Look at the best block that **ends** at index `i`. Call its sum cur(i). This block is either `a[i]` alone, or a block that ends at `i - 1`, with `a[i]` added. The best such block uses the best block that ends at `i - 1`. So:

**cur(i) = max(a[i], cur(i-1) + a[i])**

The answer is the biggest cur(i) over all `i`. That is 1 pass, 10 steps for 10 days. This is Kadane's algorithm.

How big is the gap? Take n = 10^5. The O(n^3) way needs about 1.7 · 10^14 steps, which is days of work. The O(n^2) way needs about 5 · 10^9 steps, which is too slow for a 1-second limit. Kadane needs 10^5 steps, well under a millisecond.

**Worked example 1** runs all 3 ways on Meena's 10 days. They all agree on 1000 rupees, from days 3 to 5: 500 − 100 + 600.
