## Problem

**Find the rectangle covered by the crane and its cell after t drives, without running the program.**

```text
Input     Output
F3(FFR)   0 2 0 3
3         0 0
0         1 3
4         2 1
7
```

After the first drive the crane repeats three times: two drives and a right turn. It covers x from 0 to 2 and y from 0 to 3.

## Understand The Problem

- Turns do not count as drives.
- The start cell belongs to the rectangle.
- Every repeat has k at least 2, so repeats that contain drives are nested at most 50 deep.

> **Note:** A piece run from (0, 0) facing north is fully described by drives, shift, turn and rectangle.

## Coming Up With The Solution

### Example 1: a repeat that turns

Take `4(FR)`. One copy moves 1 north and turns right. The four copies walk a unit square and come back, so the rectangle is 0 to 1 in both directions. A fifth copy would add nothing new.

**Why this example?** It shows the period of a turning body.

### Brute force

Run the program drive by drive. With up to 10^15 drives this never ends.

### Optimal

To join piece A and piece B, rotate B's shift and rectangle by A's turn, shift them by A's cell, and add the turns. For `k(body)`: if the body does not turn, every copy is the previous one slid by the same shift, so the first and last copy give the rectangle. If it turns, 2 or 4 copies bring the crane back with its first heading, so join at most 4 copies and reduce k by that period. Store for every program level the summary of each prefix. For a query, binary search the piece that holds drive t, move past the earlier pieces, skip the whole copies of a repeat in constant time, and go inside.

## Writing The Solution

Read the input, call `craneProgram`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-program-with-repeats-run]]

The time complexity is O(n + q · D · log n), D is the depth of repeats, at most 50 where drives exist and the extra space is O(n).

Common mistake: taking only the first and last copy of a turning body, or forgetting that all k copies turn the crane.

**Make pieces that compose, and you never need to run them.**
