## Problem

**Count orders of a cranks (+1) and b sends (−k) from level s that never go below zero.**

```text
Input     Output
0 3 1 2   2
```

With one send of cost 2, two of the three cranks must come first, so it sits in slot 3 or 4.

## Understand The Problem

- The end level `e = s + a - k·b` does not depend on the order.
- If `e` is negative, no order works.
- The level may return to zero many times.

> **Note:** The morning charge can hide many low points, so the simple ballot formula is not enough.

## Coming Up With The Solution

### Example 1: a small day

Take s = 1, a = 4, b = 2 and k = 2. There are 15 orders. The first send needs 1 crank before it and the second needs 3. Counting gives 7 good orders. The other 8 run out of charge somewhere.

**Why this example?** It has a positive start, so the formula for an empty battery fails here.

### Brute force

Try every set of send slots and walk the battery. With half a million slots this cannot run.

### Optimal

Forwards, a bad moment can jump from 1 to 1 - k, so it can land on many levels. Read the day backwards from e. Now a crank lowers the level by one and a send raises it by k. A day is bad exactly when this reading reaches -1. Take the first time, after j sends. Then L = e + 1 + j(k + 1) slots have passed. By the cycle lemma, among the C(L, j) orders of these slots a fraction (e+1)/L reach -1 for the first time at the end. The other slots are free, in C(a+b-L, b-j) ways. Subtract the sum over j from C(a+b, b). L is at most a + b, and there are at most b + 1 values of j.

## Writing The Solution

Read the input, call `countDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-battery-never-runs-f-run]]

The time complexity is O(a + b) and the extra space is O(a + b).

Common mistake: splitting at the first bad moment in the forward direction, where the level below zero is not fixed.

**When one direction overshoots, read the path the other way, where falls are single steps.**
