## Problem

**Turn each photo's day into a code of sines and cosines, and use it to scale and shift the channels of its feature map.**

```text
Input           Output
1               0.000000 1.000000 0.000000
1 1 1 2 3 100   8.000000 -1.000000
0
5 5
0.5 2
9 9
4 -2
```

Day 0 gives the code 0, 1, 0. The scale is 0.5 and the shift 2, so 4 becomes 8 and -2 becomes -1.

## Understand The Problem

- `half` sines come first, then `half` cosines, then a 0 only when `d` is odd.
- Each photo has its own code, and each channel its own scale and shift.
- A scale of 0 and a shift of 0 leave the map unchanged.

> **Note:** Fast hands tell near days apart, slow hands tell early days from late ones. Together they give each day its own mark.

## Coming Up With The Solution

### Example 1: size 4 with P equal to 100

Here `half` is 2 and the frequencies are 1 and 0.1. Day 10 gives the angles 10 and 1. The code is -0.544, 0.841, -0.839, 0.540.

**Why this example?** Two frequencies already show that one hand has turned past a full circle while the other has not.

### Brute force

Loops over photos, channels and pixels give the right numbers, but each pixel costs a Python step.

### Optimal

Days as a column times the frequencies as a row make the table of angles. Join sines, cosines and the zero column. One matrix product gives `2 * C` numbers a photo; split them, add two axes of length 1 and apply them to the maps.

## Writing The Solution

Read the input, call `read_the_clock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N (d C + C H W)) and the extra space is O(N (d + C H W)).

Common mistake: Dividing the power by `d` and not by `half`. The code still looks fine, but a trained network reads the wrong day.

**Many hands of different speed make one number easy to read.**
