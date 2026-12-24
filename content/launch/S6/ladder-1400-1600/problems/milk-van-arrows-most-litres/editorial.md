## Problem

**Pick the start whose trip collects the most litres.**

```text
Input     Output
4         1 15
2 3 2 3
5 4 6 1
```

Villages 2 and 3 form a loop with 4 + 6 = 10 litres. Village 1 adds its 5 litres before entering it, giving 15.

## Understand The Problem

- `nxt[i]` is the single road out of village `i`.
- The trip stops before a village would be visited a second time.
- The total can reach 50000 billion, so it needs 64 bits.

> **Note:** Every trip is a path that ends by closing a loop.

## Coming Up With The Solution

### Example 1: a short tail into a loop of two

Take next villages 2, 3, 2 with litres 1, 20, 30. Villages 2 and 3 form the loop, so both collect 50. Village 1 collects its own 1 and then what village 2 collects, 51. The best start is village 1.

**Why this example?** It shows that the loop is filled first and the tail is built from it.

### Brute force

Drive the trip from each village and add the litres. With one long road of 50000 villages this takes about 2.5 billion steps.

### Optimal

A village on a loop collects exactly the loop. A village outside the loop never comes back, so it collects its own milk plus everything its next village collects. Find the outside villages by repeatedly removing villages with no incoming road, and keep the removal order. What remains are loops; give each the sum of its loop. Then handle removed villages from last to first, so that the next village is always ready. Finally take the first largest total.

## Writing The Solution

Read the input, call `bestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:milk-van-arrows-most-litres-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: saving a value for a loop village as soon as the recursion returns to it. The part of the loop seen later is then missing.

**Solve the loops first, then the tails backwards.**
