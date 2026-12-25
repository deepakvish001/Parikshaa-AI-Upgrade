## Problem

**Build a class that returns the largest index of a label with a given start and a given ending.**

```text
Input     Output
3 4       0
lantern   1
ladder    2
drum      -1
la rn
la er
d m
lo m
```

`la` with `rn` fits only `lantern` at index 0, `la` with `er` only `ladder` at 1, `d` with `m` only `drum` at 2, and `lo` fits nothing.

## Understand The Problem

- Both conditions must hold for the same label.
- The two parts may overlap inside the label.
- Equal labels are different boxes, and the larger index wins.

> **Note:** There are many queries, so the work must be done when the labels are stored, not when they are asked.

## Coming Up With The Solution

### Example 1: the start and ending of different labels

Take labels `tabla` and `banjo`, and ask start `ta`, ending `jo`. `tabla` starts right but ends with `la`. `banjo` ends right but starts with `ba`. So the answer is -1.

**Why this example?** Two separate answers for the start and the ending would mix two labels and print a box.

### Brute force

For every query, check all labels from the end. With 5000 labels and 20000 queries that is about a hundred million checks when nothing fits.

### Optimal

Turn two conditions into one beginning. For a label like `drum`, insert `drum{drum`, `rum{drum`, `um{drum`, `m{drum` and `{drum`, where `{` is a mark outside the letters. Put the index on every node passed. Labels come in order, so the newest write is the largest. A query walks `ending{start` and reads the node, or finds no path and prints -1.

## Writing The Solution

Make one `PropShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-prop-shelf-start-and-e-run]]

The time complexity is O(n · L^2 + q · L) and the extra space is O(n · L^2 · 27).

Common mistake: leaving out the mark, so a walk can slide from the ending into the label, or keeping the first index on a node.

**Store every ending in front of the word, and a two sided question becomes a prefix question.**
