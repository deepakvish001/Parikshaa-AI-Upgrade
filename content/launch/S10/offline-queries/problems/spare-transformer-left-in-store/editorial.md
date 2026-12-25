## Problem

**For each day and need, find the smallest present capacity that is at least the need.**

```text
Input          Output
4 3            25
25 63 16 100   25
5 3 9 2        -1
3 20
1 20
4 70
```

On day 3 the transformers sent on days 2 and 3 are gone. That leaves 25 (day 5) and 16 (day 9), so need 20 gets 25. On day 4 no capacity of 70 or more is left.

## Understand The Problem

- A transformer is present on a day only when `day < d_i`.
- Questions only look; they take nothing out.
- The output follows the input order, even if you work in another order.

> **Note:** Nothing says that the questions come in day order. But all of them are known before you print, so you may sort them.

## Coming Up With The Solution

### Example 1: three sizes leaving one by one

Take capacities 4, 6, 9 that leave on days 8, 3, 5, and need 5. On day 1 the answer is 6. On day 3, 6 has left, so position 1 points to 2 and the answer is 9. On day 5, 9 leaves too and the answer is -1.

**Why this example?** It shows that removals pile up, and a jump must pass several of them.

### Brute force

Scan all 30000 transformers for each of 30000 questions. That is 900 million checks.

### Optimal

Sort transformers by capacity and questions by day. Going forward in days, transformers are only removed. A removed position points to the next one. For a question, binary search the need, then follow the pointers to the first present position, shortening the path on the way.

## Writing The Solution

Read the input, call `spareSizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spare-transformer-left-in-stor-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n + q).

Common mistake: using `d_i < day` for "gone". The transformer is already out on day `d_i` itself.

**When questions change nothing, choose the order that makes updates one-way.**
