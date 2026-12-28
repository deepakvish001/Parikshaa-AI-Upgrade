## Problem

**Give a slope at every one of the readings, taken from both neighbours inside the row and from a curve through three readings at the ends.**

```text
Input                 Output
2                     0.000000 1.000000 2.000000 3.000000
4 2.00                14.000000 2.000000 -10.000000
0.00 1.00 4.00 9.00
3 0.50
1.00 5.00 3.00
```

The heights 0, 1, 4, 9 with gap 2 give inner slopes (4 - 0) / 4 = 1 and (9 - 1) / 4 = 2. The curve through the first three readings is flat at the start, and at the end the slope is 3.

## Understand The Problem

- There are as many slopes as readings.
- From the reading before to the reading after is `2h`.
- With three readings, both ends use the same three.

> **Note:** The line to one neighbour gives the slope in the middle of a stretch. That is why it misses at the end reading, by about half the change to the next stretch.

## Coming Up With The Solution

### Example 1: three heights

Heights 2, 3, 6 with gap 1. The stretch slopes are 1 and 3. Inside, the slope is (6 - 2) / 2 = 2. At the start go back half the change: 1 - 1 = 0. At the end go on by half the change: 3 + 1 = 4.

**Why this example?** The heights are 2 plus x squared, whose slopes at 0, 1 and 2 are 0, 2 and 4, so you can check all three.

### Brute force

For every reading find the curve $A x^2 + B x + C$ through its three readings and use its slope $2 A x + B$. It takes a few steps a reading. Inside the row it gives the same as the line between the neighbours.

### Optimal

Inside, subtract the row shifted by two from itself and divide by `2h`. At the start, `s1 - (s2 - s1) / 2` with `s1 = (y1 - y0) / h` and `s2 = (y2 - y1) / h` becomes `(-3 y0 + 4 y1 - y2) / (2h)`. The last reading is the mirror image, with all signs turned.

## Writing The Solution

Read the input, call `reading_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing the inner difference by `h`. The two neighbours are two gaps apart, so every slope comes out double.

**Use both sides when you have them, and three readings when you do not.**
