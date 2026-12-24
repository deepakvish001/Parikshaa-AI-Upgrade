## Problem

**Find the desk that owns the most cells, when every cell goes to its nearest desk.**

```text
Input   Output
1 5     1 3
D...D
```

The middle cell of `D...D` is 2 steps from both desks and goes to desk 1, so desk 1 owns 3 cells.

## Understand The Problem

- Desks get their numbers by reading the grid row by row.
- Walls block the way, so the straight distance is not the walking distance.
- A desk's own cell counts for it.

> **Note:** Open cells that no desk can reach are not counted for anyone.

## Coming Up With The Solution

### Example 1: two desks around a wall

Take the rows `D.#` and `..D`. Desk 1 is at the top left and desk 2 at the bottom right. In the first step desk 1 takes the cell to its right and the cell below it. The bottom middle cell is 2 steps from desk 1 but only 1 step from desk 2, so desk 2 takes it in that same first step.

**Why this example?** It shows that the step number decides first and the desk number only breaks ties.

### Brute force

Search the whole floor once from every desk and keep the best for each cell. With tens of thousands of desks on 160000 cells, this is billions of steps.

### Optimal

Think of all desks as starting at step 0. Put them in one queue in number order. A cell taken from the queue gives its owner to each open neighbour that has none. The queue serves all cells of step 1 before step 2, and inside one step the smaller desk numbers come first. So the first claim on a cell is always the right one, and each cell enters the queue only once.

## Writing The Solution

Read the input, call `busiestDesk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:help-desks-share-the-floor-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: finishing the whole flood of one desk before the next desk starts.

**Many starting points and one nearest answer each: put all of them in the queue at the start.**
