## Problem

**Find the fewest cells the ball rolls in total to stop exactly on the hole.**

```text
Input     Output
4 5       5
.....
.#...
.....
...#.
0 0 3 2
```

Down rolls 3 cells, then right rolls 2 cells and the wall at row 3, column 3 stops the ball on the hole. The total is 5.

## Understand The Problem

- A push moves the ball until the next cell is a wall or the edge.
- We add up cells, not pushes.
- Only a stop counts, so passing over the hole is nothing.

> **Note:** Most cells of an open floor are never stopping places. The search only needs the cells where the ball can stand.

## Coming Up With The Solution

### Example 1: one wall changes the stops

Take one row `....#.` with the ball in column 0. A push to the right moves it through columns 1, 2 and 3. Column 4 is a wall, so it stops in column 3 after 3 cells. Without that wall it would go on to column 5, and column 3 could not be a stop.

**Why this example?** It shows that walls decide where the ball can stand.

### Brute force

Keep a best distance for each reached cell and repeat all pushes until nothing gets better. It is right, but one round can improve only a little, so on a large floor it repeats far too much work.

### Optimal

Think of each stopping cell as a node and each push as an edge whose length is the number of cells rolled. All lengths are zero or more, so Dijkstra works. Take the unfinished cell with the smallest distance, roll in the four directions, and lower the distance of the cell where the ball stops. When the hole comes out of the queue, its distance is final. If the queue empties first, print `-1`. An interviewer may next ask for the push directions: store how each cell was reached.

## Writing The Solution

Read the input, call `fewestRoll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-ball-roll-to-ho-run]]

The time complexity is O(h · w · (h + w + log(h · w))) and the extra space is O(h · w).

Common mistake: using a plain queue. It finds the fewest pushes, and that path can be longer in cells.

**Unequal move lengths need Dijkstra, and the nodes are the places where you can stop.**
