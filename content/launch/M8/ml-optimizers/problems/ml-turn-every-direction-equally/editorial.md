## Problem

**Turn the memory matrix into one whose directions have nearly equal strength, and use that as the step.**

```text
Input             Output
1                 0.20800000 1.00000000 1.00000000
2 3 1 1 1 1 0.9   1.00000000 0.05600000 1.00000000
1 1 1
1 1 1
3 0 0
0 4 0
```

The gradient has strengths 3 and 4. After the norm they are 0.6 and 0.8, after one round 0.792 and 0.944, already much closer to each other.

## Understand The Problem

- The strengths are the singular values of the matrix.
- The number of rounds is fixed, so weak directions may still be well under 1.
- The step's size no longer depends on the size of the gradient.

> **Note:** Real trainers use the same idea with a tuned polynomial and a handful of rounds, because matrix products are what the hardware does best.

## Coming Up With The Solution

### Example 1: a strength of 0.1

Rounds give 0.1, 0.1495, 0.2226, 0.3284, 0.4748, 0.6587, 0.8452. At first each round multiplies by about 1.5; near 1 it slows down and settles.

**Why this example?** It shows that a direction a hundred times too quiet needs many rounds, and that 1 is a resting point.

### Brute force

Do the matrix products with plain loops, or find all directions in every step and change the strengths by hand. The first is slow, the second does more work than needed.

### Optimal

In X X^T X the inner products of directions at right angles vanish, so what is left is the same sum with every strength cubed. A round is therefore 1.5 X - 0.5 X X^T X. Work it out as X (X^T X) for a tall matrix, where the square is 2 by 2, and as (X X^T) X for a wide one. The memory stays as it was.

## Writing The Solution

Read the input, call `equal_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · rounds · p q · min(p, q)) and the extra space is O(p q).

Common mistake: Always starting with X X^T. For 5,000 rows it has 25 million entries, built again in every round.

**An odd polynomial of a matrix changes its strengths and leaves its directions alone.**
