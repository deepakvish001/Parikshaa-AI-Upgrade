## Problem

**Level the labels twice, once by dropping rows with large keys and once by copying rows with the given draws.**

```text
Input            Output
1                4 1 2 3 4
5                1 4
3 3 7 3 7
40 10 30 20 50
1 6000
```

The rarest label has 2 rows, so label 3 loses row 0, the one with the largest key. The most common label has 3 rows, so label 7 gets one copy, row 4.

## Understand The Problem

- Equal keys keep the smaller index first.
- All labels take their draws from one shared list.
- Only the label's own first rows can be copied.

> **Note:** Dropping throws away facts about common labels, copying shows rare rows again and again. Do either after the split: a copy that lands in the test rows makes the score look too good.

## Coming Up With The Solution

### Example 1: a table of five rows

The labels are 1 1 1 2 2 and the keys 7 3 5 9 4. Label 1 keeps rows 1 and 2, label 2 keeps 3 and 4. For copying, label 2 needs one row; the draw 4000 gives 4000 · 2 / 10000 = 0.8, so place 0, row 3.

**Why this example?** It shows that the kept rows come from the keys, while the copies come from the index order.

### Brute force

Walk through the table for every label and build Python lists. With 1,001 labels and 30,000 rows that is 30 million steps.

### Optimal

Sort the rows by label and key with `np.lexsort`. A place minus the start of its label is a rank, and ranks below the smallest size stay. For the copies sort by label only, with a stable sort. `np.repeat` writes each label as often as it needs copies, so all places come from one line of whole-number arithmetic.

## Writing The Solution

Read the input, call `level_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + w) and the extra space is O(n + w).

Common mistake: Using the list sorted by key for the copies as well. The place then points at a different row of the same label, and nothing looks broken.

**Once groups lie side by side, a start and a length replace every loop.**
