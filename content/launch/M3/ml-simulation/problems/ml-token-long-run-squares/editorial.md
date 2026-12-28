## Problem

**From a table of moves, find the part of the time spent on each square and the average number of moves to the goal and back to it.**

```text
Input   Output
1       0.400000000 0.400000000 0.200000000
3 0     0.000000000 1.000000000 2.000000000
0 1 1   2.500000000
1 0 0
0 1 0
```

Square 0 has share 0.4 and return time 2.5, and 1 / 0.4 is 2.5. This always holds: visited every 2.5 moves means 0.4 of the time.

## Understand The Problem

- Rows say where the token goes **from**; each row is divided by its own sum.
- The steps are 0 on the goal, but `back` is at least 1.
- The shares exist even if the token swaps between two groups for ever.

> **Note:** The two systems are independent, so `back * shares[goal]` must be 1. It is a free check of your work.

## Coming Up With The Solution

### Example 1: a sleepy square

Square 0 always goes to 1; square 1 stays with chance 3/4 and goes to 0 with chance 1/4. The goal is 0. From 1: $h = 1 + \frac{3}{4} h$, so $h = 4$. Back to 0 takes 1 + 4 = 5 moves, and the share of 0 is 1/5.

**Why this example?** One unknown is enough to see how "pay 1, then stand somewhere else" becomes an equation.

### Brute force

Solve the steps once for every square as the goal and turn each return time into a share. That is `n` systems instead of one.

### Optimal

The shares obey `n` equations, but these add up to 0 = 0, so one is not needed. Put "they add to 1" in its place and solve. For the steps, $h_i = 1 + \sum_j P_{ij} h_j$ with $h = 0$ on the goal: drop the goal's row and column and solve again.

## Writing The Solution

Read the input, call `long_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Multiplying by the table many times and hoping it settles. On a board that swaps between two groups it never does.

**A question about "for ever" is often one small system of equations.**
