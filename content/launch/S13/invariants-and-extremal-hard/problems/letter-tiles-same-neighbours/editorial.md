## Problem

**Count the strings that can be reached from the given row.**

```text
Input    Output
2        5
3 abac   2
2 aaa
```

From abac we get aaac, acac, acbc and accc, so 5 with the row itself. For aaa only the middle tile is free, which gives 2.

## Understand The Problem

- The two end tiles never change.
- A tile may get the letter of its neighbours too.
- Only the number of different strings counts, not the number of moves.

> **Note:** The first letter is fixed, so a row is the same as a walk of `|s| - 1` steps from this letter.

## Coming Up With The Solution

### Example 1: a side trip inside a side trip

Take abcba with `k = 3`. The stack goes a, ab, abc, then b removes c, then a removes b. The short form is a, with 2 side trips and 4 steps. The count is 1 + (4 - 1) · 2 + (6 - 4) · 4 = 15.

**Why this example?** The outer trip appears only after the inner one is removed.

### Brute force

Collect all rows in a set. Their number grows like a power of the length, so this ends at about 10 tiles.

### Optimal

A move changes only a side trip "x y x", so the short form without side trips stays. A side trip can also slide: "x y x z" becomes "x z x z", and this is a trip from z. So all rows with the same short form and length are reachable. Now count walks with a given short form. Draw all short forms as a tree in which every point has `k` neighbours. A row is a walk of L steps between two fixed points of it. The walks with b steps back number the sum over i from 0 to b of (C(L, i) - C(L, i - 1)) · (k - 1)^i. Factorials give each term in constant time.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:letter-tiles-same-neighbours-run]]

The time complexity is O(|s|) and the extra space is O(|s|).

Common mistake: finding side trips in the given string only, without the stack.

**First find what never changes, then count everything that shares it.**
