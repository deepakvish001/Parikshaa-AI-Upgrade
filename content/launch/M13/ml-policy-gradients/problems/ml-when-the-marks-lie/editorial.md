## Problem

**Find the training strength at which pleasing the judge stops helping, and say what was won and how far the robot moved.**

```text
Input                           Output
2                               0.693147 0.055556 0.105360
1 5                             2.000000 0.380797 0.327813
3
-0.916291 -0.693147 -2.302585
0 1 2
0 1 0
1 2
2
-0.693147 -0.693147
0 1
0 1
```

The middle reply is the only useful one. Up to strength log 2 it gains chance; after that the last reply takes it away.

## Understand The Problem

- All messages share one strength, so their slopes are averaged, not their peaks.
- The judge's mean mark never falls: its slope is a variance.
- The distance moved is the KL from the tilted chances to the base chances.

> **Note:** No reply had to be bad for the judge at the start. A rare trick with a high mark is enough: its chance grows faster than any other.

## Coming Up With The Solution

### Example 1: the slope at strength 0

Chances 0.4, 0.5, 0.1, marks 0, 1, 2, worths 0, 1, 0. The mean mark is 0.7, the mean worth 0.5, the mean of the product 0.5. The covariance is 0.5 - 0.7 * 0.5 = 0.15, so training helps. At strength log 2 the chances are 2/9, 5/9, 2/9: the mean mark is 1, the product's mean 5/9, the covariance 5/9 - 1 * 5/9 = 0.

**Why this example?** The same three numbers show a plus sign before the turn and 0 at it.

### Brute force

Write the slope over pairs: chance times chance times difference in marks times difference in worths. It is exact, but one message with 1,000 replies has half a million pairs in every step.

### Optimal

The slope of a tilted chance is chance times (mark - mean mark). So the slope of the mean worth is the covariance of mark and worth. Average it over the messages with grouped sums. If it is not above 0 at strength 0, return 0; if it is still above 0 at `top`, return `top`; else halve the range about 50 times. The distance is the mean of log(new / base) under the new chances.

## Writing The Solution

Read the input, call `when_marks_lie`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * log(top / precision)) and the extra space is O(S).

Common mistake: Searching for the largest J. Close to a peak J changes with the square of the step, so a step of 0.00001 changes it by about 0.0000000001, which is lost when J is near a million.

**The judge is worth following as long as, among the replies you give now, liked still means good.**
