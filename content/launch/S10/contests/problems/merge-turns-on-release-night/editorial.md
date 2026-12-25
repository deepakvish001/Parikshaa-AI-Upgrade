## Problem

**Count the first moves after which the other player is in a losing position.**

```text
Input     Output
4         1
7 9 8 2
2 4 3 5
```

The branch values are 1, 4, 0 and 2 with xor 7. Only the branch with value 4 can reach its target 3 by going down; the others cannot reach a larger target.

## Understand The Problem

- Every branch has its own cap `b[i]`.
- A move takes from one branch only.
- We count moves, not only whether Asha wins.

> **Note:** A move can make the value of a branch larger, so plain Nim thinking is not enough.

## Coming Up With The Solution

### Example 1: a value that goes up

Take one branch with 5 commits, cap 3, and another with value 2. The first has value 1. The xor is 3, so its target is 2. Merging 3 commits leaves 2, and 2 has value 2. So a move exists although 2 is above 1.

**Why this example?** It shows the wrap, which is the trap in this problem.

### Brute force

Search all positions and remember which win. It is correct but only for a few small branches.

### Optimal

One branch with cap `b` is losing exactly when `a` is a multiple of `b+1`, and its value is `g = a mod (b+1)`. The whole game has value `X`, the xor of all `g`. A winning move gives some branch the value `t = g ^ X`. From `a` we reach the values below `g` directly. A value above `g` needs passing a multiple of `b+1`: it works when `t ≤ b` and `a > b`. Each value is reached by one amount only, so each branch adds at most 1.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:merge-turns-on-release-night-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: counting only targets below `g`.

**In a capped game the value of a pile can also go up.**
