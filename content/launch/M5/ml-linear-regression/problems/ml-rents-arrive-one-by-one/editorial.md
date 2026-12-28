## Problem

**Keep a least squares line right while flats enter and leave, and answer questions in between.**

```text
Input     Output
1         wait
9 1       wait
? 3       120.000000000
+ 2 100   150.000000000
? 3       175.000000000
+ 4 140
? 3
+ 6 210
? 4
- 2 100
? 5
```

Two flats fix the line, so size 3 gives 120. The third flat moves it to 150 at size 4. When the first one leaves, the line runs through the last two and gives 175 at size 5.

## Understand The Problem

- Each answer belongs to the flats in the book at that moment.
- A question changes nothing in the book.
- Fewer than `d + 1` flats cannot fix `d + 1` weights, so the answer is `None`.

> **Note:** All numbers are whole and the sums stay below 2 to the power 53, so floats hold them exactly. Adding and later removing a flat leaves no trace.

## Coming Up With The Solution

### Example 1: the sums of one feature

Flats (2, 100) and (4, 140) give count 2, sum of x 6, sum of x squares 20, sum of rents 240 and sum of x times rent 760. Taking (2, 100) out leaves 1, 4, 16, 140 and 560: just the sums of the flat (4, 140).

**Why this example?** Five numbers stand for the book, however many flats it holds.

### Brute force

Keep the list and fit again at every question. With 10,000 flats and 10,000 questions this reads 100 million rows, too slow in Python.

### Optimal

Put a 1 in front of the features to get `a`. Adding a flat adds the table of `a` times `a` to `S` and `a` times the rent to `v`. Removing subtracts the same. A question looks at the count in the corner of `S`, solves the small system and applies the weights.

## Writing The Solution

Make one `RentBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * d^3) and the extra space is O(d^2).

Common mistake: Starting `S` with a small number on the diagonal to avoid trouble with an empty book. It bends every line a little, for ever, and the answers are slightly wrong.

**Remember the sums, not the rows.**
