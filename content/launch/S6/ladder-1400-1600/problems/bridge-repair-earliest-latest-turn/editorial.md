## Problem

**Find the range of days on which bridge x can be repaired.**

```text
Input   Output
5 3 3   3 4
1 2
2 3
3 4
```

Two bridges are forced before bridge 3, so day 3 is the earliest. One bridge is forced after it, so day 4 is the latest.

## Understand The Problem

- A rule works through chains: if `u` is before `v` and `v` before `w`, then `u` is before `w`.
- A bridge with no chain to `x` may go on either side.
- A circle anywhere means no full order, so the answer is `-1 -1`.

> **Note:** The days are positions in one line of all n bridges.

## Coming Up With The Solution

### Example 1: a fork

Take 4 bridges with rules 1 to 3 and 2 to 3, and x equal to 3. Bridges 1 and 2 must come first, so the earliest day is 3. Nothing follows bridge 3, but bridge 4 can be placed before it, so the latest day is 4.

**Why this example?** It shows that a free bridge widens the range.

### Brute force

Try every order of the bridges and keep the valid ones. With more than about ten bridges there are too many orders.

### Optimal

First remove bridges that wait for nothing, again and again; if some bridge is never removed, there is a circle. Otherwise walk backwards along the rules from `x` and count the bridges found, call it `a`. Walk forwards and count `b`. All `a` can be placed first, then `x`, giving day `a + 1`. Or everything except the `b` can be placed first, giving day `n - b`. Each walk touches each rule once.

## Writing The Solution

Read the input, call `turnRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-repair-earliest-latest-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: looking only at the rules that name `x` directly. Longer chains force more bridges to one side.

**Forced ancestors set the earliest place, forced descendants set the latest.**
