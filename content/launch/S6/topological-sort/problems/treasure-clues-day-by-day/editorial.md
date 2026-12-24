## Problem

**Count the clues solved on each day of the hunt.**

```text
Input   Output
6 5     4
1 3     2 2 1 1
2 3
1 4
3 5
5 6
```

Clues 1 and 2 need nothing. Clue 3 needs both, and clue 4 needs clue 1, so they wait for day 2. Clue 5 waits for clue 3, so it is day 3, and clue 6 follows on day 4.

## Understand The Problem

- A rule `u v` means `v` waits for `u`.
- A clue's day is one more than the latest day among the clues it needs.
- There is no circle, so every clue gets a day.

> **Note:** A clue freed today must wait until tomorrow, so keep today's list and tomorrow's list apart.

## Coming Up With The Solution

### Example 1: a shortcut and a long way

Take 4 clues with rules `1 2`, `2 3` and `1 3`, plus clue 4 alone. Day 1 has clues 1 and 4. Day 2 has clue 2. Clue 3 also needs clue 2, so it is day 3. The day sizes are 2 1 1.

**Why this example?** Clue 3 has a direct rule from clue 1, but the longer way through clue 2 decides its day.

### Brute force

For each day, read every rule again to find the blocked clues. A chain of 100000 clues means about 100000 days of 100000 work each.

### Optimal

Count for each clue the unsolved clues it needs. The clues with count 0 form day 1. For each solved clue, lower the count of the clues after it. Those that reach 0 form the next day. Each clue and rule is used once.

## Writing The Solution

Read the input, call `cluesPerDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-clues-day-by-day-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding freed clues to the list that is being processed. Then a whole chain looks like one day.

**Batches of indegree-zero nodes give the earliest round of every task.**
