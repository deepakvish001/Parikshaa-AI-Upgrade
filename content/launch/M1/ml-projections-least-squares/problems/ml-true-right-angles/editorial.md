## Problem

**Count the pairs of rows whose dot product is almost 0 when it is measured against both lengths.**

```text
Input          Output
2              1
3 2 0.01       3
3 0
0.01 5
2 2
4 3 0.01
1000 2000 0
-4000 2000 1
0 0 0
0 0 0.005
```

In case 1 only rows 1 and 2 pass, with the slip 0.03 / (3 · 5) = 0.002. In case 2 row 1 stands at an exact right angle to rows 2 and 4, while the pair of rows 2 and 4 has the slip 0.005 / (4472 · 0.005), which is 0.0002.

## Understand The Problem

- The slip is the size of the cosine of the angle, so a louder recording does not change it.
- An angle of 180 degrees has the cosine -1. That is far from a right angle.
- Silence is left out before anything is divided.

> **Note:** Computers almost never give an exact 0 for measured numbers, so "is it 0?" is always the question "is it small against something?".

## Coming Up With The Solution

### Example 1: three rows, slip 0.1

Take (10, 0), (0.5, 10) and (3, 3). The first pair has the dot product 5 and lengths 10 and 10.01, slip 0.05: it passes. The first and third give 30 / (10 · 4.24) = 0.71, and the second and third 31.5 / (10.01 · 4.24) = 0.74. The answer is 1.

**Why this example?** The passing pair has a dot product of 5, far above 0.1, so the lengths decide.

### Brute force

Go over every pair and add up three sums. With 2,000 rows of 30 numbers that is 60 million steps in plain Python.

### Optimal

Remove the rows of zeros and divide every other row by its length. The product of this table with its transpose holds all cosines at once. Count the entries of size at most `tol` strictly above the diagonal, so each pair is seen once.

## Writing The Solution

Read the input, call `quiet_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · d) and the extra space is O(n^2).

Common mistake: Testing the bare dot product. Then the answer changes when a tune is only played louder.

**Small means small against the lengths.**
