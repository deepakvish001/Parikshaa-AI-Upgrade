## Problem

**Find how small each unit's sum of squares can be made by rescalings that do not change the net.**

```text
Input   Output
2       2.400000000e+01
2 2 1   2.400000000e+01 0.000000000e+00
1 1     1.200000000e+01
1 2     1.200000000e+01
0 0
2 0
4 7
1 1 2
2
2
2
0
2
```

Unit 0 has 9 in and 16 out: at the best scale both sides become 12, so its part is 24. Unit 1 hears nothing at all, so it needs to keep almost nothing.

## Understand The Problem

- A is the sum of squares coming into a unit, its bias included; B is the sum going out.
- Every unit is free on its own, so the parts are made small one by one.
- If A or B is 0, the other side can be scaled towards 0, so the answer is 0.

> **Note:** Weight decay feels this: training slides along these scales towards the lightest version of the same function, so for p = 1 it really punishes the product of the two lengths.

## Coming Up With The Solution

### Example 1: a squared unit

Take p = 2, A = 4, B = 4. The part is 4r + 4 / r^2 with r = s^2. Its slope 4 - 8 / r^3 is zero at r = 1.26, and the part is 5.04 + 2.52 = 7.56, below the 8 at the start.

**Why this example?** Both sides began equal and still it was not the lowest point: the side coming in should be twice the other.

### Brute force

Search the scale of each unit numerically. It works, but costs hundreds of steps for every unit and needs a range that holds the answer.

### Optimal

The unit grows by s^p, so its part is rA + B / r^p with r = s^2. The slope is zero when rA = pB / r^p, so r^(p+1) = pB / A. The way in is then p times the way out, and the part is (1 + 1/p) rA, which gives (1 + 1/p) (pB)^(1/(p+1)) A^(p/(p+1)). The function falls before that point and rises after it, so this is the minimum. Taking the two powers apart keeps 1e60 squared and cubed inside the range of a float.

## Writing The Solution

Read the input, call `lightest_units`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h (d + k)) and the extra space is O(h).

Common mistake: Remembering "balance both sides" from the plain ReLU and using it for every power.

**Find what the function cannot feel, then minimise over exactly that freedom.**
