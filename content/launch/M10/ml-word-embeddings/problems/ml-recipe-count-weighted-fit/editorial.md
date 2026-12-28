## Problem

**Find the three faults in the fit, so that weights are capped, all gradients come from the same moment, and histories grow.**

```text
Input               Output
1                   0.500000 0.041822
1 1 1 1 4 0.5 0.5   0.646447
1                   -0.353553
1                   0.646447
0                   -0.353553
1
0
```

The miss is 1 and the weight 0.5, so every gradient is 2 · 0.5 · 1 = 1. The history is 1 + 1 = 2 and the move 0.5 / √2 = 0.353553.

## Understand The Problem

- The loss is a sum over the counted cells, not a mean.
- `W`, `b`, `U` and `c` each have a history table of their own shape.
- An empty row or column has gradient 0 and stays where it was.

> **Note:** Each complaint of the site names one fault: no cap, old and new values mixed, a history that forgets. Testing them one at a time is faster than reading the program ten times.

## Coming Up With The Solution

### Example 1: one number moving twice

Take gradients 3 and then 4, rate 0.5. The histories are 1 + 9 = 10 and 10 + 16 = 26, so the moves are 1.5 / √10 = 0.474 and 2 / √26 = 0.392. A history that forgets has 17 in the second step and moves 0.485.

**Why this example?** The gradient grew but the step got shorter; only a history that adds up does that.

### Brute force

Loop over all cells and over $d$ in every step. With 40,000 cells, 8 numbers and 20 steps that is 6.4 million visits, each with several operations: many seconds in plain Python.

### Optimal

Make the table of logs and of weights once, with `np.minimum(X / top, 1.0)` for the cap and 0 in empty cells. In each step form the matrix $P = 2 F \odot (\text{miss})$. Then the gradients are $P U$, the row sums of $P$, $P^\top W$ and the column sums of $P$. Work out all four first, and move the tables after.

## Writing The Solution

Read the input, call `fit_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · R · C · d) and the extra space is O(R · C).

Common mistake: Changing `W` in place and then using it for the gradient of `U`. The program still learns, so nobody notices; the numbers are just not those of the stated step.

**When a fit is slightly wrong, ask of every value which moment it comes from.**
