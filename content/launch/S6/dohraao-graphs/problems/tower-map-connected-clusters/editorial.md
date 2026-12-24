## Problem

**Count the tower clusters and find the size of the biggest one.**

```text
Input   Output
3 4     3 3
##.#
.#.#
#...
```

The top left holds three wired towers, the right column two, and one tower stands alone. So there are 3 clusters and the biggest has 3.

## Understand The Problem

- Each `#` cell is a node.
- Two nodes have an edge only when the cells share a side.
- With no `#` the answer is `0 0`.

> **Note:** The graph is not written in the input. The map itself is the graph, and each cell has at most four neighbours.

## Coming Up With The Solution

### Example 1: an L shape and a lonely tower

Take rows `#..`, `##.` and `..#`. The first search starts at the top left, then reaches the cell below and the one to its right: 3 towers. The bottom right tower only touches at a corner, so a second search finds it alone. The answer is 2 clusters, biggest 3.

**Why this example?** The corner touch is exactly where a loose reading of the rule goes wrong.

### Brute force

Give each tower its own label and spread the smaller label again and again. A long winding cluster needs a huge number of rounds on a 500 by 500 map.

### Optimal

Visit cells one by one. When you find a tower nobody has seen, add one cluster and search from it with a stack. Mark a cell the moment you push it, so it goes in once. The number of cells popped is the size of that cluster. Every cell is handled once.

## Writing The Solution

Read the input, call `towerClusters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tower-map-connected-clusters-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: using recursion without care. A cluster of 250000 cells makes the call stack overflow.

**A grid is a graph you never need to build.**
