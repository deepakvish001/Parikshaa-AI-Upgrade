## Problem

**Find the grey that parts a scan into ink and paper so that the two groups are large and far apart.**

```text
Input        Output
2            20 8711.111111 0.998726
2 3          -1 0.000000 0.000000
10 200 10
200 20 200
1 2
255 255
```

With the line 20 the groups have the means 13.333 and 200 and half of the pixels each, which gives 8711.111; the line 10 gives only 4672.222.

## Understand The Problem

- A pixel equal to `T` is ink.
- Lines between two greys that occur do the same work, so ties are common.
- The clearness is 1 only when each group has a single grey.

> **Note:** The variance of all pixels is the variance inside the groups plus $B$. So the largest $B$ also makes each group as even as possible.

## Coming Up With The Solution

### Example 1: four pixels

Greys 0, 0, 60, 90. Line 0: shares 0.5 and 0.5, means 0 and 75, so B = 1406.25. Line 60: shares 0.75 and 0.25, means 20 and 90, so B = 918.75. The best line is 0. The variance is 1518.75 and the clearness 0.925926.

**Why this example?** The middle grey 60 is nearer to 90, and the numbers show it at once.

### Brute force

Split all the pixels again for each of the 255 lines. For 200,000 pixels that is 51 million steps.

### Optimal

Only the number of pixels with each grey matters. After one pass over the scan everything runs over 256 counts. A running sum of the counts is the size of the ink group, and a running sum of count times grey is its sum. Subtract from the totals for the paper group, drop the lines with an empty group and take the first value that reaches the largest.

## Writing The Solution

Read the input, call `ink_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · W + 256) and the extra space is O(256).

Common mistake: Comparing equally good lines with plain `argmax`. Two splits that are equal on paper can differ in the last digit, and the larger line wins by accident.

**Summarise the pixels once, then let the line walk over the summary.**
