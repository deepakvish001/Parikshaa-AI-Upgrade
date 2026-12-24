## Problem

**Find for every room the number of corridor ends at it.**

```text
Input   Output
5 4     2 3 2 1 0
1 2
2 3
3 1
2 4
```

Room 1 is on corridors 1-2 and 3-1, so it has 2 mats. Room 2 is on three corridors and room 3 on two. Room 4 is on one, and room 5 on none.

## Understand The Problem

- A corridor `u v` gives one mat to `u` and one mat to `v`.
- Two corridors between the same rooms are two corridors.
- Every room is printed, also a room with 0 mats.

> **Note:** In a graph, the number of edge ends at a node is called its degree.

## Coming Up With The Solution

### Example 1: a short chain with one repeated corridor

Take 3 rooms and corridors 1-3, 3-2 and 1-3. After the first, rooms 1 and 3 have 1 mat. After the second, room 3 has 2 and room 2 has 1. After the third, room 1 has 2 and room 3 has 3. The answer is 2 1 3.

**Why this example?** The repeated corridor shows that we count corridors, not neighbouring rooms.

### Brute force

For each room, read all corridors and count how often the room appears. With 70000 rooms and 70000 corridors this is about 5 * 10^9 checks.

### Optimal

One corridor only changes two counters. So start all counters at 0, read each corridor once, and add 1 to the counter of each of its two rooms. The total of all counters is always `2 * m`.

## Writing The Solution

Read the input, call `matCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:doormats-for-every-classroom-d-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: adding the mat only at the first room, as if the corridor had a direction.

**An undirected edge adds 1 to the degree of both of its ends.**
