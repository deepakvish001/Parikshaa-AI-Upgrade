## Problem

**List the rooms that have a corridor coming in and none going out.**

```text
Input   Output
6 4     2
1 2     4 5
2 4
3 5
1 4
```

The corridors lead into rooms 2, 4, 5 and 4. Corridors start from rooms 1, 2 and 3. So rooms 4 and 5 have a way in and no way out.

## Understand The Problem

- `u v` is one-way: it goes out of `u` and into `v`.
- A room with no corridor at all is not a trap.
- The count is printed first, then the rooms.

> **Note:** The number of edges into a node is its in-degree. The number going out is its out-degree.

## Coming Up With The Solution

### Example 1: a fork with one return

Take 4 rooms and corridors 2-1, 2-3 and 3-2. Room 2 has two ways out and one way in. Room 3 has one in and one out. Room 1 has one in and none out. Room 4 has nothing. The only trap is room 1.

**Why this example?** It has a trap, a room with no corridor, and two rooms joined both ways.

### Brute force

For each room, search all corridors for one coming in and one going out. With 70000 rooms and 70000 corridors this is about 5 * 10^9 checks.

### Optimal

Keep two counters for every room. Read each corridor once: add 1 to `out[u]` and 1 to `into[v]`. Then go through the rooms in order and keep those with `into > 0` and `out == 0`. The order of the walk keeps the answer sorted.

## Writing The Solution

Read the input, call `trapRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rooms-you-cannot-walk-out-of-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: taking every room without a way out, so that empty rooms slip in.

**In a directed graph, keep in-degree and out-degree apart.**
