## Problem

**Turn the wheels of a range by k and report the digit total of a range.**

```text
Input      Output
4 5        20
3 8 9 0    9
2 1 4      1
1 2 4 3
2 1 4
1 1 1 17
2 1 2
```

3, 8, 9, 0 give 20. Adding 3 to meters 2 to 4 gives 3, 1, 2, 3, which is 9. Meter 1 then moves by 17 to 0, so meters 1 and 2 give 1.

## Understand The Problem

- Only the last digit of a meter matters.
- A very large `k` acts like `k % 10`.
- Questions see all earlier events.

> **Note:** The sum itself cannot be updated, because you do not know how many wheels pass 9.

## Coming Up With The Solution

### Example 1: three wheels

Take wheels 7, 2, 7. The counts are: digit 7 twice, digit 2 once, so the total is 16. Turn all by 5: the counts move to digit 2 twice and digit 7 once, and the total is 11.

**Why this example?** It shows that the ten counts move as whole packets, without looking at single wheels.

### Brute force

Turn and add one wheel at a time. That is about 3 billion steps at the largest size.

### Optimal

A segment tree node keeps the number of wheels on each of the ten digits. Adding k moves count d to d + k mod 10, so the node is updated in ten steps. The node also keeps a pending shift; two shifts add mod 10. A question adds d times count[d] over the nodes it covers.

## Writing The Solution

Read the input, call `dialSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meter-last-wheel-digit-total-run]]

The time complexity is O(10 · (n + q log n)) and the extra space is O(10 n).

Common mistake: overwriting the pending shift with the new k. A node may get several turns before anyone visits its children.

**When the values are tiny, keep their counts and let the lazy tag move the counts.**
