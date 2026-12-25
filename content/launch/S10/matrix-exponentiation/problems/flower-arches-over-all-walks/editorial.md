## Problem

**Sum the number of arched paths over all walks of exactly `L` paths from `s` to `t`.**

```text
Input       Output
3 4 3 1 3   3
1 1 0
1 2 1
2 3 0
3 3 1
```

Only two walks of 3 paths lead from fountain 1 to fountain 3. They pass 1 and 2 arches, so the total is 3.

## Understand The Problem

- Parallel paths are different paths and give different walks.
- An arch is counted every time it is passed.
- `L` can be 10^18, while `n` is at most 40.

> **Note:** For two pieces of a walk, every first piece pairs with every second piece.

## Coming Up With The Solution

### Example 1: two paths there, one back

From 1 there is a path to 2 with an arch, and a plain path 2 to 1. In 4 paths from 1 to 1 the only walk goes twice round and passes 2 arches.

**Why this example?** It shows that the same arch counts again each round.

### Brute force

Move one path at a time with a count and a total per fountain. This is `O(L · m)` and cannot reach 10^18.

### Optimal

Let `A` count walks and `D` hold their total arches between each pair. Join two pieces: the counts multiply to `A1·A2`. A joined walk has the arches of both pieces, so the total is `A1·D2 + D1·A2`. This rule is associative, so square the one-path pair and apply the powers for the bits of `L` to a single starting row.

## Writing The Solution

Read the input, call `totalArches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flower-arches-over-all-walks-run]]

The time complexity is O(n^3 · log L) and the extra space is O(n^2).

Common mistake: writing `2·A·D` for the square. `A·D` and `D·A` are different in general.

**To sum over walks, carry the count and the sum together.**
