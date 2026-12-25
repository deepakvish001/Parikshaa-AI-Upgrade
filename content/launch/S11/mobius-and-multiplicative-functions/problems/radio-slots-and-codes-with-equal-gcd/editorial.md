## Problem

**Count the slot pairs whose gcd equals the gcd of their codes.**

```text
Input     Output
4         5
5 6 3 8
```

With codes 5 6 3 8 only slots 2 and 3 break the rule, so 5 of the 6 pairs count.

## Understand The Problem

- The two gcds must be equal, not just both 1.
- Slots are numbered from 1.
- The answer can reach about 1.25 · 10^9.

> **Note:** Comparing all pairs is about 1.25 · 10^9 pairs.

## Coming Up With The Solution

### Example 1: one layer

Take codes 3 4 5 8. For g = 2 the slots 2 and 4 take part: their halves are slot parts 1, 2 and code parts 2, 4. The slot parts are coprime but the code parts share 2, so this layer adds nothing. For g = 1 the pairs (1,2), (1,3), (1,4), (2,3), (3,4) are all good, so the answer is 5.

**Why this example?** It shows that both sides must be coprime inside a layer.

### Brute force

Test every pair with two gcds. It is too slow at 50000 slots.

### Optimal

A pair with common value g has both slots divisible by g and both codes divisible by g, and after dividing, both gcds equal 1. Write each coprimality as a sum of mu. For fixed g and d, the slots are the members whose reduced number is a multiple of d; among them count pairs with coprime reduced codes using a counter over the squarefree divisors e. Add mu(d) times that. The work is a harmonic sum over g and d.

## Writing The Solution

Read the input, call `countEchoPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-slots-and-codes-with-equ-run]]

The time complexity is O(n log² n + total divisor work) and the extra space is O(V log V).

Common mistake: Checking only one of the two coprimality conditions, or stopping at small g.

**Two coprimality conditions mean two Möbius sums, nested.**
