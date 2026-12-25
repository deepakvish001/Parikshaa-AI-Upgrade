## Problem

**For every junction, say whether a ride from it back to itself can pass an odd number of ramps.**

```text
Input   Output
5 5     11100
1 2 0
2 3 1
3 1 0
4 5 1
5 4 1
```

Junctions 1, 2 and 3 form a loop with one ramp. Junctions 4 and 5 form a loop with two ramps, which is even.

## Understand The Problem

- A ride that returns stays inside one strongly connected group.
- The ride may repeat lanes, so it may take detours before it comes back.
- A lane from a junction to itself counts too.

> **Note:** Lanes between two different groups can never be part of a returning ride, so their ramps do not matter.

## Coming Up With The Solution

### Example 1: a square with one diagonal

Take lanes 1→2, 2→3, 3→4, 4→1 with no ramp, and 1→3 with a ramp. The marks along the path 1, 2, 3, 4 are all 0. The lane 1→3 says the mark of 3 should be 1. So some ride flips the box: for example 1→3→4→1.

**Why this example?** The lane that disagrees is a shortcut, not the lane that closes the loop. Both kinds must be checked.

### Brute force

Search from every junction over (junction, box side). That is up to 25000 searches of 75000 steps each.

### Optimal

Find the strongly connected groups. Give a mark to each junction: the mark of its parent in the depth-first search, changed if the lane has a ramp. A group is a subtree piece, so its marks are consistent along tree lanes. If all inner lanes agree with the marks, every returning ride is even. If one lane u→v disagrees, then the ride through that lane and the ride along the other way differ, and both can be closed by the same path back, so one of them is odd.

## Writing The Solution

Read the input, call `flipJunctions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-ride-box-comes-back-flip-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: ignoring the direction of the lanes and colouring the whole connected map.

**Inside a strongly connected group, one disagreement flips every junction.**
