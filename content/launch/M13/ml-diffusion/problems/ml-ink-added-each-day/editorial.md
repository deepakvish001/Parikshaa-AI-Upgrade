## Problem

**Find how much of a picture is left after each day of added noise, and the first day it drops under a line.**

```text
Input           Output
1               4
4 0.1 0.4 0.5   0.900000 0.720000 0.504000 0.302400
```

The staying parts are 0.9, 0.8, 0.7 and 0.6. Their running products are 0.9, 0.72, 0.504 and 0.3024, and only the last is less than 0.5.

## Understand The Problem

- Every day takes its part from what is left, not from the first picture.
- The betas include both `first` and `last`; with one day only `first` is used.
- Day numbers start at 1, so 0 is free to mean "never".

> **Note:** This list of betas is called the noise schedule. The jump to any day needs only the share, not the single betas.

## Coming Up With The Solution

### Example 1: two gentle days and a strong one

Betas 0, 0.25 and 0.5 with the line at 0.4. The staying parts are 1, 0.75 and 0.5. The shares are 1, 0.75 and 0.375. Day 3 is the first one under 0.4.

**Why this example?** The first day adds nothing, so it shows that the share may stay at 1 for a while.

### Brute force

Multiply from day 1 again for every day. For 20,000 days that is 200 million products, too slow in plain Python.

### Optimal

Yesterday's share already holds all the older products, so today needs one more multiplication. `np.linspace` gives the betas and `np.cumprod` the shares. Compare the shares with the line and take the first true place, plus 1. If no place is true, answer 0.

## Writing The Solution

Read the input, call `picture_left`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T) and the extra space is O(T).

Common mistake: Calling `argmax` on an array with no true value. It gives 0, which looks like day 1.

**Parts that stay are multiplied, and a running product remembers them all.**
