## Problem

**Accept offers so that every day's number of running jobs is within its limits and the profit is largest.**

```text
Input    Output
3 4      7
1 1 1
1 2 1
1 3 5
1 1 4
3 3 4
2 2 -1
```

Day 2 must be busy. Two short paying offers plus the small loss beat the single long offer.

## Understand The Problem

- An offer covers whole days from `l` to `r`.
- A day has both a minimum and a maximum.
- Losses may be needed to reach a minimum.

> **Note:** The answer can be negative, which is different from impossible.

## Coming Up With The Solution

### Example 1: why greedy fails

Take offers on days 1-2 worth 7, days 3-4 worth 7 and days 2-3 worth 10, with one stand every day. The greedy takes 10 and nothing else fits. The two offers of 7 give 14.

**Why this example?** It shows that an early choice must be reversible, which is what a flow does.

### Brute force

Try every set of offers. With 300 offers that is 2 to the power 300 sets.

### Optimal

Let n identical units move from before day 1 to after day T. In each day a unit may wait on the day edge, or it jumps from l to r by taking an offer, which costs −v and has capacity 1. On any day, the units that are not waiting are exactly the running offers. So the waiting units on day d lie between n − hi and n − lo. Lower bounds become supplies and demands. All edges point forward in time, so first potentials come from one pass. Then send cheapest paths until every supply is used; if one cannot be, the answer is impossible.

## Writing The Solution

Read the input, call `bestIncome`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-engine-firings-to-book-run]]

The time complexity is O(F · (T + n) log T), F is about n + the changes of the limits and the extra space is O(T + n).

Common mistake: Stopping when the next path is no longer profitable. The supplies must all be filled, even at a loss.

**Limits on every point of a timeline turn into capacities on a line, and intervals into jump edges.**
