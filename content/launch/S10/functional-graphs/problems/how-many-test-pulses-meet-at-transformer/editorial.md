## Problem

**For each question, count the starting transformers whose pulse is at v after k minutes.**

```text
Input                   Output
8 5                     2
2 3 1 1 4 4 7 5         3
1 1                     2
1 2                     1
1 3                     1
4 2
7 1000000000000000000
```

The loop is 1, 2, 3 with 4 hanging below 1, then 5 and 6 below 4, and 8 below 5. After 2 minutes the pulse from 2 has gone 3, 1, and the pulses from 5 and 6 have gone 4, 1.

## Understand The Problem

- A question asks about one place `v` and one time `k`, and counts starts.
- A transformer on a loop can receive pulses from its whole part of the network.
- A transformer outside loops receives only pulses from below itself.

> **Note:** k is far larger than n, so no solution may walk k steps.

## Coming Up With The Solution

### Example 1: one loop of two with a tail

Take to = 2, 1, 2, 3. Ask about transformer 1 at minute 3. The starts are 1 to 4 with depths 0, 0, 1 and 2. Pulse 2 is at 1 after 3 minutes. Pulse 4 first needs 2 minutes to reach 2 and then one more step to 1. So pulses 2 and 4 are there.

**Why this example?** It shows that a deep start acts like a loop start with its position shifted back by its depth.

### Brute force

Simulate every start for every question. With 20000 questions and 50000 starts this is far too slow.

### Optimal

If v is outside loops, a pulse reaches it at minute k only from a node of its subtree exactly k levels lower. Number the trees so each subtree is one block and keep the numbers of every depth in a sorted list, then two binary searches answer. If v is on a loop of length L, a start of depth d with root at position p is at position p + (k - d) once d ≤ k. So the start matches when (p - d) mod L equals (position of v - k) mod L. Group starts by that value, keep depths sorted and count those not above k.

## Writing The Solution

Read the input, call `countPulses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-many-test-pulses-meet-at-t-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: forgetting that a start deeper than k has not reached the loop yet.

**After entering the loop, only the phase p - d matters.**
