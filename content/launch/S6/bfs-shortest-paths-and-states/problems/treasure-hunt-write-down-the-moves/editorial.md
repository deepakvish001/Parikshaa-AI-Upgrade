## Problem

**Print the shortest list of moves to the treasure that is first in dictionary order.**

```text
Input   Output
3 4     DDRRR
S..#
.#..
...T
```

The treasure is 5 moves away. Going down is possible at the start and `D` is the smallest letter, so the list begins with `D`. It ends as `DDRRR`.

## Understand The Problem

- A list is judged first by its length, then letter by letter.
- The letter order is `D`, `L`, `R`, `U`.
- A walled-off treasure gives `-1`.

> **Note:** The smallest first letter is only useful if that move still keeps the path shortest. That is why you need distances to the treasure.

## Coming Up With The Solution

### Example 1: a small open field

Take a 2 by 2 open grid with S at top left and T at bottom right. Both neighbours of S are 1 move from T. `D` is smaller than `R`, so the answer is `DR`.

**Why this example?** Two paths have the same length, so only the letter order decides.

### Brute force

Store the best list on each square and keep improving it from neighbours. With 100000 squares and long lists this is far too slow.

### Optimal

Run a breadth-first search from the treasure, so every square knows its distance to T. Start at S. Among the four directions in the order D, L, R, U, take the first neighbour whose distance is exactly one less. Repeat until you stand on T. Every choice keeps the path shortest, and it uses the smallest letter possible at that position.

## Writing The Solution

Read the input, call `treasureMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-hunt-write-down-the-m-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: choosing a direction only because it looks closer on the map. Walls can make that way longer.

**Measure from the end, then choose from the start.**
