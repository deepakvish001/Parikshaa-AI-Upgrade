## Problem

**Redraw the class many times from itself and report the smallest, middle and largest average.**

```text
Input      Output
2          66.666667 73.333333 76.666667
3 3 5      10.000000 17.500000 20.000000
40 70 90
2 4 1
10 20
```

The three redrawn classes of case 1 average 73.33, 76.67 and 66.67. In order, 73.33 is in the middle.

## Understand The Problem

- A pick is the index of a child, and the mark is found in `marks` at that index.
- One row is one redrawn class, so there are `times` averages.
- Every pick is made from the whole class. That is why children come twice.

> **Note:** This way of redrawing data from itself is called the bootstrap. If the smallest and largest averages are close together, the class average is a steady number. If they are far apart, a few children decide it.

## Coming Up With The Solution

### Example 1: a class of two

The marks are 30 and 50. The rows of picks are 0 0, then 1 0, then 1 1. They give the marks 30 30, 50 30 and 50 50, with averages 30, 40 and 50. The answer is 30, 40, 50.

**Why this example?** It shows a child coming twice and the other one missing, which is what moves the average.

### Brute force

Loop over the classes and over the children in each, adding one mark at a time. It is right, but a million picks make a million slow Python steps.

### Optimal

Indexing `marks` with the whole table gives a table of marks with the same shape. The average along the columns leaves one number for each row. The smallest, the median and the largest of those are the answer.

## Writing The Solution

Read the input, call `redrawn_averages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(times · n) and the extra space is O(times · n).

Common mistake: Taking the average along the rows direction. That mixes children from different classes and leaves `n` numbers. When `times` equals `n`, even the shape looks right.

**One row is one class, so average inside the row.**
