## Problem

**For three rooms, say which of them can lie on a trip without a repeated room between the other two.**

```text
Input   Output
6 6 3   111
1 2     110
2 3     010
3 1
3 4
4 5
5 6
1 2 3
1 2 5
1 4 6
```

In the first question the three rooms share one loop, so all get 1. Room 5 in the second question is two doors away from the loop, so it gets 0.

## Understand The Problem

- A trip may not repeat a room, so it cannot go out and come back through the same door.
- Each question is three separate checks with the same three rooms.
- The building is connected, so a trip always exists between two rooms.

> **Note:** Passing through a cut room once is fine, but entering a side part behind it would need that room twice.

## Coming Up With The Solution

### Example 1: a loop with a tail

Take rooms 1 to 4 where 1, 2, 3 form a loop and 4 hangs from 1. For the question 4, 2, 3: room 4 cannot be in the middle, because it is a dead end. Room 2 can: go 4, 1, 2, 3. Room 3 can as well: 4, 1, 3, 2. The answer is 011.

**Why this example?** It shows a dead end that fails and two rooms that work by going round the loop both ways.

### Brute force

Try every trip between two rooms and look for the third. With many loops the number of trips grows exponentially, so this works only for a few rooms.

### Optimal

Split the passages into biconnected blocks with low-link values and join every block to its rooms: this is the block-cut tree. A trip from x to y crosses exactly the blocks on the tree path, in order. Inside a block with at least two entry and exit rooms, there is always a route through any third room. So w works when it is on the path or next to a block on it, which means its distance to the path is at most 1. That distance is half of d(w,x) + d(w,y) - d(x,y), found with lowest common ancestors.

## Writing The Solution

Read the input, call `middleRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-of-three-rooms-can-sit-b-run]]

The time complexity is O((n + m) log n + q log n) and the extra space is O(n log n + m).

Common mistake: cutting only at bridges. Two loops that share one room are two blocks, and you cannot visit one loop on the way and come back.

**Simple paths live in blocks: ask which blocks the tree path crosses.**
