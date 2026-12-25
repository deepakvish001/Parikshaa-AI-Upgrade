## Problem

**Count the ordered pairs of keys where the first key can show the number of the second.**

```text
Input     Output
7 4       5
2 3 6 4
```

Keys 2 and 4 both show the codes 1, 2, 4, so they copy each other. Key 3 shows all six codes and copies the other three. Key 6 shows only 1 and 6 and copies nobody. That gives 5.

## Understand The Problem

- A key with number `a` can show exactly the powers of `a` modulo `p`, starting with 1.
- The pair is ordered: `(i, j)` and `(j, i)` are two different pairs.
- With one key there is no pair, so the answer is 0.

> **Note:** The number of presses before the screen returns to 1 is called the order of the key.

## Coming Up With The Solution

### Example 1: three circle lengths modulo 13

Take `p = 13` and keys 12, 3, 5. Their orders are 2, 3 and 4. Only 2 divides 4, so key 5 can copy key 12. No other order divides another, and the answer is 1.

**Why this example?** The orders 2 and 3 are smaller than 4, yet only one of them divides it. Being shorter is not enough.

### Brute force

List all codes of every key and test the others against them. One circle can have about 10^9 codes, so this is far too slow.

### Optimal

Modulo a prime the nonzero numbers are the powers of one generator, a cyclic group. A cyclic group has exactly one subgroup of each size that divides `p - 1`. So `b` is a power of `a` exactly when the order of `b` divides the order of `a`. We never need to know how many presses. Start each order at `p - 1` and remove prime factors while the power stays 1. Then group equal orders, and there are at most about 1344 groups.

## Writing The Solution

Read the input, call `countCopies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-keys-that-copy-other-run]]

The time complexity is O(√p + n · log² p + D²), D is the number of divisors of p - 1 and the extra space is O(n + D).

Common mistake: removing each prime only once. When a prime divides `p - 1` many times, it must be removed again and again.

**In a cyclic group, "can reach" is just divisibility of orders.**
