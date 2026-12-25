## Problem

**Count the lit boards of a stretch while stretches are reversed and moved.**

```text
Input       Output
5 8         3
3 1 4 1 5   1
3 1 5       2
1 1 5       3
3 1 5       4
3 2 5
2 1 1 4
3 1 5
1 2 4
3 1 5
```

After the full reversal the tallest board stands first, so the count falls from 3 to 1.

## Understand The Problem

- Lit means a new strict maximum, read from the start of the asked stretch.
- Boards before `l` do not matter.
- Reversal and moves change which board comes first.

> **Note:** The count of a joined piece is not the sum of the two counts.

## Coming Up With The Solution

### Example 1: joining two pieces

Take a left piece 2 5 and a right piece 3 4 8 6. The left shows 2 and 5. The right alone shows 3, 4 and 8, but after a board of 5 only 8 counts. The joined count is 3.

**Why this example?** Part of the right side's own count is hidden by the left maximum.

### Brute force

Scan the stretch for each question, about 3 · 10^8 steps with moves on top.

### Optimal

In an implicit treap each node keeps its maximum and the lit count from the left and from the right. Define lit(t, h) as the lit count of subtree t after a board of height h. If the maximum of t is at most h, it is 0. If the left child has a board above h, the answer is lit(left, h) plus the node's count minus the left child's count, because what follows the left child does not depend on h. Otherwise skip the left child, test the node and continue right. That is one path. A node is rebuilt as the left count, plus the node, plus lit(right, the higher of left maximum and node). The other direction mirrors it, and reversal swaps the two.

## Writing The Solution

Read the input, call `litBoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-lit-boards-in-moving-rack-run]]

The time complexity is O(n + q log^2 n) and the extra space is O(n).

Common mistake: recomputing a count by visiting both children, which makes a join linear.

**When an aggregate cannot be added, ask it as a question with a threshold, and reuse the part that the threshold does not reach.**
