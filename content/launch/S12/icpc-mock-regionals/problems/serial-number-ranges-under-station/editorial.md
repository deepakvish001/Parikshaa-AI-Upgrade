## Problem

**For a branch of a tree, keep the number of runs of consecutive serial numbers while crates are swapped.**

```text
Input       Output
5 4         2 1 1
1 1 2 2
3 1 5 2 4
2 2 0
1 1 5
2 2 0
2 1 0
```

Stations 2, 4 and 5 first hold 1, 2 and 4, so the slip has two ranges. Swapping stations 1 and 5 brings 3 into the branch and joins the ranges.

## Understand The Problem

- A range is a maximal run of consecutive numbers.
- The branch never changes; only the crates move.
- The pairs that matter are `(k, k+1)` for `k` from 1 to `n − 1`.

> **Note:** A set of `s` numbers with `p` neighbouring pairs inside has exactly `s − p` ranges.

## Coming Up With The Solution

### Example 1: one branch, four numbers

A branch holds 3, 4, 5 and 9. It has four numbers and two neighbouring pairs, (3,4) and (4,5). So it needs 4 − 2 = 2 ranges. If 9 is swapped with 6 from outside, the pair (5,6) appears and there is one range.

**Why this example?** It shows that the count changes only through pairs that touch the swapped numbers.

### Brute force

Collect the branch, sort and count the breaks for every question. In a long chain that is 30000 numbers for each of 30000 questions.

### Optimal

Both crates of a pair are in the branch of `v` exactly when their lowest common ancestor is in that branch. So give each pair one point at that station. The answer is the branch size minus the points in the branch, and an Euler tour makes a branch a segment for a Fenwick tree. A swap of numbers `a` and `b` changes only the pairs `a−1`, `a`, `b−1` and `b`: remove their points, swap, add them again. Heavy-light heads give the common ancestor fast, and since parents have smaller numbers no recursion is needed.

## Writing The Solution

Read the input, call `answerDispatcher`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:serial-number-ranges-under-sta-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: counting a pair twice when `a` and `b` are neighbours. Use each affected pair once.

**Counting blocks is counting missing links.**
