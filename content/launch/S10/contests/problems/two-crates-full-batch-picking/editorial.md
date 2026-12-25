## Problem

**Count the winning first moves in a sum of many batch games.**

```text
Input   Output
3 2     1 1 2
7 2
3 3
5 3
```

The shelf values are 2, 1 and 1. Their XOR is 2, so Asha wins, and only shelf 1 can be changed to the value needed.

## Understand The Problem

- Each shelf is a separate game, so XOR of the shelf values decides.
- One move takes 1 to k batches of the smaller crate from the other one.
- The answer counts moves, not shelves or positions.

> **Note:** While `q = big // small` batches fit, the smaller crate does not change. After that the roles swap, exactly as in Euclid's algorithm.

## Coming Up With The Solution

### Example 1: one long line of positions

Take k = 3 and suppose the first position of a line has value 2. The next three positions get 0, 1 and 3, because each sees the values before it. Then 2, 0, 1, 3 repeats forever.

**Why this example?** It shows that the whole line is known from one number.

### Brute force

Search the game tree. Crates up to 10^18 make this impossible.

### Optimal

Let `h` be the value of `(small, big mod small)`. Positions `(big mod small + j·small, small)` for j = 1, 2, ... form a line, and each reaches the k before it. Their values are the other numbers of 0..k in order, then repeat with period k + 1. So with `r = q mod (k+1)` the value is `h` if r = 0, `r - 1` if r ≤ h, else `r`. Compute it from the bottom of Euclid's chain. Any k neighbouring values differ, so a shelf has at most one winning `m`: find where the wanted value last appears before q and check it is within k steps.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-crates-full-batch-picking-run]]

The time complexity is O(n log V), V is the largest crate and the extra space is O(log V).

Common mistake: looking only for moves that lower a shelf value. In this game a move can raise it too.

**A limited subtraction line is periodic, and only its first value changes the pattern.**
