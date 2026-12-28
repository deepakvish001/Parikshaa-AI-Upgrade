## Problem

**Estimate what a plan that was never tried would earn per visit, and how sure that number is.**

```text
Input        Output
1            27.843750 8.628830
4 1 2
0.5 0.5
0 0 0.8 10
0 1 0.2 30
0 0 0.8 20
0 0 0.8 12
```

The four values are 19.75, 52.5, 26 and 13.125. Their average is 27.84375. Visit 1 moves it most, because its offer had only a chance of 0.2.

## Understand The Problem

- `chance` belongs to the offer that was shown, not to all offers.
- Guesses always come from the other half of the log.
- A pair the other half never saw gets the average of that half.

> **Note:** If the logged chances are right, the correction repairs bad guesses on average. If the guesses are good, the correction stays small and so does the error.

## Coming Up With The Solution

### Example 1: one visit

The plan shows the offer with chance 0.9, the old draw with 0.3. The guesses are 40 for it and 10 for the other: 0.9 · 40 + 0.1 · 10 = 37. The visit earned 50, so the correction is 3 · (50 - 40) = 30. Its value is 67.

**Why this example?** It shows that a visit that was rare under the old draw speaks for three visits under the plan.

### Brute force

For each visit and each offer read the whole log again for the matching visits. With 40,000 visits and 20 offers that is 32 billion steps.

### Optimal

A guess depends only on the half, the kind and the offer, so two small tables hold them all. Give each pair the number `kind * K + offer`, count and add up by that number, and fill the empty places with the average of the half. The product of plan and table, added along the offers, is the first part for every kind. The rest is one lookup a visit.

## Writing The Solution

Read the input, call `other_plan_earns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n K + C K) and the extra space is O(n + C K).

Common mistake: Judging a visit with an average that contains it. The guess then moves towards the real money and the correction looks too small.

**Guess with the other half, correct with the real money, and weigh by new chance over old chance.**
