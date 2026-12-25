## Problem

**From a given day and charge, find the first day after which the charge is negative, while the plan changes.**

```text
Input       Output
4 3         4
3 -5 4 -6   2
2 1 3
1 2 -9
2 1 3
```

With 3 units the charge runs 6, 1, 5, -1, so the first answer is day 4. After day 2 becomes -9, it runs 6, -3, so day 2.

## Understand The Problem

- A type 1 event changes one day.
- A question starts in the morning of day `l` with `c` units.
- Exactly 0 is allowed.

> **Note:** The charge rises and falls, so we cannot binary search for the day on the running total.

## Coming Up With The Solution

### Example 1: six days

Take days -2, 1, -3, 4, -6, 2 and start with 3 units on day 1. The charge is 1, 2, -1, so day 3 is the answer. A block of days 1 and 2 has sum -1 and lowest prefix -2: 3 - 2 is 1, safe, then the charge is 2. The block of days 3 and 4 has lowest prefix -3, and 2 - 3 is below 0, so we go inside it.

**Why this example?** It shows one block skipped and one block opened.

### Brute force

Add the days one by one for each question: up to 400 million steps.

### Optimal

For a block, store its sum and its lowest prefix sum. With charge `c` at its start, the battery dies inside exactly when `c + low < 0`. Otherwise the charge after it is `c + sum`. Start at the leaf of day `l`, and move right over larger and larger safe blocks. At the first unsafe block go down: if the left child is safe, add its sum and go right, else go left. The leaf reached is the day. A block's lowest prefix is the smaller of the left one and the left sum plus the right one.

## Writing The Solution

Read the input, call `darkDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inverter-battery-first-dark-da-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: binary searching on the total from day `l`. A later gain can hide an earlier dark day.

**To find the first failure of a running total, keep sum and lowest prefix, and descend.**
