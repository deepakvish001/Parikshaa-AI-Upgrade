## Problem

**Find the largest difference between each square's written worth and the worth seen one planned move ahead.**

```text
Input                  Output
1                      1 1.000000 2.000000 0
3 2 0.5000 0.1000
0 1 0
4.0000 6.0000 0.0000
0.0000 1.0000 0.0000
1.0000 0.0000 0.0000
0.0000 0.0000 1.0000
0.5000 0.0000 0.5000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
1 0
3 6
0 0
```

Square 1 is written as 6, but its planned move gives 6 points and leads to square 0 half the time, which makes 7.

## Understand The Problem

- Only the planned move of each square counts, even if another move is better.
- The gap has no sign: too high and too low are both wrong.
- The verdict is about the gap, not about the bound.

> **Note:** The gap is what you can see, the bound is what you may fear. With `gamma` 0.99 a gap of 0.01 still allows an error of 1.

## Coming Up With The Solution

### Example 1: a square that leads to itself

A move pays 1 and comes back to the same square, `gamma` 0.9. The table says 9. One move ahead: 1 + 0.9 × 9 = 9.1, so the gap is 0.1 and the bound 0.1 / 0.1 = 1. The true worth is 1 / 0.1 = 10, exactly 1 away.

**Why this example?** Here the bound is reached, so no smaller bound could be promised.

### Brute force

Loop over the squares and add the discounted worths one by one. It is right, only slow in Python.

### Optimal

Index `P` and `R` with the square numbers and the plan together: this picks one row for each square. One matrix product looks ahead from all of them. Take the absolute difference to `V` and its maximum. For the square, keep all gaps within the tiny margin of the maximum and take the first.

## Writing The Solution

Read the input, call `check_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * S) and the extra space is O(S * S).

Common mistake: Writing `P[:, plan]`. It takes all planned moves for every square and gives a table with one axis too many.

**A true table does not change when you look one step ahead; the largest change tells how wrong it can be.**
