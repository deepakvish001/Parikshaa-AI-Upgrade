## Problem

**Add up the slopes of growth, log and power terms at one point.**

```text
Input            Output
2                10.077423
3 2.00           -2.000000
exp 3.00 0.50
log 4.00 5.00
pow 1.00 2.00
2 1.00
pow 5.00 0.00
log -2.00 3.00
```

At x = 2 the growth term gives 3 times 0.5 times e, which is 4.077423. The log gives 4 / 2 = 2, and x squared gives 4. Together 10.077423.

## Understand The Problem

- Each term is on its own: find its slope, then add.
- With `b` equal to 0, both `exp` and `pow` are numbers alone and add 0.
- A minus sign in `a` or `b` can turn the slope down.

> **Note:** These three rules carry most of machine learning. The log comes with likelihoods, the growth curve with softmax and sigmoid, and powers with squared errors.

## Coming Up With The Solution

### Example 1: three terms at 1

Take $2e^{x} + 3\ln(7x) + 4x^{-2}$ at x = 1. The growth term gives 2 times 2.718282 = 5.436564. The log gives 3 / 1 = 3, and the 7 plays no part. The power gives 4 times -2 = -8. The slope is 0.436564.

**Why this example?** It has each kind once, and a number inside the log that looks important but is not.

### Brute force

Go over the terms, choose the rule by the kind and add to a total. One pass over 20,000 terms is quick, so this passes too.

### Optimal

Compare the row of kinds with one word to get a row of True and False. Use it to pick the numbers `a` and `b` of that kind only, and work out all their slopes in one line. For the logs, $\ln(bx) = \ln b + \ln x$ and only $\ln x$ changes, so they need just the sum of `a` divided by `x`. Add the three results.

## Writing The Solution

Read the input, call `slope_of_sum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing $1/(bx)$ for the slope of $\ln(bx)$. A stretch by `b` only lifts the whole log curve, and lifting a curve does not change its slope.

**Growth keeps its shape and gains `b`, the log gives one over `x`, a power comes down and drops by one.**
