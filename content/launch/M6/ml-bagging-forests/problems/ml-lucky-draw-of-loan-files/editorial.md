## Problem

**Count how often every tree drew every file, and compare the share of files it got with the share one should expect.**

```text
Input       Output
1           1 0 3 1 0.750000
2 5 4       2 3 0 0 0.500000
2 0 2 3 2   0 1 1 1
1 1 0 1 0   0.762695
```

The first pile is 2, 0, 2, 3, 2, so the counts are 1, 0, 3, 1 and three of four files are in it: 0.75, close to the expected 0.762695.

## Understand The Problem

- Each row of `counts` adds up to the number of draws `m`.
- The share counts a file once, however often it came.
- `missed` looks down a column: one file, all the trees.

> **Note:** When `m` equals `n` and both are large, the chance is close to 1 - 1/e, about 0.632. So every tree leaves out more than a third of the files, and those can test it for free.

## Coming Up With The Solution

### Example 1: four farms, three draws

Draws 3, 1, 3 from 4 farms. Counts are 0, 1, 0, 2. Two different farms of four give a share of 0.5. The chance is 1 - 0.75 · 0.75 · 0.75 = 0.578125.

**Why this example?** The number of draws is not the number of farms, so it shows which of the two is the power and which one divides.

### Brute force

Walk over every draw and raise one counter, then look at every counter. It is right, but each of the 100,000 draws costs a Python step.

### Optimal

File 5 of tree 0 and file 5 of tree 1 need different counters. Add `k · n` to all numbers of tree `k`; now every pair of tree and file has its own number. One counting call over the flat list fills everything, and a reshape brings back the rows. Ask for the full length, or the last files get lost when nobody drew them.

## Writing The Solution

Read the input, call `draw_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T (m + n)) and the extra space is O(T (m + n)).

Common mistake: Adding 1 at a list of places. NumPy reads the old values once, so a file drawn three times is still counted once.

**Give every pair its own number, and one count does the work of all the trees.**
