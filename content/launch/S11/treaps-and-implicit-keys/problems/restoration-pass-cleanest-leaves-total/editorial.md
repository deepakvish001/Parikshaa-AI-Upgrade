## Problem

**Keep a multiset under "subtract x from all values of at least x" and insertions, and report sums of the k smallest.**

```text
Input        Output
5 9          15
7 3 12 5 9   5
3 3          6
1 5          4
3 3          10
2 1
3 4
1 3
3 5
2 2
3 7
```

The first pass leaves the leaf with 3 alone and cleans the others, which changes who the cleanest leaves are.

## Understand The Problem

- Only the spot counts matter, not the order of leaves.
- A pass can push a leaf below leaves that it was above.
- `k` cleanest means the k smallest values.

> **Note:** A total can reach 4 · 10^10, so use 64-bit.

## Coming Up With The Solution

### Example 1: one pass

Take 2 4 5 9 and pass with 4. The 2 stays. The leaves 4, 5 and 9 become 0, 1 and 5. Now 0 and 1 are below the 2, but 5 stays above it. So only 4 and 5, which are below 8, had to be moved.

**Why this example?** It shows which leaves can jump over untouched ones.

### Brute force

Subtract leaf by leaf and sort for every question, far beyond 10^9 steps at the limits.

### Optimal

Keep a treap ordered by spots, with sizes, sums and a pending subtraction. Cut it into values below x, from x to 2x - 1, and at least 2x. Subtract x from the last two. The last part is still at least x, so it can be merged above directly. The middle leaves are taken out and inserted one at a time into the low part. Such a leaf goes from v to v - x, less than half of v, so it is moved at most about 20 times in its life. A question walks down by sizes and adds sums.

## Writing The Solution

Read the input, call `restoreLeaves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:restoration-pass-cleanest-leav-run]]

The time complexity is O((n + q) log n log V) and the extra space is O(n + q).

Common mistake: merging the subtracted part back as it was, which breaks the sorted order.

**Move by hand only the elements that pay for it by halving.**
