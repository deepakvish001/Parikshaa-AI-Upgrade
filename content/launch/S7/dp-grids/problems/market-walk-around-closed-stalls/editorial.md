## Problem

**Count the right-and-down walks from the top-left to the bottom-right block that avoid closed blocks.**

```text
Input   Output
3 3     2
...
.#.
...
```

The middle block cannot be used. So only the walk along the top and right edges and the walk along the left and bottom edges remain.

## Understand The Problem

- Each string is one row of the market.
- A walk never goes left or up.
- A closed block kills every walk through it.

> **Note:** The count grows very fast, so keep every number as a remainder.

## Coming Up With The Solution

### Example 1: two rows with one closed block

Take rows `...` and `.#.`. The first row gets 1, 1, 1 ways. In the second row the first block gets 1. The second is closed, so 0. The third gets 1 from above plus 0 from the left, so 1.

**Why this example?** It shows that a closed block passes nothing to its right.

### Brute force

Try right and down from every block and count the walks that reach the end. With 500 rows and columns the number of walks has hundreds of digits, so this can never finish.

### Optimal

The last step into a block comes from above or from the left. So its ways are the sum of those two. A closed block has 0. Go row by row, left to right, with one array of length `m`: `ways[c]` still holds the value from above when you reach it.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:market-walk-around-closed-stal-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: setting the whole first column to 1. Below a closed block in that column there is no walk.

**Count paths by adding the counts of the cells that lead into this one.**
