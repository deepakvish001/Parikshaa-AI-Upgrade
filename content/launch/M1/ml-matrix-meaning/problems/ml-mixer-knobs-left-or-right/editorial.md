## Problem

**Multiply every row, or every column, of a table by its own knob without building the large table of knobs.**

```text
Input            Output
1                10.000000 20.000000 30.000000
2 3 L            2.000000 2.500000 3.000000
1.00 2.00 3.00
4.00 5.00 6.00
10.00 0.50
```

Side L gives knob 10 to row 1 and knob 0.5 to row 2, so row 1 is 10 20 30 and row 2 is 2 2.5 3.

## Understand The Problem

- Side L needs `m` knobs and side R needs `n` knobs.
- A knob at 1 changes nothing and a knob at 0 makes its row or column silent.
- If every knob is 1, the diagonal table is the identity and the answer is the old table.

> **Note:** Scaling each feature of a data table works the same way. The features are columns, so the scales stand on the right.

## Coming Up With The Solution

### Example 1: a small stage

The table is 1 2 in the first row and 3 4 in the second. The knobs are 5 and 10. On side L the rows become 5 10 and 30 40. On side R the columns are multiplied and the rows become 5 20 and 15 40.

**Why this example?** The table is square, so both sides are possible, and you see that they give different answers.

### Brute force

Visit each cell and pick the knob by its row or its column. The work is `m` times `n` steps in slow Python.

### Optimal

NumPy lines up shapes from the right end. A list of length `n` meets the columns, so `mix * knobs` is side R. For side L give the knobs the shape `(m, 1)`; each knob is then used along its whole row. No large table is made and nothing is multiplied by 0.

## Writing The Solution

Read the input, call `turn_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n) and the extra space is O(m n).

Common mistake: Deciding by the length of the list. In a square table both lengths are the same, so only `side` can tell. Building the large diagonal table with `np.diag` is right on paper, but it runs out of memory.

**Knobs on the left multiply rows, knobs on the right multiply columns, and the list of knobs is all you need.**
