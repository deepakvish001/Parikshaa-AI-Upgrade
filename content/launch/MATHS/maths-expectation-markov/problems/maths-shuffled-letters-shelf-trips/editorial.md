## Problem

**Find the average number of walks over all orders of the letters.**

```text
Input     Output
4         7 2
5 9 5 7
```

The letters are for villages 5, 9, 5 and 7. Out of the 6 pairs of letters, only the pair of village 5 is equal, so two neighbours differ with chance 5/6. The answer is 1 + 3 · 5/6 = 7/2.

## Understand The Problem

- A walk happens at the first letter and at every change of village.
- Letters of the same village are still separate letters in the orders.
- The answer depends only on how many letters each village has.

> **Note:** This average is rarely a whole number, so it is printed as a reduced fraction.

## Coming Up With The Solution

### Example 1: two villages, three letters

Take villages 1, 1, 2. The three places for the 2 are equally likely: orders 211, 121 and 112 give 2, 3 and 2 walks. The average is 7/3. The formula gives (3 + 9 − 5) / 3 = 7/3 too.

**Why this example?** It is small enough to list every order, and it has both a repeated village and a lonely one.

### Brute force

Listing all orders and counting walks is correct but takes n! orders. Even 15 letters are far too many, and we have up to 100000.

### Optimal

Let X(i) be 1 if a walk happens at position i and 0 otherwise. The walks are X(1) + ... + X(n), and the expectation of a sum is the sum of expectations, even when the markers depend on each other. X(1) is always 1. For i > 1 the two letters at positions i − 1 and i are a uniformly random ordered pair of different letters. There are n(n − 1) such pairs, and a village with c letters gives c(c − 1) equal ones. So the chance to differ is (n² − S) / (n(n − 1)), where S is the sum of c². Multiplying by n − 1 and adding 1 gives (n + n² − S) / n. Sort the codes to find the group sizes.

## Writing The Solution

Read the input, call `shelfTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shuffled-letters-shelf-t-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using 1 − S/n² for the chance allows the same letter to be next to itself. Also n² reaches 10^10, so it needs 64 bits.

**For an expected count, add one small yes-or-no marker for each place.**
