## Problem

**Add up the shortest rows that tell two settings apart, and count the pairs that no row tells apart.**

```text
Input       Output
5 2         10 0
0 0 0 0 1
2 1
3 1
4 1
5 1
5 5
```

6 pairs have equal lamps at the start. After one leaf 3 of them are still alike, after two leaves 1, after three none. 6 + 3 + 1 = 10.

## Understand The Problem

- The cost of a pair with different lamps is 0.
- Both machines get the same row of leaves.
- `go[s][j]` may be `s`.

> **Note:** Once a round splits no group, no later round will.

## Coming Up With The Solution

### Example 1: three settings in a line

Lamps 0, 0, 1 and one leaf type with 1 to 2, 2 to 3, 3 to 3. Round 0 has the groups {1, 2} and {3}, so 1 pair. In round 1 setting 2 leads to {3} but 1 leads to {1, 2}, so they split. The sum is 1.

**Why this example?** It shows that one round is one more leaf.

### Brute force

Improving a million pairs up to 1000 times is a billion steps or more.

### Optimal

Two settings are alike for rows of at most `t + 1` leaves when they are alike for `t` leaves and every leaf type takes them to settings alike for `t`. So the groups of round `t` give the groups of round `t + 1` in `O(n · m)`. A pair of cost `c` is together in `c` rounds, so the sum of the costs is the sum of the pairs still together, minus the pairs that never split. There are at most `n` rounds.

## Writing The Solution

Read the input, call `tellApart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-sorter-settings-told-apart-run]]

The time complexity is O(n^2 · m) and the extra space is O(n · m).

Common mistake: stopping after a few rounds. A long line of settings splits off only one setting a round.

**Refining groups answers a question about all pairs without touching the pairs.**
