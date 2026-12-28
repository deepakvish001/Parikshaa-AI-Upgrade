## Problem

**For each question find the option the helper gives the most log-probability, once by the total and once by the average per token.**

```text
Input          Output
1              0 0
2 2 3          1 0
1 0            0.500000 1.000000
1 -2 9 9
3 -1 -1 -0.5
2 -0.5 -1 5
1 -3 -7 0
```

Option 0 of the first question has one token at -2. Option 1 has three tokens that add to -2.5. The total prefers the short one, the average prefers -0.833 over -2.

## Understand The Problem

- Only the first `lengths[i, o]` values of a row are real.
- A length of 0 means there is no such option.
- Equal scores go to the smallest option number.

> **Note:** Multiplying probabilities is the same as adding their logs, but the product of many small numbers becomes 0 in a computer. That is why models report logs.

## Coming Up With The Solution

### Example 1: two answers about payment

Option "Cash" has one token at -2.25. Option "UPI after the ride" has -1.5, -0.25, -0.5, -0.75, -0.25, together -3.25. By total Cash wins. By average it is -2.25 against -0.65, so UPI wins.

**Why this example?** After its first token the long option is very likely at each step, and still its total loses.

### Brute force

Three loops over questions, options and tokens. It is right, but in Python 100,000 single additions are slow next to one array sum.

### Optimal

Compare positions 0 to m - 1 with the lengths to get a mask of real tokens, put 0 in place of the junk and sum along the last axis. Divide by the length, never less than 1. Set missing options to minus infinity and take `argmax`, which already returns the first of equal values.

## Writing The Solution

Read the input, call `pick_options`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q k m) and the extra space is O(q k m).

Common mistake: Leaving a missing option at score 0. All real scores are at most 0, so the option that does not exist wins.

**Mask first, sum second, and decide on purpose whether length should count.**
