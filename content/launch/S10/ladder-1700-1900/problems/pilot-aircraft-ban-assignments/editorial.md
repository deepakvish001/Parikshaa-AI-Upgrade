## Problem

**Count one-to-one assignments of pilots to aircraft that avoid every banned pair.**

```text
Input   Output
3 4     1
1 1
1 2
2 2
3 3
```

Only one order of the aircraft survives all four bans in sample 1.

## Understand The Problem

- Each pilot takes one aircraft, each aircraft one pilot.
- A ban is an edge between a pilot and an aircraft.
- With degree at most 2, every connected part is a path or a cycle.

> **Note:** Sets of bans that share a pilot or an aircraft can never be broken together, so they count as zero.

## Coming Up With The Solution

### Example 1: a square of bans

Let `n = 3` and ban pilot 1 and pilot 2 from aircraft 1 and 2. This is a cycle of 4 bans. There are 4 sets of one ban and 2 sets of two bans that do not touch. So the answer is `6 - 4·2 + 2·1 = 0`: pilots 1 and 2 would both need aircraft 3.

**Why this example?** It shows that a cycle has fewer non-touching sets than a path of the same length.

### Brute force

Try all `n!` orders. Beyond 10 pilots this is too slow.

### Optimal

Choose `j` bans to break with no shared end, then place the other `n - j` pilots freely in `(n - j)!` ways. Alternate the signs. To get `r_j`, walk each path keeping two lists, last ban chosen or not, multiplied into the lists of earlier parts. For a cycle, either skip one ban and solve a path of `e - 1`, or take it and solve a path of `e - 3`.

## Writing The Solution

Read the input, call `countAssignments`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pilot-aircraft-ban-assignments-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: Treating a cycle as a path, which chooses two bans that share a pilot.

**Small degree means the graph of bans is simple enough to count matchings directly.**
