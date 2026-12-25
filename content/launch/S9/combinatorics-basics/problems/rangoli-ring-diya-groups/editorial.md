## Problem

**Count the sets of `m` places on a ring of `n` that form exactly `b` groups.**

```text
Input   Output
4       4
4 2 1   2
4 2 2   12
6 3 2   1
5 5 1
```

For 4 places and 2 diyas the sets {1,2}, {2,3}, {3,4}, {4,1} are one group each. The sets {1,3} and {2,4} are two groups.

## Understand The Problem

- `n` is the number of places and `m` the number of diyas.
- `b` is the number of groups asked for.
- Places are numbered, so rotated sets count separately.

> **Note:** A group may run across the join of places `n` and `1`.

## Coming Up With The Solution

### Example 1: five places, two diyas, two groups

Take n = 5, m = 2, b = 2. The two diyas must not touch. There are 10 pairs of places and 5 of them are neighbours, so 5 sets have two groups. The formula gives 5/2 · 1 · 2 = 5.

**Why this example?** It is small enough to check by listing, and it shows the division by `b`.

### Brute force

List every set of `m` places and count its groups. With a million places this cannot be done.

### Optimal

Pick one group as the first and remember where it starts: `n` choices. From there the ring reads group, gap, group, gap, and ends with a gap. The `b` group sizes are positive and add to `m`: `C(m-1, b-1)` ways. The gap sizes add to `n - m`: `C(n-m-1, b-1)` ways. Every set was built once for each of its `b` groups, so divide by `b` with a modular inverse. Build factorials up to a million once.

## Writing The Solution

Read the input, call `countRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-ring-diya-groups-run]]

The time complexity is O(N + t), N is the largest n and the extra space is O(N).

Common mistake: using the formula for a straight line, or forgetting the full ring.

**On a circle, mark a starting point, count, then divide by the number of marks.**
