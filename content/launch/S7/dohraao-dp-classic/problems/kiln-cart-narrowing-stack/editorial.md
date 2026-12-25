## Problem

**Build the most expensive stack that is never wider going up and not heavier than W.**

```text
Input    Output
5 10     24
9 4 10
5 3 8
7 4 9
6 3 7
5 2 5
```

Widths 9, 7 and 5 make a legal stack of weight 10 and price 24.

## Understand The Problem

- Pots are taken in row order only.
- A pot goes only on a pot at least as wide.
- The total weight is limited to `W`.

> **Note:** Both the width rule and the weight limit act at once.

## Coming Up With The Solution

### Example 1: a tempting first pot

Take W = 6, pots (5, 3, 4), (9, 3, 6), (7, 3, 6). Starting with the width 5 pot blocks the wider two. Leaving it gives widths 9 and 7, weight 6, price 12.

**Why this example?** The first pot can spoil a better stack.

### Brute force

Try every group of pots. With 200 pots that is 2^200 groups.

### Optimal

Whether a pot can be added depends only on the top pot's width and the weight already used. So let `best[i][c]` be the best price of a stack with pot i on top and weight exactly c. It is either pot i alone, or `best[j][c - w[i]] + p[i]` for an earlier j with `d[j] >= d[i]`. The answer is the largest entry. The work is about n times n times W divided by two, a few million steps.

## Writing The Solution

Read the input, call `richestStack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-cart-narrowing-stack-run]]

The time complexity is O(n^2 · W) and the extra space is O(n · W).

Common mistake: running a plain knapsack and forgetting that order and width matter.

**When the next choice depends on the last item, put the last item into the state.**
