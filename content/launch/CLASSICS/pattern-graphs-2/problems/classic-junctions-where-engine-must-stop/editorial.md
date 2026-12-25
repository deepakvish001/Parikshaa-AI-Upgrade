## Problem

**List every junction from which every drive must end.**

```text
Input   Output
6 7     3
1 2     4 5 6
2 3
3 1
3 4
4 5
6 4
6 5
```

Junction 5 is a dead end, so it is safe. Junction 4 leads only to 5, and junction 6 leads only to 4 and 5, so both are safe. Junctions 1, 2 and 3 form a loop.

## Understand The Problem

- A track `u v` can be used only from `u` to `v`.
- Safe means that all choices end. One endless choice is enough to make a junction unsafe.
- A junction with no leaving track is safe.

> **Note:** Do not search for one way out. The driver chooses the track, so every track from the junction must lead to safety.

## Coming Up With The Solution

### Example 1: a loop with a side exit

Take tracks 1 to 2, 2 to 3, 3 to 2 and 1 to 4. Junction 4 is a dead end, so it is safe. Junction 1 has one track to 4, but its other track goes to 2, and 2 and 3 circle for ever. Only junction 4 is safe.

**Why this example?** It shows that a safe exit does not help while another track leads to a loop.

### Brute force

Mark every junction whose tracks all go to marked junctions, and repeat rounds until nothing changes. On one long line each round marks only one junction, so 50000 rounds cost about 2.5 billion checks.

### Optimal

A junction is safe exactly when all its leaving tracks go to safe junctions. So count the leaving tracks of each junction. Put every junction with count 0 in a queue. Take one junction and walk its entering tracks backwards: lower the count of each source. When a count reaches 0, queue that junction. Junctions on a loop, and junctions that can reach a loop, never reach 0. The safe ones are those with count 0, read from `1` to `n`, so no sorting is needed.

## Writing The Solution

Read the input, call `safeJunctions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-junctions-where-engine-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: peeling from the junctions that no track enters. That answers a different question: which junctions no loop can reach.

**When a node depends on all its next nodes, peel the reversed graph from the dead ends.**
