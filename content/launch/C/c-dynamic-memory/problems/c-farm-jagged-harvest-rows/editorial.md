## Problem

**Which functions keep rows of different lengths, each owning at most one block?**

```text
Input    Output
3 6      2 50 2
1 1 40   25
1 3 25   0 0 1
1 1 10   held 0
4 1
2 3
4 3
```

Rows 1 and 3 get one block each. Row 1 holds 40 and 10, so length 2 and sum 50. Popping 25 empties row 3, which gives its block back.

## Understand The Problem

- A row that never got a weight holds nothing.
- `sum` must follow every push, pop and clear.
- The last line is 0 only if the rows and the table were all freed.

> **Note:** freeing the table first would lose the row pointers, so rows go first.

## Coming Up With The Solution

### Example 1: one row drained

Two fields. Push 6 and 4 to field 2: one block, sum 10. Pop: 4 comes out, sum 6. Pop again: 6 comes out, the row is empty, so free its block. The rows now hold 0 blocks.

**Why this example?** it shows the step where a row must give up its memory.

### Brute force

A block of exactly the row's length, rebuilt on every push, copies the whole row each time; one row with 100000 weights needs billions of copies.

### Optimal

`xcalloc` the table so every row starts as an empty one. A push doubles the row when full. A pop that reaches length 0 does the same as clear: free, set `NULL`, set sizes to 0. To free the farm, clear every row and then free the table.

## Writing The Solution

Read the input, call `farm_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + m) and the extra space is O(total weights).

Common mistake: setting the length to 0 without freeing, or forgetting to reset the sum on clear.

**In a jagged array every row has its own life: it is made, grows and is freed on its own.**
