## Problem

**For each water level, find the first and last pole whose lamp is higher than the water.**

```text
Input         Output
6 2           2 4
2 5 9 7 4 1   0 0
4 9
```

The heights are 2, 5, 9, 7, 4, 1. Above level 4 are 5, 9 and 7, so the answer is 2 4. Nothing is above 9, so the second answer is 0 0.

## Understand The Problem

- The heights go strictly up, reach one highest pole, and go strictly down.
- A lamp exactly at the water level is not dry.
- The dry poles form one block, so two numbers describe them all.

> **Note:** Either side can be empty: the road may only rise or only fall.

## Coming Up With The Solution

### Example 1: a hill with a long left side

Take heights 1, 3, 4, 6, 8, 2 and level 3. The highest pole is position 5. On the rising side the first height above 3 is 4, at position 3. On the falling side the only height after the peak is 2, which is not above 3, so the block ends at position 5.

**Why this example?** The two sides have different lengths, so mirroring one side gives a wrong end.

### Brute force

For every level look at all poles, or walk in from both ends to the first dry pole. With high water the walks cover almost the whole road: about 6·10^9 steps for 80000 poles and 80000 levels.

### Optimal

The highest pole is found once: if `heights[mid] < heights[mid + 1]`, the peak is to the right of `mid`, else it is at `mid` or to the left. Up to the peak the array is increasing, so the first height above `w` comes from a lower-bound search. From the peak on it is decreasing, so search for the last height above `w`. If even the peak is not above `w`, answer `0 0`.

## Writing The Solution

Read the input, call `dryPoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:poles-above-flood-on-hill-run]]

The time complexity is O((q + 1) log n) and the extra space is O(1).

Common mistake: searching one side only and copying it to the other, or writing `>=` where the lamp must be strictly higher.

**An array that changes direction once is two sorted arrays.**
