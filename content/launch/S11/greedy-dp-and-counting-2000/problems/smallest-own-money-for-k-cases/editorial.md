## Problem

**Run exactly `k` cases with the least money of your own.**

```text
Input   Output
4 2     4
5 1
3 4
6 5
9 2
```

The case `(3, 4)` needs 3 and leaves one more rupee. After it, the case with fee 5 can be paid if we began with 4.

## Understand The Problem

- The fee must be in hand before the case starts.
- The return arrives only after the case closes.
- You choose which `k` cases and in what order.

> **Note:** A case that returns less than its fee still counts as one of the `k`.

## Coming Up With The Solution

### Example 1: one gaining and two losing cases

Take cases `(2, 5)`, `(8, 6)` and `(7, 1)` with `k = 3`. Run `(2, 5)` first, which adds 3. Then `(8, 6)`, which takes away 2, and `(7, 1)` last. The needs are 2, then `8 - 3 = 5`, then `7 - 3 + 2 = 6`. So `S = 6`.

**Why this example?** It shows the order: gain first, then the loss that gives back the most.

### Brute force

Try every sequence of `k` cases. With 3000 cases this cannot finish.

### Optimal

For a chosen set, run gaining cases first by fee rising, since each only adds money. Run losing cases after that by return falling, which a swap of neighbours proves. So one global order fits every set. A tail of this order needs some least money `x`. Putting case `i` in front needs `max(f[i], x + f[i] - g[i])`. This grows with `x`, so for each tail length only the smallest `x` matters. Walk the order backwards with `dp[j]`.

## Writing The Solution

Read the input, call `smallestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-own-money-for-k-cases-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: going forward and keeping one number. Forward you need both the money needed and the net gain, and one cannot replace the other.

**Order once by a swap argument, then run the DP from the end, where one number is enough.**
