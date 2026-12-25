## Problem

**Split the orders into k days so that the total spool rent is smallest.**

```text
Input         Output
6 2           2
1 2 1 2 1 3
```

With the cut after order 3, colour 1 pays 2 on the first day, and nothing repeats on the second day.

## Understand The Problem

- A colour used only once in a day costs 0.
- Cutting between two orders of one colour removes the gap between them.
- Exactly k days are used; more days never cost more.

> **Note:** A day costs the sum of the gaps between neighbouring orders of the same colour inside it.

## Coming Up With The Solution

### Example 1: two interleaved colours

Take 1 2 1 2 with k = 2. One day costs 2 + 2 = 4. Cutting after order 2 gives two days of different colours, so the rent is 0.

**Why this example?** It shows that the rent is made of separate gaps, and a cut removes exactly the gaps that cross it.

### Brute force

Try every set of k−1 cuts. Even the plain DP over all starts takes k times n squared steps, over a billion.

### Optimal

A gap between two equal colours belongs to a block when the block holds both ends. Such costs are Monge: the best start of the last day does not move left as the end moves right. So fill a layer by solving the middle end first, scanning its allowed starts, and recursing on both halves. Keep one window with `prv` and `nxt` links and move its ends one step at a time.

## Writing The Solution

Read the input, call `minRent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-thread-spools-rented-pe-run]]

The time complexity is O(k · n log n) and the extra space is O(n).

Common mistake: cutting greedily one cut at a time, or recomputing each block from scratch.

**If a block cost only adds non-negative pairs inside the block, divide and conquer is safe.**
