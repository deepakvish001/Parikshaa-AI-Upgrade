## Problem

**Sell as many lots as possible on one scale while every regular lot is sold.**

```text
Input     Output
4         3
4 2 3 2
4 5 6 9
0 0 1 0
```

After the first two lots the total is 6, past the cut-off 5, so the 4 minute lot goes. Lots 3 and 4 then fit.

## Understand The Problem

- A set of lots fits exactly when it fits in cut-off order.
- A regular lot can never be dropped, an optional one can.
- The answer counts every sold lot.

> **Note:** You never need to undo a drop: a dropped lot stays out.

## Coming Up With The Solution

### Example 1: a regular lot pushes two out

Take three optional lots of 3 minutes with cut-off 9, then a regular lot of 7 minutes with cut-off 10. The first three fill 9 minutes. The regular lot makes 16. Dropping one optional lot gives 13, a second gives 10. Now it fits, with 2 lots sold.

**Why this example?** It shows that one arrival may force more than one drop.

### Brute force

Checking every set of optional lots takes 2^n sets, hopeless for 40000 lots.

### Optimal

Go by cut-off and take each lot. If the total minutes pass the current cut-off, some taken lot must go. Dropping the longest optional lot removes the most minutes and costs exactly one sale, so it leaves the most room for later lots. Keep the optional lots in a max-heap. If the total is still too large and the heap is empty, only regular lots remain, so the answer is -1.

## Writing The Solution

Read the input, call `mostSold`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:regular-farmers-lots-come-firs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping regular lots first and then adding short optional lots one by one. A short lot with a bad cut-off can block two others.

**When time runs out, give up the longest thing you are allowed to give up.**
