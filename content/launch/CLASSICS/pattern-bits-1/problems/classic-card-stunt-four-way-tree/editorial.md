## Problem

**Turn the grid of cards into its four-way tree and print it one level per line.**

```text
Input   Output
4       *
1100    100*
1100    1001
0010
0001
```

The whole stand is mixed. Three quarters have one colour each. The last quarter is mixed and opens into four seats.

## Understand The Problem

- A node is a square block, and its children are its four quarters.
- A block of one colour is never cut.
- Children are listed top-left, top-right, bottom-left, bottom-right.

> **Note:** The order inside a level follows the parents, so a plain queue gives it for free.

## Coming Up With The Solution

### Example 1: a stand where one quarter is mixed

Take rows `00`, `10`, a 2 by 2 stand. It is mixed, so the first line is `*`. The four seats are 0 (top-left), 0 (top-right), 1 (bottom-left), 0 (bottom-right), so the second line is `0010`.

**Why this example?** The single 1 shows where bottom-left goes in the order.

### Brute force

Keep a queue of blocks and read all cells of each block to check it. Every level reads at most the whole grid, so it costs O(n^2 log n). That is fine here, but it looks at the same cells again and again.

### Optimal

A block is one colour exactly when its four quarters are all leaves of that colour. So first compute the answer for blocks of side 2 from the cells, then side 4 from those, and so on. This touches about four thirds of `n^2` entries. Then start at the root; for every node write its value, and for every `*` add its four quarters to the next level.

## Writing The Solution

Read the input, call `fourWay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-card-stunt-four-way-tr-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: deciding from the corner cards only, or listing the children column by column.

**Answer small squares first, and a big square needs only four looks.**
