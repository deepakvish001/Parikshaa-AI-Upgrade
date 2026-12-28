## Problem

**Find the start and the factor that turned a raw log into a plotted curve, then compute points of the curve that were not read off.**

```text
Input                               Output
1                                   1.109356 0.000227 0.249130
6 2 4                               1 0.734
8.500 6.100 nan 7.200 3.900 4.400   8.500000 7.115917 7.152913 5.415337
2 5
7.116 5.934
1 3 4 6
```

Only start 1 with factor 0.734 passes within 0.0005 of both 7.116 and 5.934. The best the other starts can do is a gap of 1.109356 and 0.249130.

## Understand The Problem

- The gap is the largest miss over all points that were read off, not an average.
- The true gap is almost never 0, because the points were rounded.
- The asked rows may lie anywhere, also on a `nan` row, where the curve repeats itself.

> **Note:** The three starts differ by terms with $w^{c}$. After a few times $1 / (1 - w)$ losses these are gone, and all three curves are the same.

## Coming Up With The Solution

### Example 1: two losses by hand

Take losses 8 and 4 and factor 0.5. From zero, $s$ is 4 and then 4. The corrected curve is 4 / 0.5 = 8 and then 4 / 0.75 = 5.333333. The first-value curve is 4 + 0.5 · 8 = 8 and then 4 + 0.25 · 8 = 6.

**Why this example?** At row 1 the corrected and the first-value curve are both 8, so a point there cannot tell them apart. Row 2 can.

### Brute force

Draw each of the 2700 curves with a loop over the rows. For 60,000 rows that is 162 million slow steps.

### Optimal

Keep an array with one average for each factor, all starting at zero, and update it once per row. Store it at the rows that were read off. With $c$ losses so far, start 1 is $s / (1 - w^{c})$ and start 2 is $s + w^{c} \cdot y_1$. Take the largest miss over the points, then the smallest over the factors. Draw the winning curve again up to the last asked row.

## Writing The Solution

Read the input, call `read_plot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(900 n) and the extra space is O(900 r + n).

Common mistake: Counting `nan` rows in $c$. The corrected curve is then too low after every failed row, no rule fits any more, and the smallest gap still names one.

**A smallest gap always exists; only a gap within the rounding is an answer.**
