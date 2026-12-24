## Problem

**Cross the map from the top left to the bottom right with as few planks as possible.**

```text
Input     Output
1 7 2     -1
..~.~~.
```

The first map is one row. A plank crosses one water cell, but the last gap has two water cells, so the next dry cell is 3 away and the answer is -1.

## Understand The Problem

- Every dry cell is a node.
- A side step to dry ground costs 0.
- A jump of 2 to `L` cells in one direction costs 1.

> **Note:** A plank of length 1 is never needed, because walking does the same for free.

## Coming Up With The Solution

### Example 1: one narrow river

Take `L = 2` and rows `.~.`, `.~.` and `.~.`, with the school at the bottom right. Walk down the left column, then lay one plank across the middle column in any row, and walk on. The answer is 1.

**Why this example?** It shows that walking first and jumping later cost the same, so only the plank count matters.

### Brute force

Update every dry cell from its moves until nothing changes. A winding path needs thousands of rounds over 90000 cells.

### Optimal

Costs are only 0 and 1, so no heap is needed. Keep the list of cells that need `p` planks. A free step appends to this same list, a plank appends to the list for `p + 1`. A cell may sit in the later list and then be reached on foot, so allow its value to drop, and skip it when it comes up again.

## Writing The Solution

Read the input, call `fewestPlanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flood-planks-reach-the-school-run]]

The time complexity is O(r · c · L) and the extra space is O(r · c).

Common mistake: fixing a cell's value the first time it is seen, even when a plank found it.

**With costs 0 and 1, two lists replace a priority queue.**
