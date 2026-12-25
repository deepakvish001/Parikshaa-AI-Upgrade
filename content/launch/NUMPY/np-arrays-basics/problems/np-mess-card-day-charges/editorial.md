## Problem

**How do you fill a card with one charge and then clear the leave days without a loop?**

```text
Input        Output
2            80 0 80 0 80
5 80 2 2 4   240
3 50 0       50 50 50
             150
```

There are five days at `80`. The slips name days `2` and `4`, which are positions `1` and `3`. Those boxes become `0`, and the total is three times `80`, that is `240`.

## Understand The Problem

- A slip does not take money off; it says that the day costs `0`.
- Day `1` lives at position `0`.

> **Note:** `leave` may hold the same day twice, and it may be empty.

## Coming Up With The Solution

### Example 1: a week with a repeated slip

Take `6` days at `40` rupees with slips `6 3 6`. `np.full` gives six boxes of `40`. Subtracting one from the slips gives positions `5 2 5`. Writing `0` there clears position `5` and position `2`; writing position `5` again changes nothing. The card reads `40 40 0 40 40 0` and the total is `160`.

**Why this example?** it has a repeat and the last day, the two places where shortcuts go wrong.

### Brute force

Build a list of `days` copies of the rate and clear one box per slip in a loop. It is correct and short, and at these sizes it is quick, but it does not use what NumPy offers.

### Optimal

`np.full(days, rate, dtype=np.int64)` creates the filled card. Indexing with an array, `card[leave - 1] = 0`, writes into every listed position in one step. Since the new value is `0` whatever was there before, repeats cannot do harm, and an empty `leave` changes nothing. The array of slips keeps its own values, because `leave - 1` is a new array.

## Writing The Solution

Read the input, call `mess_card`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(days + k) per case and the extra space is O(days).

Common mistake: forgetting the `- 1`, or counting the slips and taking `rate` off for each, which charges a negative amount when a day is named twice.

**Set the value, do not subtract it, when a repeat must count only once.**
