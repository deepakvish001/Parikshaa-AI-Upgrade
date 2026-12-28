## Problem

**For each neuron, find the share of boxes on which its sigmoid slope is under the limit, and name the neuron with the largest share.**

```text
Input                Output
1                    0.000000 0.750000 0.750000
4 3 0.100            1
0.000 5.000 -4.000
1.000 -6.000 0.500
-1.000 0.000 3.000
2.000 7.000 -8.000
```

For neuron 1 the scores 5, −6 and 7 have slopes 0.0066, 0.0025 and 0.0009, all under 0.1. Score 0 has 0.25. So the share is 3 / 4.

## Understand The Problem

- A column is a neuron and a row is a box.
- A score far below zero is stuck just like one far above it.
- Less than the limit is stuck; equal to it is not.

> **Note:** The slope is at most 0.25, at score 0. By score 5 it is under 0.007, almost 40 times smaller.

## Coming Up With The Solution

### Example 1: two boxes, two neurons

Box 1 has scores 0 and 4, box 2 has −4 and 4, limit 0.05. The slopes are 0.25 and 0.0177, then 0.0177 twice. The shares are 0.5 and 1, so neuron 1 is the most stuck.

**Why this example?** It has a stuck score on both sides of zero, and two shares that differ.

### Brute force

Two loops, neurons outside and boxes inside, with a counter. It makes `n · k` slopes, at most 60,000.

### Optimal

Do each step on the whole table. The sigmoid and the slope keep the shape `(n, k)`, and the comparison gives `True` and `False`. The mean over the rows, `axis=0`, leaves one share for each neuron. `np.argmax` returns the first largest one, just as the tie rule asks.

## Writing The Solution

Read the input, call `stuck_share`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: Looking only for outputs near 1. An output near 0 is just as flat, so half of the stuck boxes would be missed.

**Flat means stuck, and the sigmoid is flat at both ends.**
