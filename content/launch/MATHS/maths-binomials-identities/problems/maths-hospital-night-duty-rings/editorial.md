## Problem

**Count the ways to pass `n` files so that every ring has at least `k` nurses.**

```text
Input   Output
3 3     2
3 4 5   6
        24
```

With k = 3 and at most 5 nurses only one ring can exist, so the answers are 2!, 3! and 4!.

## Understand The Problem

- A way of passing files is a permutation, and the rings are its cycles.
- `k = 2` forbids keeping your own file, the well known derangement case.
- If `n < k` there is no way.

> **Note:** The queries share one `k`, so one table answers them all.

## Coming Up With The Solution

### Example 1: two rings of equal size

Take n = 6 and k = 3. The ring of nurse 1 has size 3, 4, 5 or 6, but size 4 or 5 would leave 2 or 1 nurses, which cannot be placed. Size 6 gives 5! = 120 ways. Size 3 picks its 2 other members in order, 5 times 4 = 20, and the other 3 form a ring in 2 ways: 40. The total is 160.

**Why this example?** It is the first n where two rings appear, which shows why a(n-s) is needed.

### Brute force

Try all n! ways and measure every ring. It stops near n = 10.

### Optimal

Let a(n) be the answer, with a(0) = 1. Fix the ring of nurse 1 and let it have s nurses, s at least k. Its other members are chosen in order in (n-1)!/(n-s)! ways. The other n - s nurses follow the same rule. So a(n) is the sum over s. Put m = n - s: a(n) = (n-1)! times the sum of a(m)/m! for m from 0 to n-k. That sum only grows by one term at each n. Inverse factorials give the division.

## Writing The Solution

Read the input, call `countRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hospital-night-duty-ring-run]]

The time complexity is O(max n + q) and the extra space is O(max n).

Common mistake: using the derangement rule for any k, which only forbids the short rings it was built for.

**Fix the cycle of one element, then turn the inner sum into a running sum.**
