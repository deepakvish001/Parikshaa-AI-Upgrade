## Problem

**Count nested pairs of power cuts that fit inside a window.**

```text
Input   Output
4 2     4
2 9     1
1 12
10 11
3 5
1 12
2 10
```

In the window 1..12 the longest cut hides three cuts and 2..9 hides one, 4 pairs. The window 2..10 loses the longest cut and 10..11.

## Understand The Problem

- Both cuts of a pair must be in the window.
- Overlapping is not the same as hidden inside.
- One cut can be inside several others.

> **Note:** If A is in the window and B is inside A, then B is in the window too. So only A has to be checked.

## Coming Up With The Solution

### Example 1: three cuts, one inside two

Take 1..10, 2..6 and 3..5. Sweep from the latest start. 3..5 enters and covers 0. 2..6 covers 1. 1..10 covers 2. A window 2..8 takes the starts 2 and 3 and the ends up to 8, sum 1. A window 1..10 takes all three, sum 3.

**Why this example?** It shows that each pair is counted once, at its outer cut.

### Brute force

Test all pairs inside every window: for large windows this is hundreds of millions per window.

### Optimal

Give every cut the number of cuts hidden inside it; the answer is the sum over cuts in the window. A hidden cut starts later, so sweep starts from large to small. A first Fenwick tree over ends counts the added cuts with a smaller end. That number is stored in a second tree at the cut's own end. A window is asked after all starts >= L are added, and reads the prefix of ends up to R. Ends are compressed by sorting.

## Writing The Solution

Read the input, call `nestedPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:power-cuts-nested-pairs-window-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: checking both cuts against the window separately, or counting hidden cuts once.

**Find the one member of a pair that decides whether it counts.**
