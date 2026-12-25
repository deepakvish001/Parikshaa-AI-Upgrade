## Problem

**List the rooms whose closing separates some other rooms from each other.**

```text
Input   Output
5 5     2 1 4
1 2
2 3
3 1
1 4
4 5
```

Room 1 is the only link between the loop 2, 3 and the line 4, 5. Room 4 is the only link to room 5.

## Understand The Problem

- Rooms are nodes and corridors are edges of a connected graph.
- Such a room is often called a cut vertex or articulation point.
- The output begins with the count.

> **Note:** A dead-end room is never critical, and in one big loop no room is.

## Coming Up With The Solution

### Example 1: two triangles that share a room

Rooms 1, 2, 3 form a loop, and rooms 3, 4, 5 form another. Start at 1, then visit 2, 3, 4, 5 with numbers 1 to 5. Room 5 has a corridor back to 3, so its low is 3, and room 4 gets low 3 too. Room 3 has number 3, and its child 4 cannot climb above it, so room 3 is critical. The corridor from 3 back to 1 gives room 3 low 1.

**Why this example?** No single corridor here is critical, yet room 3 is.

### Brute force

Close every room in turn and walk the rest of the hospital. That is about 5 billion steps for 50000 rooms, too slow.

### Optimal

Walk depth first, using your own stack because the path can be 50000 rooms long. `num` is the order of discovery. `low` is the smallest `num` that a room or anything below it touches by a corridor other than the one to its parent. When a child finishes, its parent takes the smaller low. If the child's low is at least the parent's number, everything under that child depends on the parent. The starting room has nothing above it, so it is critical only with two or more children in the walk.

## Writing The Solution

Read the input, call `criticalRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hospital-rooms-that-sp-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Forgetting the separate rule for the start, or testing with strictly greater.

**A child that cannot climb above its parent makes the parent critical.**
