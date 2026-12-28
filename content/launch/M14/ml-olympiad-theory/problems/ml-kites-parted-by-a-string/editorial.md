## Problem

**Count the labelings of n points that a flat cut through g fixed points can make, and find how many points keep their share at least q.**

```text
Input       Output
2           2.079441542 1.000000000 6
3 2 0 0.5   2.302585093 0.312500000 4
5 2 1 0.5
```

Around one post the string meets each of 5 kites twice in a full turn, and each meeting changes the parting, so 10 partings exist.

## Understand The Problem

- Only the free directions F = d + 1 - g matter.
- Up to F kites every parting can be made, so the share is 1.
- The share is never larger with one more kite, so the last good number is well defined.

> **Note:** This is the capacity of a perceptron: about two examples for each free parameter. Below that a random labeling can usually be learnt by heart, above it hardly ever, so a good fit begins to mean something.

## Coming Up With The Solution

### Example 1: a line

On a line with no post F = 2. Kites give 2, 4, 6, 8 partings for n = 1, 2, 3, 4, and the shares are 1, 1, 0.75, 0.5. With q = 0.5 the answer is 4 = 2F.

**Why this example?** On a line one sees it directly: n + 1 places for the cut, two colourings, and the two one-coloured partings met twice: 2(n + 1) - 2 = 2n.

### Brute force

Fill the table C(n, F) from the rule below with long whole numbers. A million kites and 100,000 directions are far out of reach.

### Optimal

Add a kite. Each old parting stays, and it splits in two when a cut making it can also touch the new kite; such cuts have one more post. So C(n + 1, F) = C(n, F) + C(n, F - 1), with C(1, F) = 2. This gives twice the sum of binomials (n - 1, k) for k below F. Divided by 2^n it is the chance of at most F - 1 heads in n - 1 tosses. Sum from the largest term with neighbour ratios, take the other tail if F is past the middle, and halve on n.

## Writing The Solution

Read the input, call `count_partings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d log d) and the extra space is O(d).

Common mistake: Forgetting that the first kite uses one toss: with n in place of n - 1 the half point moves away from 2F.

**Every fixed point costs one direction, and two points a direction is where memory runs out.**
