## Problem

**Learn from measured mangoes with a few wrong labels how to name the kind of new, clear mangoes, and agree with a careful model on 90% of them.**

```text
Input          Output
1              1 2 1
6 2 2 3
250 0.0200 1
270 0.0180 1
260 0.0190 1
400 0.0080 2
420 0.0100 2
390 0.0090 2
255 0.0185
430 0.0075
265 0.0210
```

The first and the third new mango are light and sour like kind 1, the second is heavy and sweet like kind 2.

## Understand The Problem

- Every kind has its own base and weights, and all are trained together.
- Only the comparison of the scores matters for the answer.
- The expert's mistakes sit mostly between the kinds and pull in all directions.
- Many measurements rise and fall together, so naming the kind whose average mango is nearest gets only about half of the hard cases right.

> **Note:** 90% is counted in each case. A model that is perfect on seven cases and fails on the eighth does not pass.

## Coming Up With The Solution

### Example 1: why raw numbers fail

A case has the price per tonne near 45000 and the acid near 0.0125. A step changes a weight by the miss times the measurement. After one step of rate 0.1 the first weight moves by thousands and the second by about 0.001. The scores jump by millions, all chances become 0 or 1, and the acid never gets a say.

**Why this example?** It needs no mistake in the formulas, so one looks for the fault in the wrong place.

### Brute force

Plain loops with the same scaling give the same answers on small cases. At 8000 mangoes, 7 measurements and 6 kinds a few hundred steps are about a hundred million multiplications.

### Optimal

Work out the mean and the deviation of each column from the measured rows and scale both tables with them; use 1 for a deviation of 0. Add a column of ones. Each step makes the scores, takes the largest one off each row before the exponentials, divides by the row sum, and moves the weights against `A.T @ (P - Y) / n`. The weights must learn small differences between measurements that move together, so too few steps, or steps that are too small, are not enough. A memory of the last steps makes it faster: about 300 steps are plenty then. Newton's steps or an exact solver reach the bar too.

## Writing The Solution

Read the input, call `guess_kinds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d K steps) and the extra space is O(n (d + K)).

Common mistake: Scaling the new mangoes by their own mean. When most of them are of one kind, that mean lies in the middle of this kind, and half of them get another name.

**Same scale first, same scaling for old and new, then let the softmax learn.**
