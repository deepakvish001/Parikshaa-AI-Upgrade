## Problem

**How do you pick winners with two-level tie rules from a day that may be empty?**

```text
Input        Output
1            160 toys books
3
chaat 50 2
toys 80 5
books 30 1
```

The coupons add to 160. Toys collected 80, the highest. Books got one complaint, the lowest.

## Understand The Problem

- The busiest tie goes to the earliest stall.
- The calmest tie goes to the latest stall.
- A day with no stalls still prints a line.

> **Note:** the two tie rules pull in opposite directions.

## Coming Up With The Solution

### Example 1: a full tie

Take stalls `tea 6 2` and `ice 6 2`. For the busiest, the key is `(6, -2)` for both, so `max` keeps tea, the first. For the calmest, we read backwards: ice comes first, its key `(2, -6)` equals tea's, so `min` keeps ice. The line is `12 tea ice`.

**Why this example?** the same two stalls win different titles only because of position.

### Brute force

Loop once and keep the best so far, using `>` to keep the first and `>=` to keep the last. It works, but every comparison has to be spelled out and one wrong sign passes the simple cases.

### Optimal

A key tuple states the rule in order: `(coupons, -complaints)` for `max`, `(complaints, -coupons)` for `min`. Both functions return the first best item, so the calmest reads `reversed(stalls)`. `default=None` covers the empty day, and `sum` of nothing is already `0`.

## Writing The Solution

Read the input, call `day_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total) and the extra space is O(1).

Common mistake: taking `max` of the tuples themselves, so the name decides a tie it has nothing to do with.

**Put the whole rule in the key, and give a default for empty.**
