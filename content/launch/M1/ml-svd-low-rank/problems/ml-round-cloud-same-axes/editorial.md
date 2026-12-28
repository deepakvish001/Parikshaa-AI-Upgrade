## Problem

**Make the measurements equal in spread and free of each other, with the one symmetric table that does it.**

```text
Input        Output
1            0.666667 0.666667
2 2 3 0.25   2.000000 -2.000000
0 0          0.000000 0.000000
2 2
2 2
2 0
1 1
```

The difference (1, 1) lies along the long direction and is divided by 1.5. The difference (1, -1) lies along the short one and is divided by 0.5.

## Understand The Problem

- `X` gives the mean and the table; `Z` is only changed.
- The spreads are divided by `n`.
- `eps` is added to the diagonal before any root is taken.

> **Note:** If W works, then W followed by any turn works as well. So the first rule alone leaves the answer open, and the symmetric one is the choice without a turn.

## Coming Up With The Solution

### Example 1: a slanted cloud with two directions

M is 5 on the diagonal and 4 beside it. Along (1, 1) its number is 9, along (1, -1) it is 1. Take the row (2, 0) = (1, 1) + (1, -1). The first part is divided by 3, the second stays: (0.33, 0.33) + (1, -1) = (1.33, -0.67).

**Why this example?** The parts are stretched separately and added again in the old columns, so no turn is left.

### Brute force

Improve W step by step with two inverses per step. It works, but costs many times more than one split into directions.

### Optimal

M is symmetric, so it equals V times its numbers times V turned over. Numbers of M are at least eps, so their roots are safe. Write each row in the directions of V, divide by the roots, and write it back with V turned over. The product of the three tables is symmetric and stretches every direction by a positive number, as asked.

## Writing The Solution

Read the input, call `even_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + d^3 + q · d^2) and the extra space is O((n + q) · d).

Common mistake: Leaving out the way back. The result is even, but its columns depend on the order and the signs of the directions.

**Turn, stretch, and turn back by the same amount.**
