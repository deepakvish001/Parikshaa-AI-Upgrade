## Problem

**Find the expected number of hops from atom `s`, separately for each atom that may be the trap.**

```text
Input   Output
3 1 2   2 0 2
1 1
1 1
1 1
```

Without a trap the times are 3, 4, 3. A trap at atom 1 is reached with chance 2/3 and saves 3 hops then: 4 - 2 = 2.

## Understand The Problem

- Each question has exactly one trap.
- Hops can jump over the trap.
- A trap at `s` gives 0.

> **Note:** Without a trap the equations form a band: atom `i` meets only the atoms at distance up to `b`.

## Coming Up With The Solution

### Example 1: two atoms, all weights 1, b = 1, s = 1, trap at 2

Without a trap E = 2, 2. The matrix with rows (2, -1) and (-1, 2) has the inverse 1/3 · (2, 1; 1, 2). The chance to visit atom 2 is (1/3) / (2/3) = 1/2. The answer is 2 - 1/2 · 2 = 1.

**Why this example?** Correct, because with that trap every hop from atom 1 ends the experiment.

### Brute force

Solve a band system for each trap. That is n times n · b² steps, a few billion.

### Optimal

The walks with and without the trap are the same until the first visit to `i`. After that, E[i] hops are saved. The visits to `i` from `s` number G[s][i] up to a factor, and from `i` itself G[i][i] with the same factor, so the quotient is the chance. Factor the matrix as L · D · U once. Row s of the inverse is a solve with the transposed factors. Going from atom n down, each new row and column of the inverse near the diagonal follows from the window below it.

## Writing The Solution

Read the input, call `hopsWithTrap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:electron-and-one-trap-atom-run]]

The time complexity is O(n · b²) and the extra space is O(n · b).

Common mistake: subtracting expected visits times E[i]. Only the first visit counts.

**One changed place is one quotient, if you know the diagonal of the inverse.**
