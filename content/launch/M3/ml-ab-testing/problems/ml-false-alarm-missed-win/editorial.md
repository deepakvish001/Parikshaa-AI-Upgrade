## Problem

**From past p-values and the truth, measure how often the rule raises a false alarm, how often it misses a real effect and how often it finds one.**

```text
Input                                                     Output
2                                                         0.333333333 0.400000000 0.600000000
8 0.0500                                                  0.500000000 -1.000000000 -1.000000000
0.0300 0.0500 0.6000 0.2000 0.0100 0.3000 0.0800 0.0020
0 1 1 0 1 1 0 1
2 0.1000
0.5000 0.0700
0 0
```

Among the three experiments without effect only 0.03 is at most 0.05, so type I is 1/3. Among the five real ones two are missed, so type II is 0.4 and the power is 0.6.

## Understand The Problem

- The truth decides the group, the p-value decides the answer.
- Type II and power share one group, so they add up to 1.
- `-1` means "no experiment to measure this with", not a bad result.

> **Note:** Raising `alpha` finds more real effects and also raises more false alarms. No choice of `alpha` makes both mistakes rarer; only more data does.

## Coming Up With The Solution

### Example 1: testing new app banners

With alpha 0.1, two banners that do nothing have p-values 0.1 and 0.7, and four that work have 0.02, 0.3, 0.09 and 0.05. Type I is 1/2, because 0.1 is on the line. One of the four is missed: type II is 0.25 and the power 0.75.

**Why this example?** The groups have different sizes and one value lies on the line, the two places where a count goes wrong.

### Brute force

Walk through the list with four counters, one for each pair of truth and answer. It is one pass, and at 50,000 experiments the plain loop is fine, only slower than whole arrays.

### Optimal

Compare all p-values with `alpha` at once to get True and False. Keep the places of one truth group with a mask; the mean of True and False is the share of yes in it. Do this for each group, check first that it is not empty, and take the type II rate as 1 minus the power.

## Writing The Solution

Read the input, call `error_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing the false alarms by the number of "it works" answers. That tells how many announced wins are false, which depends on how many real effects there were.

**Before you divide, say aloud "out of which experiments?".**
