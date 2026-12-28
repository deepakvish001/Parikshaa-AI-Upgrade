## Problem

**Cap a list of gradient arrays number by number and by total length, and measure how far the first way turns it.**

```text
Input             Output
1                 0.84381962
2 2.0000 6.5000   2.00000000 0.00000000
2 0               2.00000000 -2.00000000
3.0000 0.0000     1.50000000 0.00000000
1 2               2.00000000 -6.00000000
4.0000 -12.0000
```

The squares are 9, 0, 16 and 144, in all 169, so the norm is 13. With limit 6.5 the factor is 0.5 for both arrays.

## Understand The Problem

- There is one norm for the whole list, not one per array.
- A gradient already short enough is left alone.
- The caller's arrays must stay as they were.

> **Note:** The second cosine would always be 1, because one positive factor for all numbers only changes the length. That is why training of long networks mostly caps the norm.

## Coming Up With The Solution

### Example 1: two layers with one number each

The numbers are 1 and 7, wall 2, limit 5. The wall gives 1 and 2. The norm is 7.071, the factor 0.707, and the length cap gives 0.707 and 4.950. The old ratio 7 is kept by the second and becomes 2 in the first.

**Why this example?** With two numbers you can draw both arrows and see one of them turn.

### Brute force

Copy all numbers into one Python list and treat them one at a time. It is right, but slow for millions of weights.

### Optimal

Clamp each array into a new one. For the norm, add the sum of squares of each array and take one root at the end. If the norm is over `limit`, the factor is their ratio, else 1. Two more sums give the cosine. Answer the all-zero case before dividing.

## Writing The Solution

Read the input, call `cap_both_ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N) and the extra space is O(N).

Common mistake: Capping every array by its own norm. A loud layer then shrinks and a quiet one does not, so the step points elsewhere.

**One vector, one length, one factor.**
