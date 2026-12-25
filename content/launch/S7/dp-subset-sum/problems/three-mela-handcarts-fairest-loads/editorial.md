## Problem

**Load all sacks on three carts so that the heaviest and lightest cart differ as little as possible.**

```text
Input       Output
5           3
8 7 6 5 3
```

For 8, 7, 6, 5 and 3 the best loads are 8, 10 and 11, a gap of 3.

## Understand The Problem

- Every sack must be loaded.
- A cart can be empty.
- Only the gap between the heaviest and lightest cart is printed.

> **Note:** Two groups needed one number. Three groups need two numbers, and the third follows from the total.

## Coming Up With The Solution

### Example 1: a case where filling the lightest cart first fails

Take sacks 5, 5, 4, 4, 3, 3, 3, total 27. Giving the next heaviest to the lightest cart ends with loads 11, 8 and 8, a gap of 3. But 5 + 4, 5 + 4 and 3 + 3 + 3 is 9, 9 and 9, a gap of 0.

**Why this example?** It shows that a greedy choice can lock the loads too early.

### Brute force

Three carts for each of 40 sacks gives 3^40 loadings.

### Optimal

Keep which pairs `(a, b)` of loads for the first two carts are possible. Start with `(0, 0)`. A sack of `x` kg either goes to the third cart, so the pair stays, or to the first, giving `(a + x, b)`, or to the second, giving `(a, b + x)`. After all sacks, the third load is the total minus `a` minus `b`. Check every possible pair and keep the smallest gap. The total is at most 1200, so the table has about 1.4 million places. A row of bits for each `a` makes it fast.

## Writing The Solution

Read the input, call `smallestSpread`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-mela-handcarts-fairest-l-run]]

The time complexity is O(n · S²), S is the total weight and the extra space is O(S²).

Common mistake: fixing one cart near a third of the total first, then splitting the rest.

**For three groups, track two loads and let the total give the third.**
