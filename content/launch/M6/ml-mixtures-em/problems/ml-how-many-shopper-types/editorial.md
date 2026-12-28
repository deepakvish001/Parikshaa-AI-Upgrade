## Problem

**Count the free numbers of every fitted mixture, charge log(n) for each, and pick the model with the smallest total.**

```text
Input                 Output
1                     1
100 2 3               3 813.815511
spherical 1 -400.00   11 810.656872
full 2 -380.00        14 823.472383
diag 3 -379.50
```

Two full groups in two dimensions have 11 free numbers; their charge of 50.656872 plus the misfit 760 beats both other models.

## Understand The Problem

- The weights add up to 1, so only `k` - 1 of them are free.
- A symmetric `d` by `d` matrix has `d` · (`d` + 1) / 2 free numbers.
- Only the `tied` shape pays for its matrix once.

> **Note:** The charge grows with log(n), but the misfit grows with `n` itself. With many shoppers a real extra group is found easily, and a false one is still refused.

## Coming Up With The Solution

### Example 1: a choice for three numbers

Let `d` be 3, `k` 2 and `n` 20, so log(n) is 2.995732. Weights: 1. Means: 6. Diag adds 6, in all 13; full adds 2 · 6 = 12, in all 19. The six extra numbers cost 6 · 2.995732 = 17.974394. So the full model must raise the log-likelihood by more than 8.987197 to win.

**Why this example?** It turns the penalty into a plain question: is the better fit worth its price?

### Brute force

Walk down the rows of a covariance matrix for each model and add them up. It is right, but with 20,000 models and 1000 numbers it does 20 million steps for sums that have a closed form.

### Optimal

Work out the three pieces for all models with arrays: `k` - 1, `k` · `d`, and the covariance part chosen by the shape. Multiply by log(n), take twice the log-likelihood away, and sort by the pair (BIC, free numbers) with a stable order, so the earlier index wins a full tie.

## Writing The Solution

Read the input, call `pick_model`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: Using the raw log-likelihood to choose. It almost never gets worse with more groups, so the largest model would always win.

**Count what you can choose freely, then make every free number pay.**
