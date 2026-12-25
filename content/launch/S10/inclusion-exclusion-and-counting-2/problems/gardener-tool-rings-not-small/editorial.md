## Problem

**Count the ways to hand out tools so that every ring has at least L gardeners.**

```text
Input   Output
4 2     9
```

For 4 gardeners and L = 2, either all four form one ring, in 3! = 6 ways, or they form two pairs, in 3 ways. The total is 9.

## Understand The Problem

- Handing out the tools is a permutation of n.
- A ring is a cycle of that permutation.
- L = 1 allows everything, so the answer is n!.

> **Note:** L = 2 is the classic case where nobody gets his own tool.

## Coming Up With The Solution

### Example 1: five gardeners, rings of three or more

Take n = 5 and L = 3. Two rings would need at least 6 gardeners, so there is only one ring. One ring of 5 gardeners can be arranged in 4! = 24 ways.

**Why this example?** It shows that a large L leaves very few shapes.

### Brute force

Try all n! handouts and follow the rings. It stops working near n = 10.

### Optimal

Let f(m) count good handouts for m gardeners. Fix gardener 1 and let his ring have s ≥ L people: there are (m - 1)! / (m - s)! ways to build it, and f(m - s) ways for the others. Divide by m! and write g(m) = f(m) / m!. All the factorials cancel into g(m) = (g(0) + ... + g(m - L)) / m. Keep the sum as you go, and take inverses of 1 to n in one pass.

## Writing The Solution

Read the input, call `countSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gardener-tool-rings-not-small-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the derangement recurrence and only changing an index. Rings of length L need a new argument.

**Fix one person, choose his cycle, and divide by m! to get a prefix sum.**
