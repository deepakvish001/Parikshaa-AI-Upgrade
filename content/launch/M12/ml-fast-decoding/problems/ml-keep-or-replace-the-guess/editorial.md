## Problem

**Decide how many guesses survive and draw the one extra token that keeps the big model's chances exact.**

```text
Input           Output
1               1 1 0.500000
1 2 3
5 3 2
2 4 4
1 1 8
6 2 2
6 2 2
0 0
0.5000 0.4000
0.1000
```

The first guess passes with ratio 0.833, the second fails with 0.333, and token 1 comes from the leftover with chance 0.5.

## Understand The Problem

- A guess the big model likes more than the small one is always kept.
- The leftover belongs to the position that was refused, not to the last one.
- Every request ends with one new token, so a call never brings nothing.

> **Note:** Why it is honest: token j comes out as a kept guess with chance min(p, q), and through the leftover with exactly max(p - q, 0). Together that is p.

## Coming Up With The Solution

### Example 1: two words

p = 0.3, 0.7 and q = 0.6, 0.4. A guess of word 0 is kept with chance 0.5; word 1 is always kept. Word 0 comes out with 0.6 times 0.5 = 0.3, as p wants. The other 0.3 all goes to word 1: 0.4 + 0.3 = 0.7.

**Why this example?** With two words the whole proof fits in one line.

### Brute force

Go request by request with loops. It is right, but each step touches single numbers in plain Python.

### Optimal

Test all guesses at once. Add a closing column that always refuses; the first refusal in each row is then the number kept. Add a zero row to `Q`, so that p minus q is p itself when all are kept. Pick one row for each request, cut at zero, divide by the sum and find the first running sum above r.

## Writing The Solution

Read the input, call `check_guesses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B * k * V), all in array operations and the extra space is O(B * k * V).

Common mistake: Drawing from p after a refusal. The words the small model likes then get a second chance and come out too often.

**Keep the overlap of p and q, and draw the rest only from what p still lacks.**
