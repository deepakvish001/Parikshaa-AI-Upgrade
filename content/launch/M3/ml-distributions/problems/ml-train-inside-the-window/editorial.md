## Problem

**Describe a train that comes at any moment of a window: its mean, its variance, the density at some minutes and the chance that it has come by then.**

```text
Input       Output
1           3.000000 8.333333
4 -2 8      0.000000 0.000000
-5 0 7 10   0.100000 0.200000
            0.100000 0.900000
            0.000000 1.000000
```

The window from -2 to 8 has its middle at 3 and is 10 wide. By minute 7 nine of the ten minutes have passed, so the chance is 0.9.

## Understand The Problem

- The density is a height, not a chance. In sample 2 it is 2.
- The chance up to `x` never goes below 0 or above 1.
- Both ends of the window count as inside.

> **Note:** $F$ is called the cumulative distribution function, or cdf. It exists for every distribution, not only for this flat one.

## Coming Up With The Solution

### Example 1: the morning local

The train comes between minute 10 and minute 30. The width is 20, so the density is 0.05. By minute 15 the area is 5 x 0.05 = 0.25. By minute 40 it is 1. The mean is 20 and the variance is 400 / 12 = 33.333.

**Why this example?** It has one minute inside the window and one after it, and only the first may use the fraction as it is.

### Brute force

Go through the minutes one by one and use three branches: before, inside and after. It is quick enough, but it is long to write.

### Optimal

Compare the whole array with `a` and `b` to get a mask, and choose the height or 0 with it. For the chance, compute the fraction for all minutes and clip it: the clip takes the place of the two outer branches.

## Writing The Solution

Read the input, call `window_facts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Forgetting the clip. A minute long after the window then gets a chance such as 1.2, which no chance can be.

**Density is height, chance is area, and area stays between 0 and 1.**
