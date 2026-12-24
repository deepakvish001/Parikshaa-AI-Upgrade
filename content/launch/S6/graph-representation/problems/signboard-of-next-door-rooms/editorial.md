## Problem

**For every room, print how many rooms are next to it and which ones, in increasing order.**

```text
Input   Output
4 4     2 2 3
3 4     2 1 3
3 2     3 1 2 4
2 1     1 3
1 3
```

Room 1 is joined to 2 and 3. Room 2 is joined to 3 and 1. Room 3 is joined to 4, 2 and 1. Room 4 is joined only to 3.

## Understand The Problem

- A corridor works both ways, so `u v` puts `v` on the board of `u` and `u` on the board of `v`.
- The corridors come in any order, but each board is sorted.
- A room with no corridor still has a line.

> **Note:** These lists together are called the adjacency list of the graph.

## Coming Up With The Solution

### Example 1: a fork with numbers given out of order

Take 4 rooms and corridors 2-4, 2-1 and 2-3. The list of room 2 gets 4, then 1, then 3. Each of rooms 4, 1 and 3 gets 2. After sorting, room 2 has 1 3 4.

**Why this example?** The entries of room 2 arrive out of order, so you see why the lists must be sorted.

### Brute force

For each room, scan all corridors and collect the other ends. With 20000 rooms and 50000 corridors this is about 10^9 checks.

### Optimal

Make `n` empty lists. Read each corridor once and add it to both lists. All lists together hold `2 * m` numbers. Sort each list, then print its size and its numbers. A table of `n * n` cells would need 400 million cells here, so lists are the right choice.

## Writing The Solution

Read the input, call `signboards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signboard-of-next-door-rooms-run]]

The time complexity is O(n + m log m) and the extra space is O(n + m).

Common mistake: adding the corridor to one list only, or forgetting to sort.

**Lists store only the corridors that exist, so memory is small when corridors are few.**
