## Problem

**Choose the training days that make lost money plus training money smallest, within a limit and a gap.**

```text
Input         Output
2             46 2 1 3
4 1 2 2       5 1 2
1 3 6 10 15
2 2 5 5
9 9 12 9
3 0 2 2
0 4 9
1 1 1
1 1 1
```

Two trainings, on days 1 and 3, cost 18 and keep the loss at 28, which gives 46.

## Understand The Problem

- `loss` is read by the model's age, not by the day.
- The present model has an age too, so it also blocks an early first training.
- Fewer trainings win a tie, then the earlier days.

> **Note:** A fixed rule such as "train every Monday" ignores that some days are busy and some trainings cheap.

## Coming Up With The Solution

### Example 1: one busy day

Take `loss` 0 2 5 9 14, `load` 1 1 4 1, every `price` 4, `start` 1, `gap` 1, two trainings allowed. No training costs 57. Training once, on the busy day 2, gives 7 lost before it, 4 paid and 2 lost after: 13. Days 0 and 2 give 12, and so do 1 and 2; the list 0, 2 is the answer.

**Why this example?** One training does nearly all the work, and the tie rule decides the rest.

### Brute force

Try all sets of days. For 20 days that is a million plans; for 500 it can never end.

### Optimal

After a training the past is forgotten. Build a table with the loss of a model trained on day `d` until just before day `e`, using running sums. With `k` trainings still to come, the best cost after day `d` is the smallest value of table + price of `e` + best cost after `e` with one fewer. Go up from `k` = 0, remember the choices, and start with the present model's own row. The first smallest day gives the right list on a tie.

## Writing The Solution

Read the input, call `training_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit · n^2) and the extra space is O(n^2).

Common mistake: Training as soon as the extra loss passes the price. It cannot see that tomorrow is cheaper or busier.

**Ask only when the last training was, and let the table answer the rest.**
