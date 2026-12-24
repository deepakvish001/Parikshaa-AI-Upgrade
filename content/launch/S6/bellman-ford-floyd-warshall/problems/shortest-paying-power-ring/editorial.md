## Problem

**Find the fewest trades that form a ring with a total cost below zero.**

```text
Input    Output
4 5      3
1 2 2
2 3 -4
3 1 1
3 4 1
4 1 -5
```

No ring has 1 or 2 trades. The ring 1, 2, 3 has 3 trades and costs -1, so the answer is 3.

## Understand The Problem

- A trade from a zone to itself is a ring of one trade.
- The total earning does not matter, only that it is below zero.
- A total of 0 does not count.

> **Note:** A shortest paying ring repeats no zone. If it did, it would split into two smaller rings, and one of them would pay.

## Coming Up With The Solution

### Example 1: a short ring against a rich one

Take zones 1, 2 with trades 3 and -4 between them, and a ring of 5 trades that earns 100. The pair totals -1 with 2 trades, so the answer is 2 although the other ring earns far more.

**Why this example?** It stops the habit of looking for the largest profit.

### Brute force

List every ring without repeated zones and keep the shortest with a negative total. The count of rings explodes.

### Optimal

Let T_L[i][j] be the cheapest chain of at most L trades. Put 0 on the diagonal of T_1, so staying put is allowed. Joining T_a and T_b by taking the minimum over a middle zone gives T_(a+b). Some ring of at most L trades pays exactly when T_L has a negative diagonal entry, and this stays true for larger L. Build T_1, T_2, T_4 and so on. Then add them from the largest down, keeping a join only if no diagonal turns negative. The answer is one more than the total kept, or -1 if that reaches n.

## Writing The Solution

Read the input, call `shortestRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-paying-power-ring-run]]

The time complexity is O(n³ log n) and the extra space is O(n² log n).

Common mistake: stopping at the first power of two that pays, which only gives a rough size.

**When a property is monotone in the number of steps, lift over doubled tables.**
