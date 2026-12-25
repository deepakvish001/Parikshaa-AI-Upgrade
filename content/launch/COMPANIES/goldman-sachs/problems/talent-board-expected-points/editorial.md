## Problem

**Find the expected sum of the scores written on a board of k places, over all random orders.**

```text
Input     Output
4 1       833333351
5 8 5 2
```

The 8 is always written. A 5 is written only if it comes first among the three scores that are at least 5, chance 1/3. The 2 has four such scores, chance 1/4.

## Understand The Problem

- A score is written at the moment the act performs, even if it is pushed off later.
- An equal score that came earlier stays ahead, so equal scores block each other.
- The answer is a fraction, given through the modular inverse.

> **Note:** When `k` is at least `n`, every score is written.

## Coming Up With The Solution

### Example 1: a board with two places

Take k = 2 and scores 9, 6, 3. For 9 only one act is as good, so it is surely written. For 6 there are two such acts and two places, so it is also sure. For 3 there are three such acts and two places, chance 2/3. The expectation is 9 + 6 + 2 = 17.

**Why this example?** It shows both cases of the minimum: fewer good acts than places, and more.

### Brute force

Try every order and count. There are n! orders, which is hopeless beyond about 10 acts.

### Optimal

The expected sum is the sum of the expected parts, even though the acts depend on each other. For one act, look only at the m acts with a score at least as large. Their relative order is uniform, so this act is equally likely to be 1st to mth among them. It is written when it is among the first k. So add `score * min(k, m) / m`. Sort to get every m, with the same m for equal scores, and precompute inverses of 1 to n.

## Writing The Solution

Read the input, call `expectedBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:talent-board-expected-points-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving equal scores different values of m, or using `k / m` when k is larger than m.

**Ask the chance for one item, then add.**
