## Problem

**Find the average number of rope pulls until the pump starts.**

```text
Input           Output
5               858490148
10 20 50 0 25
```

The chance of even reaching each of the first four pulls is 1, 0.9, 0.72 and 0.36. Pull 4 never works, so pull 5 is also reached with 0.36, and from there 4 pulls are needed on average. The total is 221/50.

## Understand The Problem

- `a[i]` is a percent, so the chance of failure is (100 − a[i]) / 100.
- The list stops at n but the pulls do not: a[n] repeats.
- A chance of 0 is allowed before the last pull.

> **Note:** The answer is a fraction, so it is printed modulo the prime 998244353, where division means multiplying by an inverse.

## Coming Up With The Solution

### Example 1: a weak first pull

Take chances 50 and 20. Pull 1 always happens. Pull 2 is reached with chance 0.5, and from there each pull works with chance 0.2, so 5 pulls are needed on average. The total is 1 + 0.5 × 5 = 3.5.

**Why this example?** It has just one changing step and then the repeating part, so both ideas are visible.

### Brute force

Adding k times the chance of stopping at k, with exact fractions, is correct, but the fractions grow huge. Recomputing the product of failures for every k costs about 5 billion steps.

### Optimal

Let I(k) be 1 if pull k happens. The number of pulls is I(1) + I(2) + ..., so its expectation is the sum of P(pull k happens). Pull k happens exactly when the first k − 1 pulls all failed, a product of their failure chances. Keep that product while walking k from 1 to n − 1 and add it each time. Once pull n is reached, every pull works with the same chance p. The wait W then satisfies W = 1 + (1 − p) · W, because after a failure we are in the same position again. So W = 1/p. Add (chance to reach pull n) × 100 / a[n].

## Writing The Solution

Read the input, call `expectedPulls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-old-pump-expected-pulls-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: Treating pull n as the final try, although its chance repeats for ever.

**Expected waiting time is the sum of the chances of still waiting.**
