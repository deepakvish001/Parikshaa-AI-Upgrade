## Problem

**After each new cable, count the rooms whose removal would split the other rooms apart.**

```text
Input   Output
5 3     2
1 2     1
2 3     0
3 4
2 5
1 3
1 4
1 5
```

In the first sample room 2 has three old cables. It becomes safe only when all three are in one group, after the third new cable.

## Understand The Problem

- The old cables form a tree, so at the start every room with two or more cables is critical.
- Cables are only added, so a safe room never becomes critical again.
- A repeated cable is allowed and may change nothing.

> **Note:** Being on a loop is not enough: two loops that share only one room leave that room critical.

## Coming Up With The Solution

### Example 1: two loops at one room

Take old cables 1-2, 2-3, 3-4, 4-5. Rooms 2, 3, 4 are critical. Add 1-3: the first two cables become one group, so room 2 is safe and the count is 2. Add 3-5: the last two cables form another group. Room 4 is safe, but room 3 has two groups, so the count is 1.

**Why this example?** Room 3 is on both loops and is still critical.

### Brute force

After every cable, remove each room and search the graph. That is about q times n times n steps, hopeless for 35000.

### Optimal

Root the tree. Every old cable is named by its lower room. Keep cables of one block in one set and store the highest room of the set. A room is critical while its cables lie in two or more sets. A new cable from u to v makes one block of all sets on the tree path. Climb from each end: jump to the top of the current set, join it with the set of the cable above, and lower the count of that room. At the lowest common ancestor join the two sides, only if they differ. Each join happens at most n times in total.

## Writing The Solution

Read the input, call `criticalRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-intercom-cables-rooms-stil-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: marking every room inside the path as safe, or lowering the meeting room twice.

**One merge of two groups costs exactly one room one group.**
