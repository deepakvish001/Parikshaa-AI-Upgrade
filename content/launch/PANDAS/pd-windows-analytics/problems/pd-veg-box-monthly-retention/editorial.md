## Problem

**For every joining month, find what share of its customers ordered again 1 to k months later.**

```text
Input            Output
1                2024-12 2 0.5000 NaN
5 2              2025-01 1 NaN NaN
anu 2024-12-05
bim 2024-12-20
anu 2025-01-02
anu 2025-01-30
chi 2025-01-15
```

The December group has 2 customers and 1 of them ordered in January, so the share is 0.5. February has not been reached yet.

## Understand The Problem

- A customer counts once per month, however many orders they placed.
- A month with no order gives 0, a month not reached gives NaN.

> **Note:** the latest month is the latest of the whole data, not of one group.

## Coming Up With The Solution

### Example 1: across the new year

Take orders: hari 2023-12, hari 2024-02, ira 2023-12. Both joined in 2023-12, size 2. Month numbers make January offset 1 and February offset 2. Nobody ordered in January: 0. One of two ordered in February: 0.5. With k = 3, March is later than the latest order: NaN.

**Why this example?** it shows a year change, a zero and a NaN in one row.

### Brute force

Store a set of months for every customer and, for every group and offset, ask each member. It is fine here; filtering the whole frame for every cell would not be.

### Optimal

Make a month number `year * 12 + month - 1`. Drop repeated (customer, month) pairs. `transform("min")` gives every row the joining month, and the difference is the offset. Count rows per (joining month, offset), unstack, reindex the columns so missing offsets become 0, divide by column 0, then mask the cells after the latest month.

## Writing The Solution

Read the input, call `retention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n + groups * k).

Common mistake: filling the whole table with 0, so a young group looks as if everybody left.

**Zero means nobody came back; NaN means we cannot know yet.**
