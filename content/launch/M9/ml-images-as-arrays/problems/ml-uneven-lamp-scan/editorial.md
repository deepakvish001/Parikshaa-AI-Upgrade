## Problem

**Mark as ink every pixel that is clearly darker than the mean of the window around it, on a photo with uneven light.**

```text
Input                Output
2                    580.000000 .##.#
1 5 1 5              30.000000 ..
100 40 100 200 140   70.000000 ..
2 2 0 0
10 20
30 40
```

The windows at the two ends hold two pixels only, so their means are 70 and 170, and three pixels lie more than 5 below their own mean.

## Understand The Problem

- The window is a square cut off at the border, and only real pixels count.
- `c` keeps small noise on the paper from turning into ink.
- `r = 0` gives no ink, since a pixel is never below itself.

> **Note:** A window smaller than a pen stroke sees only ink inside the stroke and finds nothing there. A window as large as the page is one line for the whole photo again.

## Coming Up With The Solution

### Example 1: four entries for one window

For the photo 1 2 3 over 4 5 6 the block sums are 1 3 6 over 5 12 21. Take the window with columns 1 and 2 of both rows. The large block is 21, the block to the left is 5 and nothing lies above, so the sum is 16 and the mean 4.

**Why this example?** 2 + 3 + 5 + 6 is also 16, but the four entries cost the same for any window.

### Brute force

Add up each window again. With `r = 180` a window holds over a hundred thousand pixels, and there are almost two hundred thousand windows: more than 10 billion steps.

### Optimal

Add up the photo down the rows and then along the columns once. Each entry is then the sum of the block above and to the left. The limits of the windows are one array for rows and one for columns, so four picks from the table give all sums together. The lengths between the limits, multiplied, give the numbers of pixels.

## Writing The Solution

Read the input, call `ledger_ink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · W) and the extra space is O(H · W).

Common mistake: Dividing by $(2r + 1)^2$ everywhere. The means at the border become too small and the ink there disappears.

**Add once, subtract four times, and the size of the window no longer matters.**
