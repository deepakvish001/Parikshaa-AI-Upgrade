## Problem

**Find the cosine and the angle in degrees between two lists of numbers.**

```text
Input        Output
2            0.960000 16.260205
2            -1.000000 180.000000
3.00 4.00
4.00 3.00
2
1.50 0.00
-2.00 0.00
```

In case 1 the dot product is 12 + 12 = 24 and both lengths are 5. So the cosine is 24/25 = 0.96, which belongs to about 16.26 degrees.

## Understand The Problem

- The order of the numbers matters: place `i` of one list meets place `i` of the other.
- Making a list louder changes the dot product and the length by the same factor, so the cosine stays.
- A list of zeros has no direction and gets the fixed answer.

> **Note:** In machine learning this number compares texts, songs and faces, because it does not care how long the vectors are.

## Coming Up With The Solution

### Example 1: two short tunes

Take (1, 1) and (0, 2). The dot product is 2. The lengths are the root of 2 and 2. The cosine is 2 / 2.828 = 0.707, so the angle is 45 degrees.

**Why this example?** The two lists have different lengths, and the cosine still gives a clean angle.

### Brute force

Compare every pair of places and add up the squared areas they span. This gives the angle without a cosine, but 20,000 numbers have 200 million pairs.

### Optimal

Work out three dot products. Return the fixed answer when the product of the lengths is 0. Otherwise divide, hold the result between -1 and 1, and change the angle from radians to degrees.

## Writing The Solution

Read the input, call `tune_angle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Leaving the cosine as it is. A list against itself can give a little more than 1, and the angle becomes nan.

**Divide by both lengths, clip, then ask for the angle.**
