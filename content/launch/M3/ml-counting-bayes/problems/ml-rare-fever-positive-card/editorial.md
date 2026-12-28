## Problem

**For every village find the chance that a person is ill after a red card and after a white card.**

```text
Input                     Output
1                         0.153846 0.001062
2                         0.800000 0.200000
0.01000 0.90000 0.05000
0.50000 0.80000 0.20000
```

In village 1 only 1 in 100 is ill. Red cards come from 0.009 of the village that is ill and 0.0495 that is healthy, so a red card means ill with chance 0.153846.

## Understand The Problem

- `hit` is about ill people and `alarm` about healthy people; they need not add up to 1.
- The two answers are about different people, so they need not add up to 1 either.
- A colour whose total chance is 0 gets `-1`.

> **Note:** A result of 0.15 does not make the card useless. The chance went from 0.01 to 0.15, fifteen times as much.

## Coming Up With The Solution

### Example 1: a village of 1,000 people

20 people are ill, `hit` is 0.9 and `alarm` is 0.1. Red cards: 18 ill people and 98 of the 980 healthy ones, 116 in all. After red the chance is 18/116 = 0.155. White cards: 2 ill and 882 healthy, so 2/884 = 0.002.

**Why this example?** Counting people shows where the small number comes from: 98 false alarms bury 18 true ones.

### Brute force

Take the villages one at a time and count four kinds of people: ill or healthy, red or white. Divide within each colour.

### Optimal

The same four products on whole arrays. For one colour the ill part is `ill` times its chance for the ill, and the total adds `1 - ill` times its chance for the healthy. This is Bayes' rule. Start from an array of `-1` and divide only where the total is above 0.

## Writing The Solution

Read the input, call `after_card`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Reading `hit` as the answer. "Red given ill" is 0.9, but "ill given red" can be far below it.

**Before you trust a red card, ask how many healthy people get one too.**
