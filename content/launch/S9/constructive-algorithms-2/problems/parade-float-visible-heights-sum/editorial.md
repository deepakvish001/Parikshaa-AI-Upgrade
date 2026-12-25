## Problem

**Order the heights so that exactly `m` are seen and they add up to `k`, with the smallest order.**

```text
Input    Output
6 3 11   1 4 2 3 6 5
```

The seen heights are 1, 4 and 6. After 1 nothing smaller remains, after 4 come 2 and 3, and after 6 comes 5.

## Understand The Problem

- A child is seen only if taller than all children in front.
- The tallest child, `n`, is always seen.
- Among all good lines, the lexicographically smallest is asked.

> **Note:** `k` can be about 5 billion, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: five children, three seen

Take `n = 5`, `m = 3`, `k = 9`. Child 5 is seen, so two more heights must add to 4: only 1 and 3. The line is 1, then 3, then the hidden 2, then 5, then 4: `1 3 2 5 4`.

**Why this example?** It shows that once the seen set is fixed, the best line follows without any choice.

### Brute force

Try all orders from the smallest one and stop at the first that fits. There are n! orders, impossible beyond about 10 children.

### Optimal

Any set of `m` heights containing `n` can be the seen set: put them in increasing order and hide every other child behind a taller one. So we need `m − 1` different numbers below `n` with sum `k − n`. Their sum can be any value from `1 + ... + (m−1)` to the sum of the `m − 1` largest, so two checks decide `-1`. For the smallest set, start with `1..m−1` and raise the largest numbers first, each by at most `n − m`. For the smallest line, after each seen child write all smaller unused heights in increasing order.

## Writing The Solution

Read the input, call `floatLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parade-float-visible-heights-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: placing all seen children first. The line is valid but not the smallest one.

**Choose what is seen by its sum, then hide the rest as early and as small as possible.**
