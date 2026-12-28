## Problem

**Find the chance that at least two of `n` players wrote the same number out of `d`, and 1 divided by that chance.**

```text
Input   Output
3       0.100000000 10.000000
2 10    0.280000000 3.571429
3 10    1.000000000 1.000000
5 4
```

With 3 players and 10 numbers, the second differs from the first with chance 0.9 and the third from both with 0.8. All differ with 0.72, so a match has chance 0.28, about one camp in 3.57.

## Understand The Problem

- Every number is equally likely and players do not look at each other.
- A match between any two players counts.
- With more players than numbers a match is certain.

> **Note:** The number of pairs grows like the square of `n`, so matches become common much earlier than people expect.

## Coming Up With The Solution

### Example 1: a street team

Take 4 players and 8 numbers. The chances to stay clear are 7/8, 6/8 and 5/8. Their product is 210/512 = 0.410. A match has chance 0.590, so about one camp in 1.7 has one.

**Why this example?** It shows that half the camps have a match although half the numbers stay unused.

### Brute force

Multiply exact fractions player by player. It is right, but with 200,000 players the whole numbers get millions of digits.

### Optimal

All different is easy: the player who comes after `i` used numbers is clear with chance `1 - i/d`. Add the logs of these chances with `log1p`, which is exact for tiny steps. Then `-expm1(sum)` is the match chance, without subtracting two nearly equal numbers.

## Writing The Solution

Read the input, call `shared_jersey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing `1 - product`. For `d` near $10^{15}$ the product rounds to a value next to 1 and the answer is noise.

**Count the opposite, and keep small differences small from start to end.**
