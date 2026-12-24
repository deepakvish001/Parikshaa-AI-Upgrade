## Problem

**Find the money that surely finds the boat, with the best calling order.**

```text
Input   Output
3       5
3 1 4
```

The fees are 3, 1, 4. Calling boat 2 first splits the others into one boat on each side. The worst side is boat 3 at 4, so the total is 1 + 4 = 5. Starting with boat 1 or 3 costs more.

## Understand The Problem

- Every call is paid, including the last, successful one.
- The next call depends on the earlier answers.
- "Surely enough" means enough for the worst position of the buoy.

> **Note:** You choose the calls, but the buoy is where it hurts you the most.

## Coming Up With The Solution

### Example 1: a costly boat that must be avoided early

Take fees 2, 9, 2. Calling boat 2 first costs 9, then up to 2 more, for 11. Calling boat 1 first costs 2, then boats 2 and 3 remain. Calling boat 3 costs 2, and if needed boat 2 costs 9. The worst path is 2 + 2 + 9 = 13. So boat 2 first, with 11, is the best.

**Why this example?** It shows that neither the cheapest boat nor the costliest is always the right first call.

### Brute force

Draw every possible calling plan and find the dearest path of each. The number of plans grows like the Catalan numbers, hopeless for 250 boats.

### Optimal

Every answer leaves one unbroken range of numbers. For a range `i..j`, if you call `k` first you pay `f[k]`, and then the buoy is either on the left part or the right part. The worst case is `f[k]` plus the larger of the two costs. Take the smallest over all `k`, with empty ranges costing 0. Fill short ranges first.

## Writing The Solution

Read the input, call `worstFee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:harbour-radio-fee-worst-case-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: always calling the middle boat, as in plain binary search; unequal fees move the best point.

**When you choose and the answer is against you, take the minimum of maximums.**
