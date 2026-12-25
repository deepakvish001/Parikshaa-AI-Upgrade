## Problem

**Turn the counts a b c into x y z with moves, or say it cannot be done.**

```text
Input         Output
5 4 0 0 2 7   5
              CBCCC
```

Bin C receives four moves and bin B one. From 5 4 0 that gives 4 3 2, 3 5 1, 2 4 3, 1 3 5 and then 0 2 7.

## Understand The Problem

- A move adds 2 to one bin and takes 1 from each of the others, so the total never changes.
- A move needs two bins that are not empty.
- Only the move string matters, not its length, up to 300000.

> **Note:** The answer is not unique; a checker accepts any valid list.

## Coming Up With The Solution

### Example 1: a small state

Start 2 1 0, target 1 0 2. The changes are -1, -1, 2. All leave remainder 2 mod 3. The smallest K is 1: only C receives one move. Move C: 1 0 2. Done.

**Why this example?** No change is a multiple of 3, yet it is possible.

### Brute force

Search all states with a breadth-first search. There are about S squared over 2 states, five billion here.

### Optimal

First check the total, then that all three changes have the same remainder mod 3, then that the start has two non-empty bins unless nothing has to change. Take the smallest K, at least as large as every drop, with (d + K) divisible by 3. Give each bin (d + K)/3 moves; at least one gets none, which is why any possible owed move can be made.

## Writing The Solution

Read the input, call `binMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-three-mail-bins-exact-co-run]]

The time complexity is O(S) and the extra space is O(S).

Common mistake: forgetting the dead start where all letters sit in one bin, or writing the moves without checking that both source bins have a letter.

**An invariant says no; counting the moves says how.**
