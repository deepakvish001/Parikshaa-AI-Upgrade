## Problem

**Find the earliest day by which all features can be live, with daily testing hours that repeat weekly and an order rule.**

```text
Input           Output
3 1             2
5 5 5 5 5 0 0
3 2 4
1 3
```

Features 1 and 2 need 5 hours and fit on day 1. Feature 3 needs 4 more and goes to day 2.

## Understand The Problem

- A feature is never split between two days.
- A needed feature may go live on the same day, just earlier.
- Some days have 0 hours, and a big feature may wait for several days.

> **Note:** Choosing an order is enough: for a fixed order, putting each feature on the first day where it fits is best.

## Coming Up With The Solution

### Example 1: a short week

Days have 7, 4, 7 hours and features need 4, 3, 3 and 4 hours. Day 1 takes 4 and 3. Day 2 takes 3. Day 3 takes the last 4. A plan taking 4 on day 1 alone would end later.

**Why this example?** The unused hours of a day are lost, so which features share a day matters.

### Brute force

Try all valid orders and pack each one day by day. With 18 features this is about 18! orders.

### Optimal

After releasing a set of features, a plan with a smaller last day is better, and on the same day fewer used hours is better, because anything the other plan can do next, this one can do too. So keep one pair per set. From each set add any feature whose needed features are inside it. If it fits in the remaining hours, stay on the day; else move to the next day that has at least that many hours.

## Writing The Solution

Read the input, call `releaseDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-feature-live-weekly-test-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: keeping only the day, or filling each day greedily with the biggest feature.

**When only the last day is open, (day, used) is all a set has to remember.**
