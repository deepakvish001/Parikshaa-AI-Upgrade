## Problem

**Keep the largest pixel of each window, then send each window's number back to the pixel it kept.**

```text
Input       Output
1           9.000 9.000 9.000
1 3 4 2 1   9.000 9.000 9.000
5 1 1 2     0.000 0.000 0.000 0.000
3 9 9 0     0.000 12.000 9.000 0.000
4 2 9 7     0.000 0.000 0.000 0.000
1 2 3
4 5 6
```

Four windows keep the same 9, so that pixel collects 1 + 2 + 4 + 5 = 12; the 9 beside it collects 3 + 6 = 9.

## Understand The Problem

- `out` holds one kept value for each window and channel.
- `dx` has the shape of the photo, also where no window reaches.
- On a tie only the first pixel in row order is paid.

> **Note:** The sum of `dx` equals the sum of `g`, because each window pays its number exactly once. It is a quick check.

## Coming Up With The Solution

### Example 1: a strip of four pixels

The strip is 3, 6, 2, 6 with a window of 2 moving by 1. The windows keep 6, 6, 6: the first two keep place 1, the third keeps place 3. With g = 5, 1, 4 the pixels get 0, 6, 0, 4.

**Why this example?** It has an overlap that adds up and two equal values that are not in the same window.

### Brute force

Visit every window and read its pixels one by one. With 40,000 pixels and a window of 32 by 32 that is about 29 million reads, slow in plain Python.

### Optimal

Turn the loops round. For one position inside the window, all windows can be compared in a single array step. Going through the positions in row order with a strict comparison keeps the first of equals. Store the place of each winner as one flat number, then sum `g` by place.

## Writing The Solution

Read the input, call `blame_brightest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C · Ho · Wo · k^2) and the extra space is O(C · H · W).

Common mistake: Writing `dx[places] = g`. When a place comes twice, only the last number stays.

**The winner takes the whole gradient, and winners of several windows add them up.**
