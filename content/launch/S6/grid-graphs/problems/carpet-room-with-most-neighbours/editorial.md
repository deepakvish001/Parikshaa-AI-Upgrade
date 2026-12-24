## Problem

**Find the colour room with the most different neighbouring rooms, and report its first tile.**

```text
Input   Output
2 3     1 2 3
abb
cbd
```

The three `b` tiles are one room. It touches the `a` tile, the `c` tile and the `d` tile, which makes 3 neighbours. No other room has more than 2.

## Understand The Problem

- A room is joined by sides and by one colour only.
- The same letter in two far places gives two rooms.
- A neighbour is counted once, even with a long shared border.

> **Note:** Reading order decides ties, so number the rooms in the order you meet them.

## Coming Up With The Solution

### Example 1: one long border and one short one

Take rows `aab`, `aab` and `ccb`. The `a` room shares two sides with `b` and two with `c`, but it has just 2 neighbours. The `b` room touches `a` and `c`, also 2, and so does `c`. All are equal, so the room of the first tile wins.

**Why this example?** Counting sides instead of rooms gives 4 for the first room, which is wrong.

### Brute force

For every room, scan all the tiles and collect the labels next to it. With 100000 rooms on a chequered floor this is about ten billion steps.

### Optimal

Flood fill the grid once and give each room a number in reading order. Then look at each tile and only its right and lower tile, so every shared side is seen once. When the numbers differ, add each room to the other's set. Finally take the first room with the largest set. Sets remove repeated borders.

## Writing The Solution

Read the input, call `busiestRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:carpet-room-with-most-neighbou-run]]

The time complexity is O(n · m · log(n · m)) and the extra space is O(n · m).

Common mistake: treating all tiles of one letter as one room, or counting each shared side as a new neighbour.

**Label first, then walk the borders once.**
