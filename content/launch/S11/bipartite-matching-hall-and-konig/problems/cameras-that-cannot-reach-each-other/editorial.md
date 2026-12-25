## Problem

**Choose the most rooms so that no chosen room can walk to another chosen room, and print them.**

```text
Input   Output
5 4     4
1 2     2 3 4 5
1 3
1 4
1 5
```

Room 1 reaches all others, so choosing it allows only one camera. Rooms 2 to 5 do not reach each other, so four cameras fit.

## Understand The Problem

- A walk may use many doors.
- Rooms on a common loop can hold only one camera in total.
- Only the size is fixed; the rooms printed may differ.

> **Note:** Checking only direct doors accepts two rooms that are joined by a long walk.

## Coming Up With The Solution

### Example 1: two arrows into one

Rooms 1 and 2 both have a door to room 3. Choosing 1 and 2 gives two cameras; choosing 3 gives one. Two chains, 1 to 3 and 2 alone, cover everything.

**Why this example?** It shows that the fewest covering chains match the largest answer.

### Brute force

Trying every subset of 500 rooms is impossible.

### Optimal

First find what each room reaches with one search per room, and keep one room of each group that reach each other. Reachability is now a partial order. By Dilworth, the largest antichain equals the fewest chains that cover it, which is points minus a maximum matching of pairs `a reaches b`. To get the set itself, take König's alternating search from unmatched left copies. A room is chosen when its left copy is reached and its right copy is not: it is outside the minimum vertex cover on both sides.

## Writing The Solution

Read the input, call `cameraRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cameras-that-cannot-reach-each-run]]

The time complexity is O(n · (n + m) + n³) and the extra space is O(n²).

Common mistake: matching only the direct doors, which gives paths that may not share rooms instead of an antichain.

**Close the order first, then König hands you the set.**
