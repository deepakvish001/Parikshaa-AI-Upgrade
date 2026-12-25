## Problem

**Find the fewest swaps inside rows that put every row in increasing order.**

```text
Input           Output
7               3
5 9 4 6 2 8 7
2 3
4 5
6 7
0 0
0 0
0 0
0 0
```

The top row has one student. Row 2 is 9 4 and needs one swap. Row 3 is 6 2 8 7 and needs two. The answer is 3.

## Understand The Problem

- `left[i]` and `right[i]` tell who stands below student `i`; 0 means nobody.
- A swap may join any two students of one row, not only neighbours.
- Rows are independent, so their answers add up.

> **Note:** The left-to-right order of a row comes from the tree, not from the student numbers.

## Coming Up With The Solution

### Example 1: one row that is a single cycle

Take the row 30 10 20. Sorted it is 10 20 30. Position 0 takes its value from position 1, position 1 from 2, and 2 from 0. This is one cycle of length 3, so it needs 2 swaps.

**Why this example?** Half of the misplaced students gives only 1 here, which is wrong.

### Brute force

Try all arrangements of a row, one more swap each round, until the sorted row appears. A row of 16000 students has far too many arrangements.

### Optimal

Walk the tree level by level with a queue. For each row, sort the positions by their values. This says where each place takes its value from, and these links form cycles. One swap splits a cycle and raises the number of cycles by at most one. The sorted row has as many cycles as students. So a cycle of length m needs m - 1 swaps, and this many are enough.

## Writing The Solution

Read the input, call `fewestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-rows-fewest-swa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting misplaced students and halving, which fails on cycles of length 3 or more.

**Fewest swaps to sort is the length minus the number of cycles.**
