## Problem

**Count the pairs that appear in at least one plan of smallest total.**

```text
Input   Output
3       5
1 2 9
2 3 9
9 9 1
```

Two plans tie at 5. Dancers 1 and 2 can swap dresses 1 and 2, giving four pairs, and dancer 3 always takes dress 3.

## Understand The Problem

- The question is about all best plans at once, not one of them.
- A pair with a small cost may still be in no best plan.
- The count lies between n and n squared.

> **Note:** The numbers u and v of the Hungarian method never exceed the cost of a pair, and their sum over all of them is the best total.

## Coming Up With The Solution

### Example 1: a round of three

Let the zero pairs be (1,1), (1,2), (2,2), (2,3), (3,3) and (3,1), with all others 9. One best plan is the diagonal. No two dancers can swap, but all three can pass dresses in a circle, which is also free. So all six zero pairs count.

**Why this example?** The change that keeps the total can involve many dancers at once.

### Brute force

Try all n factorial plans and collect the pairs of the best ones. This stops being possible around 10 dancers.

### Optimal

Solve one assignment and keep u and v. A plan is best exactly when all its pairs are tight, cost = u + v. Draw an arrow from dancer i to the dancer who holds a tight dress of i. A tight pair is in a best plan when those dancers can pass dresses in a circle, that is when the holder can reach i along arrows. Search from each dancer and count. Total time is O(n³).

## Writing The Solution

Read the input, call `fittingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fittings-that-fit-some-cheapes-run]]

The time complexity is O(n³) and the extra space is O(n²).

Common mistake: counting every tight pair, or testing only swaps of two dancers.

**Potentials describe all optimal assignments at once, and cycles of tight edges move between them.**
