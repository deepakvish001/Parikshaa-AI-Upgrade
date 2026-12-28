## Problem

**Walk a batch of photos from day T to clean, one day at a time, with a given noise model and given fresh noise.**

```text
Input       Output
1           1.000000
1 1 2       1.208225 1.167673
0.5
0.2
0.19 0.36
1.5
9.0
0.5
```

On day 2 the clean guess 1.17 is clipped to 1. The new photo is 0.672757 + 0.473422 + 0.3 = 1.446179. On day 1 the clean guess is 1.21, clipped to 1.

## Understand The Problem

- `noise[t - 1]` belongs to the step that leaves day `t`.
- `wildest` is taken before clipping, the middle after it.
- The clock of the model is `day / T`, so it is 1 on the first step taken.

> **Note:** On day 1 the weight of the photo is 0 and the weight of the clean guess is 1. The answer is simply the clipped clean guess.

## Coming Up With The Solution

### Example 1: a faded stamp

One number, `A` = 0, `c` = 0, betas 0.5 and 0.5, photo 0.4, fresh noise 0.1. On day 2 the share is 0.25, so the clean guess is 0.8. The middle is 0.4714 times 0.8 + 0.4714 times 0.4 = 0.5657, plus 0.0707 is 0.6364. On day 1 it is divided by 0.7071: 0.9.

**Why this example?** With a model that sees no noise only the two weights and the shake are left.

### Brute force

Plain loops over days, photos and numbers, with the share multiplied again on each day. It is right but takes a Python step for every number and every row of `A`.

### Optimal

One running product gives all shares, with a 1 in front for day 0. The days must go one after another, since each needs the photo of the day before; everything inside a day is done for the whole batch at once.

## Writing The Solution

Read the input, call `walk_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · N · D^2) and the extra space is O(N · D + T).

Common mistake: Clipping only for the report, or adding noise on the last day. Both run without an error and leave photos outside the range or full of grain.

**Guess the clean photo, keep it possible, take a small step, and do not shake at the end.**
