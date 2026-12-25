## Problem

**Buy the cheapest set of multipliers whose products give every festival mark modulo a prime.**

```text
Input      Output
13 4 2     12
12 3 5 4
10 5 9 3
2 4
```

Gear 5 has order 4 and gear 4 has order 6. Their lcm is 12, so together they reach all 12 marks for a price of 12. No cheaper set does that.

## Understand The Problem

- The hand only multiplies, so the marks you can reach are all products of bought gear numbers.
- Every mark from 1 to p - 1 is a power of one primitive root, so these marks form one cycle of length p - 1.
- If all marks are 1, the answer is 0.

> **Note:** The order of the pulls does not matter, because multiplication can be done in any order.

## Coming Up With The Solution

### Example 1: needed lcm 30 modulo 31

Take p = 31, so p - 1 = 30. Gear 30 has order 2, gear 5 has order 3 and gear 2 has order 5, with prices 4, 6 and 9. A festival mark 3 has order 30. Each gear brings one of the primes 2, 3 and 5, so all three are needed: 4 + 6 + 9 = 19.

**Why this example?** No single gear is enough, yet the three small orders combine into the whole cycle.

### Brute force

Try every set of gears and walk over every mark it can reach. With 30000 gears there are far too many sets, and even one walk may visit a billion marks.

### Optimal

Write every mark as a power of a primitive root r. Multiplying marks adds exponents modulo p - 1, so the reachable set is the only subgroup whose size L is the lcm of the gear orders. It holds t exactly when the order of t divides L. So first find `need`, the lcm of the target orders. For each prime power q^e in `need`, a gear helps only if q^e divides its order, which one fast power tests. At most 9 primes exist, so keep the cheapest gear of each mask and solve a cover over masks. You never need the primitive root itself.

## Writing The Solution

Read the input, call `cheapestGears`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-clock-gears-festival-run]]

The time complexity is O(sqrt(p) + (n + m) · w · log p + 4^w), w ≤ 9 and the extra space is O(2^w).

Common mistake: counting a gear for a prime when its order holds only a smaller power of that prime.

**In a cycle, a set of generators is known by one number: the lcm of their orders.**
