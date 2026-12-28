## Problem

**Find the one wrong line of a tree builder that keeps cutting off tiny piles.**

```text
Input   Output
1       3
8 1 1   0 4.5 8 4
1 1     -1 0.0 4 3
2 0     -1 0.0 4 1
3 1
4 1
5 0
6 0
7 1
8 0
```

Cutting off loan 1 alone gives a pure child and a child with 3 of 7 bad. The given program scores that 0.245, but the drawn loan is nearly always in the mixed child: 0.429. The cut 4.5 has 0.375.

## Understand The Problem

- The statement's drawn loan lands in a child with a chance equal to the child's share of the loans.
- A leaf is decided before any question is scored.
- Ties go to the smaller feature, then the smaller threshold.

> **Note:** The broken tree still makes no error message and its training error falls. Only its shape, many leaves of one loan, gives it away.

## Coming Up With The Solution

### Example 1: ten loans

Ten loans, 5 bad. Question A cuts off one bad loan: impurities 0 and 2 · 4/9 · 5/9 = 0.494. Question B makes 5 and 5 with one wrong in each: 0.32 and 0.32. The plain average prefers A (0.247). The expected value is 0.444 for A and 0.32 for B, so B wins.

**Why this example?** Both scores use the same two impurities; only the weights turn the choice round.

### Brute force

Score each threshold by adding the impurity of its child for every loan. That is the definition itself, but it takes about n steps a threshold: 36 million for one feature at the root.

### Optimal

The sum over loans has only two different values in it, so it is $n_L G_L + n_R G_R$, divided by $n$. In the program both counts are there already as columns. Replace the average of the two impurities by this weighted one and leave the rest.

## Writing The Solution

Read the input, call `build_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nodes · p · n log n) and the extra space is O(n · p).

Common mistake: Forbidding small sides instead. The tiny leaves are gone, but the score is still wrong and picks lopsided cuts just above the limit.

**A child speaks for its rows, so it gets as many votes as it has rows.**
