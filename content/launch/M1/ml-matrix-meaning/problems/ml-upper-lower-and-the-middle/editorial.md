## Problem

**Name the shape of a square table and, when it has one, multiply its middle numbers.**

```text
Input               Output
3                   upper -3.000000
3                   identity 1.000000
2 5 1               none 0.000000
0 -3 4
0 0 0.5
2
1 0.0000000000001
0 1
2
1 2
3 4
```

The first board has numbers only above the middle, so it is `upper`, and 2 · (-3) · 0.5 = -3 is its size.

## Understand The Problem

- The names are asked in order, so a board that is both `upper` and `lower` is called `diagonal` or `identity`.
- A number at most 1e-9 away from 0 or 1 counts as 0 or 1.
- A board with no shape has size 0 here, whatever its middle holds.

> **Note:** These shapes matter because work with them is cheap: half of the table is known to be zero before you start.

## Coming Up With The Solution

### Example 1: a small board

Take rows (3, 0) and (7, 2). Below the middle stands 7, so it is not `upper`. Above it stands 0, so it is `lower`. The size is 3 · 2 = 6.

**Why this example?** It shows that one corner alone decides the name when the other is empty.

### Brute force

Visit each hole with two loops and cross out the names it breaks. That is n · n plain steps, right, but every rule has to be checked number by number.

### Optimal

Ask NumPy for the corner below and the corner above, each with the rest set to 0. The largest absolute value of a corner says whether it is empty. Both empty: look at the middle for `identity` or `diagonal`. One empty: `upper` or `lower`. None empty: `none`.

## Writing The Solution

Read the input, call `board_shape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: Looking for the largest value without the absolute value. A corner full of negative numbers then looks empty.

**Two corners and a middle tell you everything about the shape.**
