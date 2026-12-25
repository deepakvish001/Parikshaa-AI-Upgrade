## Problem

**Open a set of stalls with at most one open neighbour each, to maximise worth minus guard costs.**

```text
Input       Output
5           17
5 6 1 4 4
1 2 2
2 3 1
3 4 3
3 5 9
```

Stalls 1 and 2 form a pair and pay 2. Stall 3 stays closed, so stalls 4 and 5 are free of guards. The total is 17.

## Understand The Problem

- The lanes form a tree, so each part below a stall is independent.
- A guard is paid only when both ends are open.
- Opening nothing gives 0, so the answer is never negative.

> **Note:** With a rule about neighbours, what matters about a child is whether it is open and whether it already has a partner.

## Coming Up With The Solution

### Example 1: a centre with three leaves

Take a centre worth 10 and leaves worth 2, 3 and 9, all lanes free. Pairing the centre with leaf 9 gives 19, but closing the centre gives 2 + 3 + 9 = 14. So the answer is 19.

**Why this example?** Only one leaf may join the centre, so the choice of partner matters.

### Brute force

Try all sets of stalls and reject those that break the rule. With 30000 stalls this is impossible.

### Optimal

Root the tree. For each stall keep `closed`, `alone` (open, no open child) and `gain`, the best extra from pairing with one child. Process children first. A closed parent takes the best of each child. An open parent takes `closed[child]`, and at most one child can instead contribute `alone[child] - cost`. Keep only the largest such difference.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-stalls-one-open-neighbour-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pairing with a child that already has a partner, which builds a chain of three open stalls.

**When only one child may behave differently, keep the best difference, not every choice.**
