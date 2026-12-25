## Problem

**Find the probability that two chits, one from each box, add up to exactly s.**

```text
Input   Output
4 9 4   1 12
```

The boxes give 4 · 9 = 36 pairs. Only (1,3), (2,2) and (3,1) add up to 4, so the probability is 3/36, which is 1/12 in lowest terms.

## Understand The Problem

- An outcome is a pair (first chit, second chit). All `a * b` pairs have the same chance.
- The totals do not have the same chance: a middle total is made by more pairs.
- A total below 2 or above `a + b` gives `0 1`.

> **Note:** Probability of equally likely outcomes is good outcomes divided by all outcomes.

## Coming Up With The Solution

### Example 1: two tiny boxes

Take boxes with 2 and 3 chits and the total 4. All pairs are (1,1), (1,2), (1,3), (2,1), (2,2), (2,3): six of them. The good ones are (1,3) and (2,2). So the probability is 2/6, which is 1/3.

**Why this example?** There are only four different totals here, 2 to 5, but the chance of 4 is not 1/4.

### Brute force

Try every pair and count those with total s. With boxes of 10^6 chits that is 10^12 pairs, far too slow.

### Optimal

Fix the first chit x. The second chit must be s − x. It exists only if 1 ≤ s − x ≤ b, and then it is one pair. So loop x from 1 to a and count the x that pass this test. Divide the count and a · b by their gcd. The product a · b reaches 10^12, so it needs a 64-bit type.

## Writing The Solution

Read the input, call `totalChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-chit-boxes-total-run]]

The time complexity is O(a) and the extra space is O(1).

Common mistake: treating the totals as equally likely and answering 1 out of the number of totals.

**First decide what the equally likely outcomes are, then count.**
