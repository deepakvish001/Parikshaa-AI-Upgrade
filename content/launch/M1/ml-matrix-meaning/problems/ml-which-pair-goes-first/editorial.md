## Problem

**Count the multiplications of both brackets, choose the cheaper one and make the product that way.**

```text
Input     Output
1         12 5 BC
2 1 3 1   14
2         35
5
1 0 4
3
7
1
```

With sizes 2, 1, 3, 1 the counts are 12 and 5, so B and C go first. BC is the single cell 7.

## Understand The Problem

- The two counts depend only on `p, q, r, s`, never on the numbers in the cells.
- Each way has two products, and both must be paid for.
- Equal counts give `AB`.

> **Note:** The brackets may move, but the tables may not change places: `A B` and `B A` are different tables, and often one of them does not exist.

## Coming Up With The Solution

### Example 1: a list at the end

Sizes 10, 10, 10, 1. The first way takes 10·10·10 = 1000 and then 10·10·1 = 100, so 1100. The second way takes 100 and then 100, so 200.

**Why this example?** The last table is a single column. Joining it early keeps everything small, and this is why a network multiplies its input first.

### Brute force

Do both ways with three loops and count along the way. With sizes of 30000 one of the ways needs more than a billion steps, and its middle table does not fit in memory.

### Optimal

`A B` has shape `(p, r)`, so the first way takes `p·q·r + p·r·s`. `B C` has shape `(q, s)`, so the second way takes `q·r·s + p·q·s`. Compare, then do only the chosen products. In Python these counts are plain whole numbers and never overflow.

## Writing The Solution

Read the input, call `cheaper_product`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(min(p r (q + s), q s (r + p))) and the extra space is O(p s) and the smaller first product.

Common mistake: Writing `A @ B @ C` and trusting NumPy. It always works from left to right, so with a tall first table it asks for 900000000 cells. Counting only the first product is the other common slip.

**Same answer, different work: let the sizes choose the brackets before you multiply.**
