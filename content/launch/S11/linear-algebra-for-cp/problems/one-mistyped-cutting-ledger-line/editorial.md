## Problem

**List every line whose removal leaves a ledger that some minutes satisfy.**

```text
Input   Output
3 2 7   1 3
1 0 2
0 1 3
0 0 6
```

The first two lines fix the minutes of both parts. The third line has no parts but 6 minutes, so only removing it helps.

## Understand The Problem

- A system is impossible exactly when some mix of lines has zero counts and a non-zero total.
- Removing line `i` forbids mixes that use line `i`.
- A consistent ledger stays consistent after any deletion.

> **Note:** There can be many suspects, one or none.

## Coming Up With The Solution

### Example 1: two lines that disagree

Lines `x = 2` and `x = 5` modulo 7. Subtracting gives zero counts with total 3. Both lines are used, so deleting either one removes the contradiction.

**Why this example?** Both lines are suspects although the contradiction shows up in only one row after elimination.

### Brute force

Delete each line and solve again. That repeats a cubic elimination 200 times.

### Optimal

Eliminate with extra columns that record how much of each line a row holds. The rows whose counts are all zero form a basis of all useless mixes; call their total `t` and their use of line `i` `y[i]`. After deleting line `i`, only mixes with `y[i] = 0` remain, and each of them must have total 0. That is true exactly when `t = c · y[i]` for one fixed `c`. Pick a zero row with non-zero total to get `c`, and test every other zero row.

## Writing The Solution

Read the input, call `suspectLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-mistyped-cutting-ledger-li-run]]

The time complexity is O(m · n · (n + m)) and the extra space is O(m · (n + m)).

Common mistake: looking only at one contradiction. A second, separate contradiction can clear every suspect of the first.

**Contradictions live in the combinations of rows, so record the combinations.**
