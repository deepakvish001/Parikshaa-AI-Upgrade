## Problem

**Count the pieces of land that the walls shut in completely.**

```text
Input      Output
6          3
0 0 10 0
0 3 10 3
1 -1 1 4
4 -1 4 4
7 -1 7 4
9 -1 9 4
```

The long walls are cut by four cross walls. That gives 8 meeting points, 6 walls and 1 group, so 8 - 6 + 1 = 3.

## Understand The Problem

- A plot is a region you cannot leave without crossing a wall.
- Ends that stick out add nothing.
- Walls that touch at an end do meet.

> **Note:** Walls of one direction never touch, so every meeting is one east-west wall with one north-south wall.

## Coming Up With The Solution

### Example 1: one square

A square has 4 walls, 4 corners and 1 group: 4 - 4 + 1 = 1 plot. Add a second square far away: 8 - 8 + 2 = 2.

**Why this example?** The number of groups matters as soon as walls are not connected.

### Brute force

Paint the walls on a grid and flood it. Coordinates up to a hundred million make the grid impossible.

### Optimal

Take meeting points and free wall ends as graph points. Euler's formula gives plots = meetings - walls + groups. With union find, groups is walls minus successful unions, so the answer is meetings minus unions. Sweep in x. East-west walls enter and leave an ordered set by height. A north-south wall adds the number of active walls in its range to the meetings, joins the first of them, and then joins neighbours up to the last one. Keep a set of neighbouring pairs not yet known to be joined, and remove each pair after joining it. A new or removed wall creates only a constant number of such pairs, so all work is O(n log n).

## Writing The Solution

Read the input, call `closedPlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-plots-from-walls-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining every met wall one by one, forgetting the groups, or closing a wall before handling walls at its east end.

**Count faces through Euler; never trace them.**
