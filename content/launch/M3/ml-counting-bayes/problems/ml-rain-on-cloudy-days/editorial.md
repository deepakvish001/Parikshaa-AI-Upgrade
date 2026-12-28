## Problem

**From two rows of 0 and 1, find the share of rain among cloudy days and the share of cloud among rainy days.**

```text
Input             Output
1                 0.500000 0.666667
8
1 1 1 0 1 0 0 0
1 0 1 0 0 0 0 1
```

Two days have both marks. There are 4 cloudy days and 3 rainy days, so the answers are 2/4 and 2/3.

## Understand The Problem

- The condition after the bar tells you which days to keep; all other days are ignored.
- The days with both marks are on top in both answers.
- With no day to keep, the answer is `-1`, not 0. A 0 would say "it never happens", which we do not know.

> **Note:** People mix up the two directions all the time. "Most rainy days are cloudy" does not mean "most cloudy days are rainy".

## Coming Up With The Solution

### Example 1: ten days of June

Say 8 days are cloudy, 2 are rainy, and both rainy days are cloudy. Rain given cloud is 2/8 = 0.25. Cloud given rain is 2/2 = 1.

**Why this example?** The same two days give 0.25 in one direction and 1 in the other, so the difference is easy to see.

### Brute force

Copy the rain marks of the cloudy days into a new list and find the share of 1 in it. Then do it again the other way round. This is the meaning of the word "given", done step by step.

### Optimal

No list is needed. Count cloudy days, rainy days and days with both in one pass. In NumPy a sum of 0 and 1 is a count, and `&` of two conditions marks the days with both. Then divide twice, after a check for 0.

## Writing The Solution

Read the input, call `rain_and_cloud`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Dividing by all the days. That is the chance of cloud and rain together, a smaller number that answers another question.

**Read the part after the bar first: it is the number you divide by.**
