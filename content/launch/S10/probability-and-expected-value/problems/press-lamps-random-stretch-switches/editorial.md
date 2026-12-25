## Problem

**Find the expected number of blocks of lit lamps after k random range flips.**

```text
Input   Output
3 2 2   1
1 2
2 3
```

In sample 1 each of the four gaps is an edge with chance one half. That makes 2 edges on average, so 1 stretch.

## Understand The Problem

- A press is a random switch out of `m`, and presses are independent.
- A stretch is a block of lit lamps that cannot grow on either side.
- With `k = 0` everything stays off.

> **Note:** The number of stretches depends on neighbours together, so single-lamp chances are not enough.

## Coming Up With The Solution

### Example 1: one gap with two switches

Take m = 5 and a gap where 2 switches stop. The two lamps of that gap differ exactly when those 2 switches were pressed an odd number of times in total. Each press hits them with chance 2/5. With k = 1 the gap differs with chance 2/5, and the formula gives (1 − 1/5)/2 = 2/5.

**Why this example?** It shows that only the switches with an end at the gap matter. A switch covering both lamps flips both and changes nothing between them.

### Brute force

Store the chance of all 2^n lamp patterns. With 60000 lamps this is impossible.

### Optimal

Put an always-off lamp at both ends. Every stretch then has exactly 2 edges. By linearity the expected edges are the sum over the n+1 gaps. For a gap, let c be the switches with `left` just after it or `right` just before it. The chance of an odd number of hits is (1 − (1 − 2c/m)^k)/2. Sum these and divide by 2.

## Writing The Solution

Read the input, call `glowingStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:press-lamps-random-stretch-swi-run]]

The time complexity is O(n log k + m) and the extra space is O(n + m).

Common mistake: reducing k modulo the prime. Exponents repeat every 998244352, so use k as it is in fast power.

**When blocks are asked, count their edges, one gap at a time.**
