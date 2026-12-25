## Problem

**Find the best calling order in which nobody is overtaken more than k times.**

```text
Input       Output
5 2         3 4 1 2 5
2 3 9 8 7
```

The two most urgent early picks are patients 3 and 4. Each of those calls overtakes patients 1 and 2, which reaches the limit of 2, so they are next. Patient 5 comes last.

## Understand The Problem

- `u[i]` is the urgency; the number `i` is also the place in the arrival order.
- `k = 0` forces the arrival order.
- A call of an early patient overtakes nobody who came after them.

> **Note:** The limit is on how often a patient is passed by later ones, not on how far one patient jumps ahead.

## Coming Up With The Solution

### Example 1: a patient who keeps being passed

Take k = 1 and urgencies 1, 2, 3. The most urgent is patient 3, called first. Now patient 1 has one overtake, the limit, so patient 1 is called. Then patient 2 has one overtake too, and only patient 2 is left.

**Why this example?** Taking the best of the first k + 1 arrivals would call 2 and then 3, and overtake patient 1 twice.

### Brute force

Trying all orders is right for a handful of patients and impossible beyond that.

### Optimal

Choose calls one by one. Everyone who arrived before the earliest waiting patient j is already called. So after `t` calls, `t - j` of them (counting places from 0) were later arrivals that overtook j, and no other waiting patient has been overtaken more. If `t - j` equals `k`, only j can be called. Otherwise any waiting patient is safe, so take the most urgent from a heap, with the earlier arrival on ties.

## Writing The Solution

Read the input, call `callOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:triage-desk-call-order-with-pa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: limiting how far ahead a chosen patient may come, instead of counting how often the waiting ones are passed.

**When a limit can be broken, find the one element that is closest to breaking it.**
