## Problem

**Keep a belief about level and trend, move it every day, correct it when a reading exists, and score the surprises.**

```text
Input            Output
1                12.0000000 12.0000000 18.5454545
3 10 0 4 0 0 4   2.0000000 6.0000000 3.2727273
14 - 20          -6.8776645
```

The reading 14 pulls the level half the way, to 12. The broken day lets the variance grow to 6, so the reading 20 pulls much harder, 82 percent of the way.

## Understand The Problem

- The variances never look at the readings, only at which days have one.
- With a large `noise` the gain is small and the counter is hardly believed.
- The trend is never measured. It is learnt because $P$ links it to the level.

> **Note:** The log likelihood is how people choose `shake`, `bend` and `noise`: they try values and keep those with the largest one.

## Coming Up With The Solution

### Example 1: a counter with one broken day

Start level 20, trend 1, spread 3, no shocks, noise 1. Day 0 reads 24: the surprise is 4, its variance 4, the gain 3/4. The level becomes 23 and its variance 3 - 9/4 = 0.75. Day 1 is broken: the level moves to 24 and the variance to 0.75 + 3 = 3.75, because the trend is still unsure by 3.

**Why this example?** The doubt grows by the variance of the trend, even without any shocks.

### Brute force

Write the covariance of all days and solve a system with all readings so far, for every day. For 10,000 days one table alone has 100 million entries.

### Optimal

The next day depends on the past only through today's level and trend. So a mean of 2 numbers and a 2 by 2 table are enough. On every day after day 0 move both. If there is a reading, work out surprise, variance and gain from the moved belief, then correct and add the log density.

## Writing The Solution

Read the input, call `follow_counter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Doing nothing at all on a broken day. The world does not wait for the counter: the level goes on and the doubt must grow.

**Time adds doubt, readings take it away.**
