## Problem

**Find the chance of illness and of a faulty box when all cards share a box, and the answer of a doctor who ignores that.**

```text
Input                 Output
1                     0.267441860 0.581395349 0.267441860
2 0.1 0.9 0.1 0.2 1   0.302347128 0.772081532 0.797626852
1 3
1 3
```

Three positives come from a good box and an ill patient with 0.05832, from a good box and a healthy one with 0.00072, and from a faulty box with 0.2. Illness has 0.05832 + 0.02 of 0.25904, which is 0.302.

## Understand The Problem

- A faulty box is equally likely for ill and healthy patients.
- Its cards say nothing about the patient, but the pattern of cards says a lot about the box.
- For one card the two doctors always agree.

> **Note:** Adding cards from the same box cannot push the chance past a ceiling. A card from a new box can.

## Coming Up With The Solution

### Example 1: a camp with stuck cards

Take prior 0.5, hit 0.8, wrong 0.4, bad 0.5, stuck 1 and two positives. The good box gives 0.25 · 0.64 = 0.16 for ill and 0.25 · 0.16 = 0.04 for healthy; the faulty box gives 0.25 to each. Illness has 0.41 of 0.70 = 0.586.

**Why this example?** Most of the weight sits in the faulty box, which pulls the answer back towards the prior.

### Brute force

Keep the four stories as exact fractions and multiply card by card. A million cards make this hopeless.

### Optimal

Inside a story the cards are independent, so its log chance is two counts times two logs. Join the stories with `logaddexp`, first good and faulty box for each state of the patient, then both patients. Let a count of 0 add nothing when the log is minus infinity.

## Writing The Solution

Read the input, call `one_box`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Averaging the card chances first. A product of averages is not the average of the products.

**Find what the results share, fix it, multiply, and only then add.**
