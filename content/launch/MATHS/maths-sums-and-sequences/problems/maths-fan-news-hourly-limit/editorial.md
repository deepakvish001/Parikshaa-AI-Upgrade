## Problem

**Find how many hours pass until at least n people know the result, when each hour adds the smaller of the known count and k.**

```text
Input    Output
3        6
20 1 4   5
26 3 5   3
8 1 8
```

In the first question 1 person becomes 2 and then 4. From then on each hour adds 4, so 16 more need 4 hours. That is 6 hours.

## Understand The Problem

- `s` people know at hour 0.
- Each hour adds `min(known, k)` new people.
- You need at least `n`, so a part-filled last hour counts.

> **Note:** n is up to 10^15 and k may be 1, so simulating every hour is impossible.

## Coming Up With The Solution

### Example 1: a small cap that bites

Take n = 30, s = 2, k = 6. The count goes 2, 4, 8 in 2 hours. Now it is at least 6, so each hour adds 6. There are 22 people left, and 22 / 6 rounds up to 4. The answer is 6.

**Why this example?** It shows the change from doubling to adding, and a last hour that is not full.

### Brute force

Add one hour at a time. With n = 10^15 and k = 1 that is 10^15 hours.

### Optimal

While the number is below k, every person tells one more, so the number doubles. Starting from at least 1, it needs at most 30 doublings to reach a k of 10^9. Once it is at least k, the cap decides and each hour adds exactly k. The rest is (n - known) divided by k, rounded up, which is (n - known + k - 1) // k. Check n inside the loop too, since it may be reached first.

## Writing The Solution

Read the input, call `hoursToTell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-fan-news-hourly-limit-run]]

The time complexity is O(t log k) and the extra space is O(1).

Common mistake: dividing without rounding up. Another is doubling on after n is already reached.

**Split a process into the doubling phase and the steady phase, and solve each with its own formula.**
