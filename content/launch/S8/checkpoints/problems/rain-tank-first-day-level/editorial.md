## Problem

**For each x, find the first day whose running balance is at least x.**

```text
Input       Output
4 3         1 3 -1
5 -3 7 -8
4 6 10
```

The balances are 5, 2, 9 and 1. So 4 is first met on day 1 and 6 on day 3. No day has 10 or more.

## Understand The Problem

- The balance after a day includes that day's change.
- Only the first day that reaches x matters.
- Questions are independent and come in any order.

> **Note:** The balance can be negative, but every question is at least 1.

## Coming Up With The Solution

### Example 1: a dip in the middle

Changes 3, -2, 4 give balances 3, 1, 5. The highest so far is 3, 3, 5. For x = 2 the answer is day 1. For x = 4 the first value of at least 4 is at day 3.

**Why this example?** The balance falls in the middle, but the highest value stays at 3.

### Brute force

For each question walk the days again. With 50000 of both that is 2.5 billion steps.

### Optimal

The first day whose balance reaches x is also the first day whose highest-so-far reaches x. The highest-so-far list never goes down, so it can be searched by halving. Build it once in a single pass, then each question takes about 16 steps.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rain-tank-first-day-level-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: binary searching the balance itself, which is not in order.

**When a list is not sorted, its running maximum is.**
