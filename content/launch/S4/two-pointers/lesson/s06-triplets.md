On a school trip, the canteen sells snacks at `40 20 30 50 20 10 60 30 40 50` rupees. Each child must spend exactly 100 on 3 snacks. Which different sets of 3 prices work?

Brute force tries every triple: O(n^3). Here is a better plan:

1. Sort the prices: `10 20 20 30 30 40 40 50 50 60`.
2. **Fix** the first snack `a[i]`, one at a time.
3. We now need 2 snacks from `a[i+1..n-1]` with sum `100 - a[i]`. That is the pair problem, so run two pointers on that part.

Each `i` costs O(n), so the total is O(n^2), plus the sort.

**Duplicates** are the hard part. We want different sets of prices, not different positions. Skip copies in 3 places:

- If `a[i] == a[i-1]`, skip this `i`. It would find the same sets again.
- After a match, move `l` past the copies of `a[l]`, and `r` past the copies of `a[r]`.
- Then move both pointers once more, to new values.

Put the bound first: `while (l < r && a[l] == a[l+1]) l++;`. If `a[l+1]` comes first, it can read past the end.

**Worked example 4** prints 6 different triplets, from `10 + 30 + 60` to `30 + 30 + 40`. `20 + 20 + 60` is fine: there are 2 snacks at 20.

For 4 numbers, fix 2 and run two pointers: O(n^3). In general, k numbers cost O(n^(k-1)).
