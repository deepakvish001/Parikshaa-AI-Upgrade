## Problem

**Choose a real point `p` so that the sum of the `k` largest values of `w[i] * |x[i] - p|` is as small as possible.**

```text
Input   Output
4 2     10.000000000
0 1
2 1
4 1
10 1
```

The villages at 0 and 10 alone force a score of at least 10, and `p = 5` reaches it.

## Understand The Problem

- `p` need not be a whole number.
- Only the `k` largest risks are added, and which villages they are changes with `p`.
- With `k = n` this is the weighted median, with `k = 1` it is a minimax point.

> **Note:** For a fixed group of `k` villages the sum of risks is convex in `p`. The score is the largest of these sums, and a maximum of convex functions is convex.

## Coming Up With The Solution

### Example 1: a far urgent village

Take villages (0, 1) and (6, 2) with `k = 1`. The risks are `p` and `2(6 - p)`. The larger one is smallest where they meet: `p = 12 - 2p`, so `p = 4` and the score is 4.

**Why this example?** The best point is at no village and comes from two risks balancing.

### Brute force

Try every village and every point where two risks are equal. That is about `n^2` points, each costing a sort.

### Optimal

The score has one valley, so ternary search works. Keep the range between the leftmost and rightmost village, take two inner points, and drop the third beyond the worse one. Seventy rounds shrink a range of 10000 far below the needed error. Each evaluation builds the risks and sorts them, or uses a selection to find the `k` largest.

## Writing The Solution

Read the input, call `bestCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:where-the-ambulance-should-wai-run]]

The time complexity is O(n log n · 70) and the extra space is O(n).

Common mistake: trusting the weighted median, or searching only villages or whole kilometres.

**A sum of the k largest convex functions is still convex, so search for its valley.**
