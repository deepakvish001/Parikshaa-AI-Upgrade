## Problem

**From the counts of each face, find how many bits of news each face carries and how many a throw carries on average.**

```text
Input     Output
2         1.000000000 2.000000000 3.000000000 3.000000000
4         1.750000000
8 4 2 2   0.000000000 -1.000000000
2         0.000000000
5 0
```

The first face came in half of the throws, so it carries 1 bit; the last two came in one eighth each and carry 3 bits.

## Understand The Problem

- Counts become shares only after you divide by the total number of throws.
- The base of the logarithm is 2, so the unit is the bit.
- A face with count 0 prints `-1.0` and stays out of the average.

> **Note:** This average is called the entropy of the die. It is largest when all faces are equally likely: a fair die with 6 faces has 2.585 bits.

## Coming Up With The Solution

### Example 1: a coin that is not fair

Counts 1 and 7 give shares 1/8 and 7/8. The surprises are 3 bits and 0.193 bits. The average is 0.125 x 3 + 0.875 x 0.193 = 0.544 bits, well under the 1 bit of a fair coin.

**Why this example?** The rare side carries a lot of news, but it comes so seldom that the average stays low.

### Brute force

A plain loop over the faces needs one logarithm each, 50,000 in all, so it is fast enough. It is only longer to write and slower than an array step.

### Optimal

Sum the counts. Mark the faces that were seen with a true or false array. For those faces one over the share is the total divided by the count, so one logarithm step gives every surprise. Multiply by the shares and add up. Begin with an array full of `-1.0`, and the unseen faces are done without ever meeting a logarithm of 0.

## Writing The Solution

Read the input, call `face_surprise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Taking the plain mean of the surprises. A face seen once in a thousand throws would then weigh as much as one seen every second throw.

**Rare outcomes carry many bits, and entropy is what you get per throw on average.**
