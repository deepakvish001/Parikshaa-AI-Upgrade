## Problem

**Give every row of a table length 1 without turning it, and leave rows of zeros alone.**

```text
Input         Output
2             0.600000 0.800000
3 2           0.000000 0.000000
3.0 4.0       0.000000 -1.000000
0.0 0.0       0.333333 0.666667 0.666667
0.0 -2.0
1 3
1.0 2.0 2.0
```

The arrow 3, 4 has length 5, and dividing by 5 gives 0.6 and 0.8.

## Understand The Problem

- Each row is divided by its own length, not by one length for the whole table.
- Signs stay, because a length is never negative.
- Only a row of exact zeros stays zero; a tiny arrow is stretched to length 1.

> **Note:** After this step two prints with the same mix are the same row, however strong they were.

## Coming Up With The Solution

### Example 1: two prints with two inks

The rows are 6, 8 and 0, -5. The squares add up to 100 and 25, so the lengths are 10 and 5. Dividing gives 0.6, 0.8 and 0, -1.

**Why this example?** The two rows have different lengths, so one common number could not fix both.

### Brute force

Loop over the rows, add the squares, take the root and divide each number in turn. That is about `2 · n · d` small steps in plain Python.

### Optimal

Work out all lengths at once by adding the squares along each row. Keep them as a column of `n` rows, so NumPy matches each row with its own length. Put 1 where the length is 0, then divide the table.

## Writing The Solution

Read the input, call `cut_to_one`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Adding a small number to every length to stay safe from zero. A strong print hardly changes, but a very faint one ends up shorter than 1.

**Length one keeps the direction and forgets the strength.**
