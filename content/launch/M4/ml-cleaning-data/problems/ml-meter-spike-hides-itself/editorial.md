## Problem

**Score the same readings in two ways and mark those over the limit.**

```text
Input          Output
1              0 0 0 0 0 0
6 3.00         0 0 0 0 0 1
4 5 5 6 5 95
```

Alarm A gives the 95 a score of 2.24, under the limit 3, and stays silent. Alarm B gives it 121.41 and rings.

## Understand The Problem

- Alarm A uses the mean and the standard deviation with `ddof` 0.
- Alarm B uses the median, and then the median of the distances from it.
- A divisor of 0 has its own rule in each alarm.

> **Note:** With `n` readings no score of alarm A can pass the square root of `n - 1`. With 10 readings or fewer it never goes over 3, however wild the spike is.

## Coming Up With The Solution

### Example 1: a short night

Readings 2, 4, 4, 5, 20. The mean is 7, the squares sum to 216, so the standard deviation is 6.57 and 20 scores 1.98 on alarm A. The median is 4, the distances are 2, 0, 0, 1, 16 and their median is 1. On alarm B 20 scores 0.6745 · 16 = 10.79.

**Why this example?** The same reading looks ordinary to one alarm and absurd to the other.

### Brute force

Compute everything with loops and sorted lists. The cost is fine at 50,000 readings; the array version is only shorter and quicker.

### Optimal

Each alarm is one line on the whole array: subtract the centre, take the absolute value, divide by the usual distance, compare. Compute the divisor first and branch when it is 0. The factor 0.6745 makes `d` comparable with a standard deviation for bell-shaped data, so one limit serves both alarms.

## Writing The Solution

Read the input, call `two_alarms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Dividing by `d` without a check. When more than half the readings are equal, `d` is 0, and the division gives infinity and "not a number".

**Do not measure a suspect with a ruler that the suspect has stretched.**
