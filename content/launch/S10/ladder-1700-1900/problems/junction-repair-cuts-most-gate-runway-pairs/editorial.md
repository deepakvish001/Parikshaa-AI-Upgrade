## Problem

**Find the junction whose closure loses the most gate and runway pairs.**

```text
Input       Output
5 4         3 2
1 0 0 0 1
0 1 0 1 0
1 2
2 3
3 4
4 5
```

On the line, closing junction 2 keeps only gate 5 with runway 4, so 3 of the 4 paths are lost.

## Understand The Problem

- Only pairs inside one connected part count, before and after.
- The closed junction's own gate and runway are lost too.
- Pieces after closing are some child subtrees and the rest of the part.

> **Note:** Each closing touches only one connected part, so other parts cancel out.

## Coming Up With The Solution

### Example 1: a triangle with a tail

Junctions 1, 2, 3 form a triangle and 4 hangs on 3. Gates at 1 and 4, runway at 2. There are 2 paths. Closing 3 leaves gate 1 with runway 2, and gate 4 alone, so 1 path is lost. Closing 2 removes the runway, so both are lost.

**Why this example?** It shows that a junction which cuts the airport is not always the worst one.

### Brute force

Close every junction and search again. With 50000 junctions that is billions of steps.

### Optimal

Run a depth-first search in each part and keep the lowest entry time each subtree can reach, and its gate and runway counts. For a junction `v`, a child `u` with `low[u] ≥ disc[v]` forms a piece on its own. Everything else, minus `v`, forms one more piece. The paths left are the sum of gates times runways over the pieces, and the loss is the part's total minus that. Use 64-bit numbers.

## Writing The Solution

Read the input, call `worstJunction`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:junction-repair-cuts-most-gate-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: treating every child as cut off, although a back taxiway keeps it joined.

**A vertex splits the tree exactly at the children that cannot climb past it.**
