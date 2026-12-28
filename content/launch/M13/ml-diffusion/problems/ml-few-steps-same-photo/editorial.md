## Problem

**Restore a batch of photos with only K questions to the noise model, jumping between chosen days, each photo with its own amount of fresh noise.**

```text
Input            Output
1                1.756334
2 1 3 2          1.605979
0.5
0.3
0.81 0.64 0.25
0 1
2.0
2.0
0.5
0.5
9.0
9.0
```

The stops are 3, 2 and 0. On day 2 the first photo is 0.8 times 1.748334 + 0.6 times 1.3 = 2.178667, and the last jump turns it into 1.756334.

## Understand The Problem

- The stops round up, so the first is always day `T`.
- The model hears the real day, `a / T`, not the number of the stop.
- On the jump to day 0 the share is 1, so both noise parts vanish.

> **Note:** With `eta` 0 the same start always gives the same photo. With `eta` 1 and all days used, this is the old step-by-step walk.

## Coming Up With The Solution

### Example 1: two stops

One number, a silent model (`A` = 0, `c` = 0), shares 0.64 and 0.16 on days 1 and 2, photo 0.2, `eta` 1, fresh noise 0.5. The clean guess is 0.5. The spread is the root of 0.36 / 0.84 times 0.75, which is 0.5669. The new photo is 0.8 times 0.5 + 0 + 0.2835 = 0.6835, and the last jump divides by 0.8: 0.8543.

**Why this example?** The noise guess is 0, so only the clean part and the fresh part are seen.

### Brute force

Go photo by photo with loops over days and numbers. It gives the right answer with a Python step for each product of a number and an entry of `A`.

### Optimal

The multiple of the old noise is $\sqrt{1 - s_b - \sigma^2}$, because variances of independent noises add. Put 1 in front of the shares and 0 behind the stops, then loop over neighbours. With `eta` as a column, one jump is a handful of operations on the whole batch.

## Writing The Solution

Read the input, call `few_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T + K · N · D^2) and the extra space is O(N · D + T).

Common mistake: Leaving the old noise at $\sqrt{1 - s_b}$ when fresh noise is added. The photo then has too much noise for its day, and the model sees something it was never trained on.

**Guess the clean photo, then spoil it to the day you want; nothing says it must be the day before.**
