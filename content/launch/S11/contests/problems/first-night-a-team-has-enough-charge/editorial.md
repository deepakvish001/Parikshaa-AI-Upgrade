## Problem

**For each team find the first event after which its stations hold enough charge.**

```text
Input      Output
4 5 3      5 3 -1
2 1 5
1 1 2
2 2 3
1 3 2
2 3 4
8 2 2 3
11 2 1 2
1 1 4
```

Station 2 does not receive the 5 units given before its cable, so team 1 has to wait until event 5.

## Understand The Problem

- A plug-in reaches only the stations in the group at that moment.
- A team's total never goes down.
- Stations of a team may lie in many groups.

> **Note:** Cables only join, so a disjoint set fits.

## Coming Up With The Solution

### Example 1: two stations

Plug in 4 at station 1, join 1 and 2, plug in 1. Station 1 holds 5 and station 2 holds 1. A team that owns only station 1 and needs 5 has 4 after event 1, so it is ready after event 3.

**Why this example?** It shows that old charge stays where it was.

### Brute force

Replay the events for each team. That is `20000` teams times `20000` events, each touching many stations.

### Optimal

Totals only grow, so each team's answer can be binary searched. Run all searches together: in one round sort the teams by their middle event, replay the events once and check each team at its event. About 15 rounds are enough. For charges keep a disjoint set joined by size without path compression. A station's charge is the sum of the stored numbers up to the root. A plug-in adds to the root. When root `b` goes under root `a`, subtract the number of `a` from `b`, so the sums stay as they were and later additions to `a` reach `b`.

## Writing The Solution

Read the input, call `readyTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-night-a-team-has-enough-run]]

The time complexity is O((m + S) log m log n) and the extra space is O(n + m + S).

Common mistake: giving newcomers the old charge, or compressing paths without fixing the stored numbers.

**Many first-time questions on a growing quantity can share their binary searches.**
