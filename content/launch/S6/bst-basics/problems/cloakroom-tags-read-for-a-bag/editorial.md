## Problem

**Say whether tag x is in the tree and count the tags read on the way.**

```text
Input    Output
6        1 4
50 2 3
30 4 5
80 0 0
20 0 0
40 6 0
35 0 0
35
```

The walk goes 50, 30, 40, 35. The fourth tag is the wanted one, so the answer is `1 4`.

## Understand The Problem

- Smaller numbers sit on the left, larger ones on the right.
- Every node you stand on counts as one tag read.
- When the walk reaches node 0, the number is not in the tree.

> **Note:** One comparison throws away a whole side, so most shelves are never touched.

## Coming Up With The Solution

### Example 1: a missing bag

Take the top tag 8 with 3 on the left and 12 on the right, and ask for 10. Read 8: 10 is larger, go right. Read 12: 10 is smaller, go left. There is no shelf there. The answer is `0 2`.

**Why this example?** It shows that a failed search still costs the tags on its path.

### Brute force

You could find the level of every node first and then look at every tag. That reads all 30000 shelves for one question.

### Optimal

Keep one variable for the current node. While it is not 0, add 1 to the count and compare. On a match, return. Otherwise move to the left child when x is smaller and to the right child when it is larger. The work is the height of the tree.

## Writing The Solution

Read the input, call `findToken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cloakroom-tags-read-for-a-bag-run]]

The time complexity is O(h), h is the height of the tree and the extra space is O(1).

Common mistake: counting the moves instead of the nodes, which gives one less than the right count.

**In a search tree, each comparison picks one side.**
