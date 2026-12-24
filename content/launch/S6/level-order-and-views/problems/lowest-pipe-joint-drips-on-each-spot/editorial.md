## Problem

**For every spot, name the lowest joint above it, smallest number on a tie.**

```text
Input        Output
5            9 5 4 6
5 9 6 -1 4
```

The first joint 5 is alone on spot 0. Joint 9 is on spot -1, joint 4 on spot 1 and joint 6 on spot 2. Each spot has one joint, so all are noticed.

## Understand The Problem

- A left pipe moves 1 spot left, a right pipe 2 spots right.
- Only the lowest joint on a spot counts.
- A spot with no joint prints nothing.

> **Note:** Because a right pipe jumps two spots, some spots in the middle may stay empty.

## Coming Up With The Solution

### Example 1: two joints that meet on one spot

Take `9 2 7 -1 8 5`. Joint 9 is at spot 0. Joint 2 is at -1 and joint 7 at 2. Joint 8 is under 2, at spot 1. Joint 5 is left of 7, also at spot 1 and equally low. So spot 1 shows 5. The answer is 2 9 5 7.

**Why this example?** Joints 8 and 5 tie on spot and depth, so it tests the smallest number rule.

### Brute force

Walk the whole tree once for every spot and keep the lowest joint there. It is quadratic when the pipes form one long slant.

### Optimal

Visit the joints with a queue, carrying the spot and the depth. For each spot store the best pair seen: a greater depth wins, and at equal depth a smaller number wins. At the end, read the spots from left to right.

## Writing The Solution

Read the input, call `dripMap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lowest-pipe-joint-drips-on-eac-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using one spot for both kinds of pipe, or letting the later joint win a tie.

**A bottom view keeps the last level of each column; read the tie rule every time.**
