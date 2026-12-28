## Problem

**Give every bill the newest price of its item among those already typed on the day of the bill.**

```text
Input      Output
1          -1 40 47 47 -1
3 5 -1
5 1 1 40
5 4 9 52
5 6 7 47
5 0
5 5
5 8
5 9
6 9
```

Day 5 sees only the price 40. The price 47 is typed on day 7 and stays the best even after 52 is typed on day 9, because 52 has an earlier start.

## Understand The Problem

- `typed` decides whether a row can be seen; `start` decides which visible row is best.
- A row typed on the day of the bill can be seen.
- An item without a row, or with rows typed only later, gives `default`.

> **Note:** Many real tables keep only `start`, and then nobody can say what was known when.

## Coming Up With The Solution

### Example 1: a late clerk

One item: A (start 2, typed 3, Rs 10), B (start 5, typed 9, Rs 14), C (start 6, typed 7, Rs 12). In typed order they come A, C, B. The best so far is A, then C, and still C when B arrives. A bill on day 8 finds C as the last visible row: Rs 12. A bill on day 10 finds B there, but the best so far is C: Rs 12.

**Why this example?** The last typed row and the best row are different here.

### Brute force

Read the whole table for each bill. With 20,000 rows and 20,000 bills that is 400 million checks in a Python loop.

### Optimal

Rank the rows by the rule of step 2. Sort them by item, then by `typed`, and carry the largest rank forward. Adding item code times `n` to the rank makes every item start above the one before it, so one running maximum is enough. For a bill, a binary search on item and day finds the last visible row, and the maximum stored there names the answer.

## Writing The Solution

Read the input, call `known_prices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Joining on `start`. The training column looks better than anything the counter ever had, and the model fails when it goes to work.

**Ask when a fact was written down, not when it was true.**
