## Problem

**Turn chances learned on one mix of kinds into chances for another mix.**

```text
Input           Output
1               0.692308 0.307692
2 2             0.900000 0.100000
0.5000 0.5000
0.9000 0.1000
0.2000 0.8000
0.5000 0.5000
```

With equal training shares the old share is the same for both kinds and drops out, so the starter's program happens to be right here.

## Understand The Problem

- `trained` is the mix the model saw, `real` the mix it meets.
- Each row is repaired alone and adds up to 1 again.
- The order of two transfers by fraud chance stays the same when `K` is 2.

> **Note:** The rule needs one promise: a kind of transfer looks the same in training and in real life. If the thieves change their style, no factor can repair that.

## Coming Up With The Solution

### Example 1: one transfer, trained on 1 fraud in 5

The training shares are 0.8 and 0.2, the real ones 0.98 and 0.02. The model says 0.4 honest, 0.6 fraud. The factors are 1.225 and 0.1, so the row becomes 0.49 and 0.06. Divided by 0.55 that is 0.891 and 0.109.

**Why this example?** The shares are not equal in training, so leaving the old share out gives another answer, 0.970 and 0.030.

### Brute force

Compare every kind with every other kind in each row and repair their ratios one by one. It is right, but slow in plain Python.

### Optimal

By Bayes' rule a chance is the training share times the likelihood, divided by a number for the row. So `chance / trained` is the likelihood up to that number. Multiply by `real` and divide each row by its sum. Give kinds with training share 0 the factor 0, and give rows with sum 0 the real shares before dividing.

## Writing The Solution

Read the input, call `real_life_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · K) and the extra space is O(n · K).

Common mistake: Testing only on a model with equal shares. The missing division cannot be seen there.

**Take the old share out, put the new share in, and make the row add up to 1.**
