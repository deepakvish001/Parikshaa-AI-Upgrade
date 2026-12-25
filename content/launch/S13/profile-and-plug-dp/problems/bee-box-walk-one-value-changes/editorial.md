## Problem

**For each report, find the best walk when only one box has a new value.**

```text
Input    Output
2 3 2    16
4 -1 3   24
2 5 -6
1 2 2
0 1 10
```

Report one gives 16 with the walk 4, 2, 5, 2, 3. For report two the table is the old one again, and 10 in the top row gives 24.

## Understand The Problem

- A walk is one open path: it may start and stop anywhere, but it never meets itself.
- Every report starts from the first table.
- At least one box is on the walk.

> **Note:** The changed box can lose value. Then a walk that avoids it may win, even if it was second before.

## Coming Up With The Solution

### Example 1: one row of three boxes

Take the values 5, -2, 4 and change the last one to `x`. Walks through this box bring at most `5 - 2 = 3` before its own value is added. Walks that avoid it bring at most 5. So the answer is `max(5, 3 + x)`: 5 for x = 1 and 9 for x = 6.

**Why this example?** Two numbers for each box answer every report.

### Brute force

Try all walks for each report. Their number grows exponentially.

### Optimal

First the DP for one walk: open ends are brackets, and an end with the sign 3 belongs to a piece whose other end is final. At most two such ends exist. The reachable states and the moves are the same in every row, so list them once. Go forward and store the best total of each state before each box. Go backward and compute the best rest. For a move that uses box `t`, forward plus rest is a walk without the value of `t`; the largest one is `through[t]`. Moves that skip it give `avoid[t]`. A report is `max(avoid[t], through[t] + x)`.

## Writing The Solution

Read the input, call `bestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bee-box-walk-one-value-changes-run]]

The time complexity is O(r · c · S + q), S ≤ 1130 moves of the 625 border states and the extra space is O(r · c · S).

Common mistake: comparing with the old best walk. It may use the very box that got worse.

**Forward and backward over the same states answer every change of one cell.**
