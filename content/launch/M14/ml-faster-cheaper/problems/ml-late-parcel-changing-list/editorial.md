## Problem

**Keep a penalised linear model exact while trips join, leave and are corrected, and answer guesses at any moment.**

```text
Input       Output
1           2.400000 0.200000
1 1.0 7     6.000000 1.500000
add 6.0 2   5.000000 2.000000
ask 1
add 0.0 1
ask 3
remove 1
fix 2 5.0
ask 2
```

With one number per trip, `A` and `b` are plain numbers. They go 5 and 12, then 6 and 12, then 2 and 0, then 2 and 5. Each answer is `b / A` times the asked x, with x squared over `A` beside it.

## Understand The Problem

- The hours to take off at a removal are the corrected ones.
- The strangeness does not depend on any hours, only on the rows.
- The penalty keeps $1 - x \cdot u$ above 0, so a removal never divides by 0.

> **Note:** Rounding errors pile up slowly. In a program that runs for months, learn from the whole list once in a while.

## Coming Up With The Solution

### Example 1: one number again

`A` = 5, so the inverse is 0.2. A trip x = 1 joins: u = 0.2, and 0.2 - 0.04 / 1.2 = 0.1667, which is 1/6. It leaves: u = 1/6, and 1/6 + (1/36) / (5/6) = 0.2 again.

**Why this example?** Here the true inverse is plain to see, so both signs can be checked.

### Brute force

At each question build `A` from all trips and solve. With 900 numbers one solve takes some 500 million steps, and there can be 280 questions: more than 10^11 steps.

### Optimal

Look for the new inverse as $A^{-1} - c \, u u^\top$ with $u = A^{-1} x$. Multiplying by $A + x x^\top$ must give $I$, and this leaves $c = 1 / (1 + x \cdot u)$. A removal is the same with $-x x^\top$. Each needs one product and one outer product, $d^2$ steps. A question is $u \cdot b$ and $u \cdot x$.

## Writing The Solution

Make one `LiveModel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^2) for every event and the extra space is O(d^2 + n d).

Common mistake: Turning the sign in front but not the one under the line at a removal. Joining and leaving must cancel exactly, which is a good test.

**When little changes in the data, change little in the model.**
