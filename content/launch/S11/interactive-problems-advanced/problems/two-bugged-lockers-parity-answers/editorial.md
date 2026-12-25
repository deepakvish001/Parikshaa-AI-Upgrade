## Problem

**Find the two bugged lockers using parity questions within the limit.**

```text
Input    Output
1        3 6
10 3 6
```

In the room of 10 lockers the bugs are 3 and 6, which is what the questions lead to.

## Understand The Problem

- `ask` counts bugs modulo 2 only.
- The `bit` argument keeps only lockers whose number has that bit.
- The limit is twice the number of bits of `n`, so any scan over lockers is impossible.

> **Note:** With no bit filter, a range that holds both bugs looks the same as an empty one.

## Coming Up With The Solution

### Example 1: two bugs that differ in one bit

Take 8 lockers with bugs in 5 and 7. They differ only in bit 1. Questions for bits 0, 1, 2, 3 answer 0, 1, 0, 0, so the XOR is 2. Search among lockers with bit 1: the only bug there is 7. Then 7 XOR 2 gives 5.

**Why this example?** It shows that the locker found by the search can be the larger one.

### Brute force

Ask about each locker alone. That is up to 10^9 questions for one room, far above the limit of 60.

### Optimal

One bit question over all lockers answers 1 exactly when p and q differ in that bit, so B questions give p XOR q. It is not zero because p and q are different. Choose one set bit. Among the lockers with that bit there is exactly one bug, so the parity of a prefix is 0 before it and 1 from it on. Binary search it with at most B questions, and XOR it with the pattern to get the other.

## Writing The Solution

Read the input, call `findPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-bugged-lockers-parity-answ-run]]

The time complexity is O(log n) questions per room and the extra space is O(1).

Common mistake: searching with plain ranges, or returning the found locker first without comparing the two.

**When two hidden items cancel each other, first find a property that splits them.**
