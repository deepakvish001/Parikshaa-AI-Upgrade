## Problem

**Learn a row of numbers for each person and tool from loan counts, by solving one side exactly while the other stays fixed.**

```text
Input           Output
1               3.681808
2 2 1 2 1 1 1   0.600000
0 0 2           0.500000
1 1 1           0.772532
1               0.537634
1
```

Person 0 has trust 3 for the borrowed tool and 1 for the other, which gives 5p = 3; the tools are then solved from the new values 0.6 and 0.5.

## Understand The Problem

- `times` changes the trust, never the wish, which is only 0 or 1.
- Pairs without a loan are part of the loss, with trust 1.
- $\lambda$ is added once per row, however many loans it has.

> **Note:** The full problem is not convex, but each half is, so the loss can never rise from one half to the next.

## Coming Up With The Solution

### Example 1: one tool more

One person, tools with $q$ = 1 and 2, only the second borrowed once, alpha 1, lambda 1. The left side is 1 + 4 + 1 = 6 plus the extra 1 · 4 = 10. The right side is 2 · 2 = 4. So p = 0.4, and the guesses are 0.4 and 0.8.

**Why this example?** It shows the shared 5, the penalty and the extra trust as three separate parts.

### Brute force

Sum over all tools for every person. With 3000 people, 2000 tools and 36 products each that is over 200 million steps per half.

### Optimal

Write $c = 1 + \alpha r$. The part with 1 is the same $Q^\top Q$ for all, computed once. Sort the loans by person, and for each person add only the borrowed tools' extra part and solve. The loss uses the same idea: the sum of all squared guesses is the sum of $(P^\top P) \odot (Q^\top Q)$, then only borrowed pairs are corrected.

## Writing The Solution

Read the input, call `learn_from_loans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sweeps * (m f^2 + (people + tools) f^3)) and the extra space is O(m + (people + tools) f).

Common mistake: Dropping the pairs without a loan. Then a guess of 1 everywhere is nearly perfect and nothing is learnt.

**What is equal for everybody should be computed once.**
