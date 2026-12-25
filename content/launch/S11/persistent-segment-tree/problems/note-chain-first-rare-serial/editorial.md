## Problem

**For locked questions on a tree of notes, find the smallest serial mentioned fewer than t times in the upward chain.**

```text
Input           Output
7 5 1           4
2 1 3 1 2 1 3   2
1 2 3 2 5 6     4
4 4             2
0 5             3
5 1
7 6
4 0
```

In the second sample the third question is the chain of four notes ending at note 4. Serials 1 and 2 appear twice each, so the answer is 3.

## Understand The Problem

- The chain goes only upwards from `v` and has exactly `m` notes.
- A serial with fewer than `t` mentions, also zero, is not settled.
- You cannot read question `i + 1` before you answer question `i`.

> **Note:** Because of the lock, sorting the questions is not possible. Every version must stay available.

## Coming Up With The Solution

### Example 1: the t-th mention

Take a chain with serials 4, 1, 4, 1 from the top and t = 2. At the bottom note, the 2nd nearest 1 is at depth 2 and the 2nd nearest 4 is at depth 1. A chain of 3 notes starts at depth 2, so 1 is settled and 4 is not, but the answer is 2, which has no mention.

**Why this example?** It shows that one number per serial decides it for every length m.

### Brute force

Walk m notes and count for every question. A chain of 30000 notes with 15000 questions is hundreds of millions of steps.

### Optimal

For a fixed v, serial x is settled in the chain exactly when its t-th nearest mention has depth at least `depth[v] - m + 1`. Call that depth f(x), or 0 when there are fewer than t mentions. Going from a parent to a child changes f only for the child's serial. So every note gets its own version by one path copy. A walk of the tree keeps one stack of depths per serial to find the t-th nearest. Each node stores the minimum f below it, and a descent finds the leftmost serial with f below the limit.

## Writing The Solution

Read the input, call `missingSerial`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:note-chain-first-rare-serial-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: not popping the depth stacks when the walk leaves a branch.

**Store the t-th latest position per value, and "fewer than t" becomes one minimum descent.**
