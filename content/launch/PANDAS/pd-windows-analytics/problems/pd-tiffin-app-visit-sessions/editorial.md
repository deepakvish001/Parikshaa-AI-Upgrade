## Problem

**Cut each user's events into visits and report the number of visits, the paid ones and the longest one.**

```text
Input          Output
1              asha 3 1 12
5 10
asha 30 view
asha 0 view
asha 10 cart
asha 12 pay
asha 13 view
```

The visit from 0 to 12 has a step of exactly 10 and stays whole. The pay at 12 closes it, and the long wait before 30 closes the next one.

## Understand The Problem

- Time order is per user, and rows of one minute keep their order.
- Two different things end a visit: a long wait and a payment.

> **Note:** the payment belongs to the visit it ends; the cut is at the event after it.

## Coming Up With The Solution

### Example 1: a quick return after paying

Take gap 5 and events view 1, pay 3, view 4, cart 9. The view at 1 starts visit one and the pay joins it. The view at 4 follows a pay, so it starts visit two. The cart at 9 is exactly 5 later and stays. There are 2 visits, 1 paid, and the longest is 5.

**Why this example?** both rules and the equal gap appear.

### Brute force

Walk every user's events with a small state: the first and last minute of the open visit and whether it is paid. It is correct and fast, but in pandas the same walk written with `iterrows` is slow.

### Optimal

Sort stably by user and minute. The start flag is true for a new user, a minute difference above the gap, or a previous action of `pay`. `cumsum` numbers the visits. Group by the number to get user, first, last and paid, then group those visits by user for the count, the sum of paid and the maximum length.

## Writing The Solution

Read the input, call `visit_summary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting with the action as a third key, which quietly moves a payment to another place inside its minute.

**One flag per start, one cumsum, two groupings.**
