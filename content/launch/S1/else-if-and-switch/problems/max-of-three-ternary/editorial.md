## Problem

**3 whole numbers `a`, `b` and `c`, each from -10^9 to 10^9. Print the largest of them, using the ternary operator `? :`.**

```text
Input:  7 -2 15
Output: 15
```

Finding the largest of 3 numbers is a tiny problem, and that is exactly why it is useful here. The ternary operator picks one of 2 values in a single expression, so the job is to turn "the largest of 3" into "the larger of 2", twice. On the way you meet the most common ternary bug: a chain of `? :` that looks right, reads well, and quietly forgets one of the cases.

## Understand The Problem

**Input.** One line with 3 whole numbers `a b c`. The starter has already read them into `int` variables, since every value fits in 32 bits.

- Can the numbers be negative? **Yes.** In `-40 -12 -75`, the largest is -12, not 0.
- Can 2 numbers be equal? **Yes.** In `8 8 2` the largest is 8. If 2 numbers tie for the top, it does not matter which one you pick: you print the same number.
- Does the position matter? **No.** The largest can be first, second or third, and the code must handle all 3.

**Output.** One whole number, the largest of the 3.

**Process.** Keep a "best so far". Compare it with each number in turn and keep the bigger one.

> **Note:** The ternary operator is `condition ? valueIfTrue : valueIfFalse`. It is an expression, so it gives a value you can store: `int m = (a > b) ? a : b;`. In Python the same idea is written `m = a if a > b else b`.

## Coming Up With The Solution

**Example 1:** `7 -2 15` → `15`

Why this example? It is the first sample. The first number beats the second, but the third beats them both. This is the case that the chained ternary `a > b ? a : b > c ? b : c` gets wrong: since `a > b` is true, it returns `a`, which is 7, and never looks at `c`.

**Example 2:** `-40 -12 -75` → `-12`

Why this example? It is the second sample. All 3 numbers are negative. Code that starts its "best so far" at 0 never replaces it, because no number is bigger than 0, and it prints 0.

**Example 3:** `9 3 5` → `9`

Why this example? The first number is the largest, and the second is smaller than the third. Code that does step 1 right, but then compares `b` with `c` in step 2 instead of the step-1 result with `c`, prints 5.

**Example 4:** `8 8 2` → `8`

Why this example? It is a tie at the top. `a > b` is false, so the first step picks `b`, which is also 8. With `>=` it would pick `a`. Both are 8, so both are right. Ties never change the printed value.

**Observations.**

- The largest of 3 is the larger of (the larger of `a` and `b`) and `c`.
- Each step is one ternary: `m = (a > b) ? a : b;`, then `m = (m > c) ? m : c;`.
- The second step must use `m`, the winner so far, not `a` or `b` again.
- The "best so far" must start as one of the real numbers, never as 0.

### Brute force

Check each number against the other 2. A number is the largest if it is at least as big as both others:

```text
READ a, b, c
IF a >= b AND a >= c: PRINT a
ELSE IF b >= a AND b >= c: PRINT b
ELSE: PRINT c
```

This is the definition of "largest" written out, so it is easy to trust. But it does 4 comparisons where 2 are enough, and with 4 or 5 numbers it would grow very fast: each number must be checked against all the others.

### Optimal

```text
READ a, b, c
m ← (a > b) ? a : b      // the larger of a and b
m ← (m > c) ? m : c      // the larger of that and c
PRINT m
```

2 comparisons, and each line does one small, clear thing. You can also nest it into one expression: `(a > b) ? (a > c ? a : c) : (b > c ? b : c)`. The brackets show the structure: first decide between `a` and `b`, then compare the winner with `c`. Both forms are correct; the 2-step form is easier to read and to check.

**A wrong turn: the flat chain.** `a > b ? a : b > c ? b : c` looks like a neat one-liner. The computer reads it as `a > b ? a : (b > c ? b : c)`. So when `a > b`, the answer is `a` straight away, and `c` is never compared. For `7 -2 15` it prints 7. The chain only checks `c` against `b`, never against `a`.

**Another wrong turn: forgetting the winner.** `m = (a > b) ? a : b;` followed by `m = (b > c) ? b : c;` throws away the result of step 1. For `9 3 5` the second line compares 3 with 5 and prints 5.

**A third wrong turn: starting at 0.** `m = 0;` and then 3 steps like `m = (a > m) ? a : m;` works for positive numbers. For `-40 -12 -75` no number beats 0, so it prints 0, a number that was not even in the input.

> **Note:** When a ternary sits inside another ternary, put brackets around the inner one. The brackets cost nothing and make the meaning impossible to misread.

## Writing The Solution

Check these before you submit:

- Does the first step compare `a` and `b`?
- Does the second step compare `m`, the winner, with `c`?
- Does `m` start as a real input number, not 0?
- If you nest ternaries, are the inner ones in brackets?
- Did you test the case where `c` is the largest and `a > b`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `7 -2 15`.

[[visual:max3-dry-run]]

| Step | a | b | c | m |
|---|---|---|---|---|
| read | 7 | -2 | 15 | – |
| step1 | 7 | -2 | 15 | 7 |
| step2 | 7 | -2 | 15 | 15 |
| print | 7 | -2 | 15 | 15 |

Step 1 asks `a > b`, 7 > -2, true, so `m` is 7. Step 2 asks `m > c`, 7 > 15, false, so `m` becomes 15. The flat chain would have stopped at 7.

**What is the time complexity?** O(1): exactly 2 comparisons. The brute force is O(1) too, with up to 4 comparisons.

**What is the space complexity?** O(1): 3 inputs and 1 extra box, `m`.

**Interesting observations.**

- `>` or `>=` makes no difference to the printed value. It only changes which of 2 equal numbers is picked.
- The 2-step pattern grows nicely: with 10 numbers you would write the same line 9 times, each time comparing the winner with the next number. A loop will soon do that for you.
- The flat chain bug hides well: it passes when `a` is the largest, when `b` is the largest, and when `c` is the largest with `a <= b`. Only one shape of input exposes it, so you must think of that shape on purpose.

**Common mistakes.**

- Writing the flat chain `a > b ? a : b > c ? b : c`.
- Comparing `b` with `c` in the second step instead of the winner.
- Starting the best value at 0, which breaks all-negative inputs.
- Nesting ternaries without brackets, so nobody can read them.

> **Note:** For "the largest of 3", test the largest in each of the 3 positions, with the other 2 in both orders. That is 6 small cases, and they catch every bug above.

**Related problems.** `month-days-switch` uses a ternary inside a `case` to choose between 29 and 28. `triangle-type` compares 3 sides, where finding the largest side first makes the checks easier.

**Interview follow-up.** Can you find the largest of 3 numbers with no comparison at all? For 2 numbers, the larger is `(a + b + |a - b|) / 2`. Apply it twice. Watch the range, though: `a - b` can reach 2 × 10^9 here, which overflows a 32-bit `int`, so that trick needs 64 bits.

**To pick the largest with ternaries, compare 2 at a time, carry the winner forward, start from a real input, and bracket any nested `? :`.**
