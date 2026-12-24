## Problem

**Find the rooms that lie on every shortest walk from room 1 to room `n`.**

```text
Input   Output
5 5     3
1 2     1 4 5
1 3
2 4
3 4
4 5
```

Both shortest walks use 3 doors. They differ only at distance 1, where one takes room 2 and the other room 3, so neither is forced.

## Understand The Problem

- Only walks with the fewest doors matter.
- A room on one shortest walk but not another is not printed.
- The order is the distance from room 1.

> **Note:** A dead end next to room 1 has a distance too, but no shortest walk enters it.

## Coming Up With The Solution

### Example 1: a split that joins again

Take doors 1-2, 2-3, 2-4, 3-5, 4-5 and 2-6 with exit 5. Room 6 is a dead end. Distances from room 1 are 0, 1, 2, 2 and 3. Rooms 3 and 4 share distance 2, so the forced rooms are 1, 2 and 5.

**Why this example?** It has both a split and a dead end, the two things that fool quick ideas.

### Brute force

Close one room at a time and search again. With 50000 rooms this means 50000 searches, billions of steps.

### Optimal

Search from room 1 and from room `n`. A room is on some shortest walk exactly when its two distances add to the total. Each shortest walk visits one such room at every distance from 0 to the total. So a distance with a single such room forces it, and a distance with two or more lets walks avoid each one.

## Writing The Solution

Read the input, call `mustPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-rooms-no-short-walk-ski-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting all rooms at a distance. A dead end then hides a room that is in fact forced.

**Two searches, one from each end, tell which vertices can be on a shortest path.**
