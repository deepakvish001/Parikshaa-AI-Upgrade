## Problem

**Who must the doctor visit, judging every patient only by the newest check?**

```text
Input         Output
1             bala:9
3 1
asha in 4
bala in 9
chetan in 2
```

Each patient appears once, so nothing is replaced; with `k = 1` only the score 9 is high enough.

## Understand The Problem

- The newest row decides both the status and the score.
- `k` counts different scores, so more than `k` patients can be listed.
- Equal scores are listed by name.

> **Note:** an older `in` row must never bring back a patient who is now `out`.

## Coming Up With The Solution

### Example 1: a patient who improved

Rows: kiran in 80, leela in 60, kiran in 20, mani in 60, and `k = 1`. The newest row of kiran says 20. The scores that count are 60, 20 and 60, so the highest is 60. The list is leela and then mani, by name.

**Why this example?** the old 80 would have put kiran on top if older rows were not removed.

### Brute force

Keep a dictionary from name to the newest status and score. Take the names that are in, find the `k` highest different scores, choose the patients with those scores and sort them. It is correct, with several small loops and sets.

### Optimal

Four steps in this order. `drop_duplicates("name", keep="last")` leaves the current state. A mask keeps the `in` rows. `rank(method="dense", ascending=False)` numbers the different scores without gaps, so `<= k` keeps exactly the wanted ones. `sort_values` with two keys and two directions gives the order.

## Writing The Solution

Read the input, call `round_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: filtering on `status` before removing old rows, or using `nlargest(k)`, which counts patients instead of scores.

**First find what is true now, then ask questions about it.**
