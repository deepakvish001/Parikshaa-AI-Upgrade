## Problem

**Over all turns of the key, find the least filing, the first turn with it and the number of such turns.**

```text
Input   Output
3       0 1 1
3 1 2
1 2 3
```

Turn 1 puts the teeth 1, 2, 3 over the holes 1, 2, 3, so nothing is filed.

## Understand The Problem

- Only the part of a tooth above its hole costs.
- Spare room in one hole does not help another tooth.
- The turn wraps round the circle.

> **Note:** The cost of one pair is not a product, so it must be rewritten before a convolution can count it.

## Coming Up With The Solution

### Example 1: one tooth and one hole

A tooth of height 5 over a hole of limit 2 costs 3. Look at the levels 3, 4 and 5: at each the tooth reaches the level and the hole is below it. That is exactly 3 levels.

**Why this example?** It shows how a difference of heights becomes a count of levels.

### Brute force

Add the filing of every tooth for every turn, 3.6 billion steps at the limits.

### Optimal

`max(0, a - b)` equals the number of levels `v` from 1 to 8 with `a ≥ v` and `b < v`. For one level, make a 0/1 list of the teeth and one of the holes. Reversing the holes turns "for every turn count the matching pairs" into a polynomial product. Add the eight products, then join the two halves of the result, because a turn wraps round: turn `r` is position `n - 1 + r` plus position `r - 1`. Finally scan the n values for the minimum.

## Writing The Solution

Read the input, call `bestTurn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:least-filing-for-round-key-run]]

The time complexity is O(8 · n log n) and the extra space is O(n).

Common mistake: forgetting the wrapped half of the product, which drops all pairs that go round the circle.

**Small values let a non-linear cost be split into a few 0/1 convolutions.**
