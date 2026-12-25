## Problem

**Count the stretches in which teas beat coffees by at least k.**

```text
Input   Output
5 1     9
TCTTC
```

In TCTTC the balance goes 0, 1, 0, 1, 2, 1, and nine pairs rise by 1 or more from the first point to the second.

## Understand The Problem

- A stretch is given by its first and last order.
- `S` changes nothing but still makes different stretches.
- `k = 0` means teas are not fewer than coffees.

> **Note:** The lead of a stretch is the balance after it minus the balance before it.

## Coming Up With The Solution

### Example 1: a fall and a rise

Take CTT with k = 1. Balances are 0, -1, 0, 1. After order 1 nothing earlier is at or below -2. After order 2 the balance -1 lies 1 above it, so 1 stretch. After order 3, all three earlier balances 0, -1, 0 are at most 0, so 3 stretches. Total 4.

**Why this example?** The first coffee lowers the balance, and later teas count from that low point.

### Brute force

Extend a stretch from every start. With 200000 orders that is about 20 billion steps.

### Optimal

Keep `p`, teas minus coffees so far, and count how often each value appeared. Also keep `low`, the number of earlier values at most `p - k`. When `p` rises by 1, the line rises and one new value joins `low`. When `p` falls, one value leaves. Add `low` to the answer, then store the new `p`; when `k = 0` the stored value is itself on the line, so `low` grows by 1.

## Writing The Solution

Read the input, call `teaStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-tea-ahead-of-coffee-st-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using two pointers. The lead can fall when a stretch grows, so windows do not work.

**When a value moves by one step at a time, a count below a moving line costs O(1) to keep.**
