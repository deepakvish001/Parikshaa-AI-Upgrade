## Problem

**Find the most likely Poisson rate, its standard error and the chance of an empty day from a register without its empty days.**

```text
Input     Output
2         1.593624260 0.844412175 0.203187870
3         0.000000000 0.000000000 1.000000000
1 2 3
4
1 1 1 1
```

The written average is 2, but about one day in five was empty and lost, so the rate over all days is only 1.5936.

## Understand The Problem

- The number of lost days is not known and is not needed.
- The best rate is always smaller than the average of the register.
- The standard error comes from the second derivative of L for the whole register, not for one day.

> **Note:** This is the zero-truncated Poisson model. The same thought serves any list that leaves out the cases where nothing happened.

## Coming Up With The Solution

### Example 1: a quiet clinic

Counts 1 and 2, average 1.5. Try rate 1: 1 / (1 - 0.3679) = 1.582, too high. Rate 0.8: 0.8 / 0.5507 = 1.453, too low. Rate 0.874: 0.874 / 0.5827 = 1.500. So about 42 percent of all days were empty.

**Why this example?** The rate is far below the average 1.5, which shows how much the lost days matter.

### Brute force

Work out L for many rates and keep the best. A fine enough grid for six decimals has millions of points, and its width is a guess.

### Optimal

Per day, `L` is `mean · log(rate) - rate - log(1 - e^(-rate))` plus a constant. Zero slope gives `rate / (1 - e^(-rate)) = mean`. The left side grows from 1, so halve the interval from 0 to `mean`. The bend per day is `mean / rate² - e^(-rate) / (1 - e^(-rate))²`; times `n`, one over its root is the standard error. `expm1` keeps small rates exact.

## Writing The Solution

Read the input, call `rate_from_open_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Putting the rate into itself a fixed number of times. When nearly all counts are 1, each round gains almost nothing.

**Ask how a row got into the data before you fit a model to it.**
