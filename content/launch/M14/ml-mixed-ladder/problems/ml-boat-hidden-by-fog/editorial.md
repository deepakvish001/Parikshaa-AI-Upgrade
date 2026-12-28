## Problem

**Give the expected position of the boat for every day from all sightings, and the log density of those sightings.**

```text
Input            Output
2                12.000000 -2.958659
1 10 3 4 1 1 4   5.000000 7.000000 0.000000
14
2 5 2 1 1 1 1
nan nan
```

The plan says 10 and the reading says 14, both with variance 4, so the answer lies half way. The reading's own spread is the boat's 4 plus the eye's 4.

## Understand The Problem

- `px`, `pv`, `q` and `r` are variances, not standard deviations.
- A foggy day adds nothing to the logarithm.
- A later sighting changes the answer of earlier days too.

> **Note:** The speed is never seen. It is learned because position and speed are kept together, with their covariance.

## Coming Up With The Solution

### Example 1: two days, one reading

x0 = 0, v0 = 2, px = 1, pv = 1, q = 1, r = 2, readings nan and 6. Day 2 is planned at 2 with variance 1 + 1 = 2. The reading is 4 too far and its variance is 2 + 2 = 4, so day 2 moves by 4 · 2 / 4 = 2, to 4. Day 1 shares variance 1 with day 2, so it moves by 4 · 1 / 4 = 1, to 1.

**Why this example?** Day 1 was never seen, yet the reading of day 2 moves it.

### Brute force

All positions and readings together form one big normal distribution. Its covariance table for 20,000 days has 400 million entries, and solving it takes far longer than the limit.

### Optimal

Today's belief holds everything that the past can say, so the past itself can be dropped. Forward: a reading pulls the belief by the share of the total variance that belongs to the boat, and then the day's move mixes speed into position and adds `q`. Backward: the last day is final. For each earlier day take the final answer of the next day, subtract what was predicted, and pass the share given by the covariance between the two days.

## Writing The Solution

Read the input, call `trace_boat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Reading a missing day as 0, or skipping the day fully. No reading comes, but the boat still moves and the spread still grows.

**Forward to gather, backward to share.**
