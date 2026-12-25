## Problem

**Count the regions that the beams close off from the outside.**

```text
Input     Output
4         1
0 0 4 0
0 3 4 3
0 0 0 3
4 0 4 3
```

Four corners give 4 meetings. The first three join new groups and the fourth closes the rectangle, so the answer is 1.

## Understand The Problem

- Only meetings between a horizontal and a vertical beam exist.
- A meeting at an end is still a meeting.
- A group is a set of beams connected through meetings.

> **Note:** Treat meetings and beam ends as corners. Every beam with k points on it gives k - 1 lines, so lines minus corners is meetings minus n.

## Coming Up With The Solution

### Example 1: a ladder with two rungs

Two posts and two rungs give 4 meetings. All 4 beams form one group, which took 3 merges. So there is 4 - 3 = 1 patch between the rungs.

**Why this example?** It shows that every extra meeting inside one group closes exactly one new patch.

### Brute force

Draw everything on a compressed grid and flood the empty cells. The grid can have 2 billion cells.

### Optimal

By Euler's formula the patches are meetings minus n plus groups, which equals meetings minus successful merges. Sweep the x coordinate. Keep active horizontal beams in a segment tree over their heights, with a count in every node. A vertical beam adds the counts of its range and merges those groups. When all beams below a node are already in one group, store that group there and stop, so repeated merges cost little. Add beams before the verticals at the same x and remove them after.

## Writing The Solution

Read the input, call `sealedPatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:laser-beams-that-seal-floor-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: forgetting that separate drawings each need their own term in the formula.

**For regions of a drawing, count corners, lines and groups instead of looking at the area.**
