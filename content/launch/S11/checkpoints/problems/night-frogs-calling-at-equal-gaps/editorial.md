## Problem

**For each question, count the kinds whose calls inside the hours l to r have equal gaps.**

```text
Input         Output
6 3           2
1 2 1 2 1 1   1
1 5           2
1 6
4 6
```

Hours 1 to 5 hold two steady kinds. Hour 6 adds a gap of 1 after gaps of 2, so kind 1 drops out. Starting at hour 4 leaves it only two calls.

## Understand The Problem

- Only the calls between `l` and `r` are compared.
- One or two calls are always steady.
- A kind that does not call in the range is not counted.

> **Note:** Whether a kind is steady is not a sum of parts, so two halves of a range cannot simply be added.

## Coming Up With The Solution

### Example 1: one kind, five calls

A kind calls at hours 1, 4, 7, 9, 11. At hour 7 it is steady from every left end. At hour 9 the gap changes from 3 to 2, so the left end must lie after hour 4. At hour 11 the gap 2 continues, so the block still starts after hour 4.

**Why this example?** It shows that only a change of gap moves the start of the block, and that the start moves to the call two steps back.

### Brute force

Answer every question by reading its hours and listing the calls of each kind. With 40000 questions over 40000 hours this is over a billion steps.

### Optimal

Fix the right end r and move it forward. For one kind, the left ends that work are one block, from just after some call up to its last call. When the kind calls again, remove the old block and add the new one. The start changes only if the new gap differs from the previous gap; it then moves just after the second latest earlier call. A Fenwick tree with range add and point read gives the answer of each question ending at r.

## Writing The Solution

Read the input, call `steadyCallers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-frogs-calling-at-equal-g-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Starting the block after the previous call when the gap changes. Two calls are still steady.

**Ask which left ends stay good, and update that block as the right end moves.**
