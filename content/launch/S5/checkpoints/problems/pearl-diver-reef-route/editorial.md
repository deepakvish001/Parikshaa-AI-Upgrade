## Problem

**Find the most pearls on a route from the top left to the bottom right with at most t moves.**

```text
Input   Output
2 2 3   12
15
92
```

There are two routes of 2 moves, through the 5 or through the 9. The one through the 9 gives 12, and 3 moves are not needed.

## Understand The Problem

- A route cannot use a cell twice.
- Moves may go in all four directions.
- The route stops the first time it reaches the boat.

> **Note:** The grid has at most 25 cells, which is why trying routes one by one is fine.

## Coming Up With The Solution

### Example 1: a detour on a small reef

Take rows 19 and 99, and 1 move more than the shortest route. From the start, going right then down gives 1 + 9 + 9 = 19. Going down then right also gives 1 + 9 + 9 = 19. A longer route is impossible in a 2 by 2 reef without repeating, so the answer is 19.

**Why this example?** It shows that two routes can tie and that a free move does not always help.

### Brute force

Grow every route one move at a time and store all of them. This repeats the whole search and keeps a huge number of routes in memory.

### Optimal

Search with depth first: enter a cell, add its pearls, and if it is the boat, update the best. Otherwise mark it, try the four neighbours that are free, and unmark it on the way back. Before entering a neighbour, check that the distance to the boat is not more than the moves left.

## Writing The Solution

Read the input, call `mostPearls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pearl-diver-reef-route-run]]

The time complexity is O(3^t), at most the number of simple routes in a 5 by 5 grid and the extra space is O(r · c).

Common mistake: forgetting to unmark a cell. Then later routes see it as used and miss the best answer.

**Choose, explore, undo: the same three lines solve most small search problems.**
