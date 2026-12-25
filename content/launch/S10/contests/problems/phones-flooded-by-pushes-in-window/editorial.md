## Problem

**For many parts of the log, count the phones that got k pushes within d minutes inside the part.**

```text
Input     Output
6 3 2 5   1
1 7       0
2 9       0
4 7
20 9
30 7
33 7
1 6
4 5
2 2
```

Only phone 7 has two close pushes, at entries 1 and 3, and only the part 1..6 holds both.

## Understand The Problem

- All k pushes must lie inside the part.
- A phone counts once, however many close groups it has.
- Pushes of one phone are not next to each other in the log.

> **Note:** If any k pushes of a phone are close, then k pushes in a row of that phone, starting at the first of them, are close too and stay inside the part.

## Coming Up With The Solution

### Example 1: one phone, k = 2

A phone has pushes at entries 1, 2 and 5, and only 1 and 2 are close. The good group starts at entry 1. A part 1..5 counts it, a part 2..5 does not.

**Why this example?** The later far pushes must not remove the older good group.

### Brute force

Read the part again for every question and check each phone. This is about 9 · 10^8 steps.

### Optimal

Read the log once. When entry r arrives, look at the group of k pushes of its phone that ends at r. If it is close, it has the latest start seen for this phone. A part l..r holds a good group exactly when that latest start is at least l. Keep one mark per phone at this position in a Fenwick tree and answer every question ending at r by counting marks from l on.

## Writing The Solution

Read the input, call `floodedPhones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phones-flooded-by-pushes-in-wi-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: marking the end of the group, or forgetting a phone when its newest pushes are far apart.

**For "is there a group inside l..r", keep the latest start as r grows.**
