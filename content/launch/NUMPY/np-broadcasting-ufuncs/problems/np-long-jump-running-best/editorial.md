## Problem

**Build, for many athletes at once, the best jump after each attempt and count how often it grew.**

```text
Input             Output
1                 500 500 520 520
2 4               0 610 610 615
500 480 520 520   2 2
0 610 0 615
```

The first athlete's board is `500 500 520 520`, which grows twice. The second athlete's board is `0 610 610 615`, which also grows twice.

## Understand The Problem

- A foul is `0`, so it can never beat the best; it needs no special code.
- Each row is one athlete, so everything runs along `axis=1`.

> **Note:** an equal jump does not make the number larger.

## Coming Up With The Solution

### Example 1: a tie and a foul

Take one row `300 0 300 410`. The running maximum is `300 300 300 410`. Put a `0` in front and take the differences: `300, 0, 0, 110`. Two of them are above zero, so the athlete improved twice.

**Why this example?** the second `300` and the foul both leave the board as it was.

### Brute force

A loop over every attempt of every athlete keeps a best value and a counter. It is correct, but each cell costs several Python steps.

### Optimal

A ufunc such as `np.maximum` takes two inputs, so it has `accumulate`: it combines the values from left to right and keeps every partial answer. With `axis=1` that is exactly the board. The board never falls, so an improvement is a positive step between neighbouring columns. The first column has no neighbour; `np.diff` with `prepend=0` gives it the starting `0`.

## Writing The Solution

Read the input, call `jump_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a * k) and the extra space is O(a * k).

Common mistake: forgetting `axis=1`, because `accumulate` works down the columns by default.

**`reduce` gives the final answer of a ufunc, `accumulate` gives every answer on the way.**
