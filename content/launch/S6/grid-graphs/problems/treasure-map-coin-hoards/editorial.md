## Problem

**Count the groups of coins, joined by sides or corners, that hold at least `k` coins.**

```text
Input   Output
3 5 3   1
o....
.o..o
..o..
```

The coins at the top left, the middle and the third row touch corner to corner, so they are one hoard of 3. The single coin on the right is too small for `k = 3`.

## Understand The Problem

- A square has up to eight neighbours.
- `k` is a lower limit: a hoard of exactly `k` coins counts.
- The map does not wrap around at its edges.

> **Note:** Changing four directions to eight can merge many small groups into one large group.

## Coming Up With The Solution

### Example 1: a zigzag chain

Take the rows `o.o` and `.o.` with `k = 2`. The left coin touches the middle coin by a corner, and the middle coin touches the right one in the same way. All three are one hoard of 3 coins, so the answer is 1.

**Why this example?** With side neighbours only, this map would have three hoards of one coin and the answer would be 0.

### Brute force

Give every coin a label and let touching coins copy the smaller label again and again. A long chain needs many rounds, and counting the labels at the end is slow too.

### Optimal

Scan the squares. From each coin not yet dug, run a search with a stack. Mark a coin as dug the moment you push it, so it is never counted twice. For every popped coin look at the 3 by 3 block around it, keeping inside the map. When the stack empties, the hoard is complete: if it holds at least `k` coins, add one. Each coin is popped once and looks at only nine squares.

## Writing The Solution

Read the input, call `bigHoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-map-coin-hoards-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: writing `> k` in place of `>= k`, which drops every hoard of exactly `k` coins.

**The neighbour list is the only part of a flood fill that knows the shape of a step.**
