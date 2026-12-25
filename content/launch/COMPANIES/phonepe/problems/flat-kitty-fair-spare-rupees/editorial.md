## Problem

**Keep a shared expense account and answer each command, including cancellations.**

```text
Input                             Output
8                                 OK
ADD asha                          OK
ADD bala                          OK
ADD chand                         BILL 1 34 33 33
BILL asha 100 3 asha bala chand   BILL 2 16 17 17
BILL bala 50 3 asha bala chand    50
BALANCE asha                      chand 50
TOP                               OK
PAY chand asha 20
```

In the first bill of 100 for three people each share is 33 and 1 rupee is spare, so asha gets 34. In the second bill of 50 two rupees are spare, and they go to bala and chand, who have carried none.

## Understand The Problem

- A positive balance means money is coming to you; negative means you owe.
- The spare rupee rule depends on history, so it is part of the state.
- A cancelled bill must leave no trace, not even in the spare counts.

> **Note:** Failed commands change nothing and use no id.

## Coming Up With The Solution

### Example 1: a cancel that changes who pays the spare rupee

Take members p and r and a bill of 7 split between them. p joined first, so p pays 4 and r pays 3, and p has carried 1. A second bill of 7 gives r the spare rupee. Now cancel the first bill: p has carried 0 and r 1, so a third bill of 7 again charges p 4.

**Why this example?** It shows that cancel must restore the counter as well as the money.

### Brute force

Keep the list of all bills and payments and rebuild a balance from the start whenever asked. With 30000 commands this is hundreds of millions of steps.

### Optimal

Store for each member a balance and a spare count. For a bill, sort the listed people by (spare count, joining number) and give the first `amount mod k` of them one extra rupee. Save who got what inside the bill. Cancelling reverses exactly those numbers, so nothing has to be recomputed. TOP scans at most 100 members.

## Writing The Solution

Read the input, call `runKitty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flat-kitty-fair-spare-rupees-run]]

The time complexity is O(q · M), M ≤ 100 members and the extra space is O(q · k).

Common mistake: recomputing shares during a cancel. The counters have changed since, so the recomputed shares differ; use the saved ones.

**To make something undoable, save what it did, not what you would do now.**
