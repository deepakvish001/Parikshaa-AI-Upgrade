## Problem

**Among the prices of all mirror pieces of the word, find the k-th smallest.**

```text
Input                                                 Output
abaa                                                  5
2 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
5
```

With `a` costing 2 and `b` costing 5, the six pieces cost 2, 5, 2, 2, 9 and 4. In sorted order the 5th one is 5, the price of the single `b`.

## Understand The Problem

- A piece is counted at every place where it occurs.
- The price adds every letter of the piece, repeats too.
- `-1` means the list is shorter than `k`.

> **Note:** A word of one letter has over a billion mirror pieces, so the list cannot be built.

## Coming Up With The Solution

### Example 1: a short palindrome word

Take `cac` with `c` costing 3 and `a` costing 1. The pieces are `c`, `a`, `c` and `cac`, priced 3, 1, 3 and 7. How many cost at most 3? Three of them. So the 2nd and 3rd prices are both 3.

**Why this example?** The count of pieces up to a limit jumps over equal prices, which is why we look for the first limit that reaches k.

### Brute force

Test every block, keep the mirror ones and sort their prices. That is far too much work and memory for 50000 letters.

### Optimal

Let `f(X)` be the number of mirror pieces costing at most `X`. It only grows with `X`, so the answer is the smallest `X` with `f(X) ≥ k`. All pieces with one centre sit inside each other, and prices are positive, so the cheap ones are the short ones. The mirror trick gives the longest piece at each centre. A piece from letter `c - e` to `e` costs `pre[e] - pre[c - e]`, and inside a palindrome `pre[c - e] + pre[e]` is a constant `M`. So the price is at most `X` exactly when `pre[e] ≤ (X + M) / 2`, found by one binary search.

## Writing The Solution

Read the input, call `kthCheapest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-cheapest-mirror-piece-to-r-run]]

The time complexity is O(n log n log S), S is the price of the whole word and the extra space is O(n).

Common mistake: counting equal prices only once, or returning the first limit with more than k pieces.

**When the list is too long to build, search on the value and count.**
