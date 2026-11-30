## Problem

**The planetarium club gets 2 star distances, `p` and `q`, each up to 10^18 kilometres, in the wrong order. Swap them with `temp`, print them on line 1, and print their sum on line 2.**

```text
Input:  250 1000
Output: 1000 250
        1250
```

This stretch problem joins 2 ideas from the lesson: the 3-step swap, and choosing a type that is big enough. Each idea is simple. The challenge is to get both right in every language.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has already read them into `p` and `q`: as `long long` in C and C++, `long` in Java, and `BigInt` in JavaScript.

- How big can a value be? Up to 10^18, a 1 followed by 18 zeros. That is far above the `int` limit 2147483647.
- How big can the sum be? Up to 2·10^18. A `long long` / `long` holds up to about 9·10^18, so the sum still fits.
- Can the 2 values be equal? **Yes.** Then the swap changes nothing you can see.

**Output.** 2 lines:

1. After the swap: `p q`. In terms of the input, this is the second number, a space, then the first number.
2. The sum `p + q`.

**Process.** Swap, print, add, print.

> **Note:** There are 3 different limits to remember. `int`: about 2·10^9. A JavaScript `Number`: exact only up to 2^53 − 1, about 9·10^15. `long long` / `long`: about 9·10^18. Our values sit between the second and the third.

Why is JavaScript special? A `Number` stores about 15 to 16 correct digits. A value with 18 digits loses its last digits silently: `987654321987654321` becomes `987654321987654300`. `BigInt` stores every digit exactly. In Python a whole number can grow as big as needed, so plain `int` is fine there.

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `250 1000` → `1000 250`, then `1250`

Why this example? It is the first sample. Small values, so you can check the swap and the sum by heart.

**Example 2:** `999999999999999999 123456789012345678` → `123456789012345678 999999999999999999`, then `1123456789012345677`

Why this example? It is the second sample. Both values have 18 digits and the sum has 19. A 32-bit `int` cannot read them, and a JavaScript `Number` would print wrong last digits.

**Example 3:** `9007199254740993 1` → `1 9007199254740993`, then `9007199254740994`

Why this example? 9007199254740993 is 2^53 + 1, the first whole number a `Number` cannot hold. JavaScript with `Number` prints `9007199254740992` instead. This test catches the mistake with a 16-digit value.

**Example 4:** `777 777` → `777 777`, then `1554`

Why this example? With equal values the swap is invisible. A program that forgets to swap still passes, so this test alone is not enough.

We will follow Example 1 in the dry run.

**Observations.**

- The sum does not change with the swap: `p + q` equals `q + p`. You can add before or after the swap.
- Every box that holds a distance must be big: `p`, `q`, `temp` and the sum. One small box anywhere breaks the answer.
- Line 1 is the input in the other order. The swap changes where the values are, not what they are.

### Brute force

The most literal way avoids big types altogether. Treat the 2 inputs as text:

```text
READ x, y as text
PRINT y, " ", x
add x and y digit by digit from the right, with a carry
PRINT the digits of the sum
```

Printing the text in the other order gives line 1 without a swap. Column addition, like in a notebook, gives line 2 without any overflow. It is correct and makes a good checker, but it needs a loop and it skips the real lesson: a swap and a big type.

### Optimal

```text
READ p, q            (long long / long / BigInt)
temp ← p
p ← q
q ← temp
PRINT p, " ", q
total ← p + q        (the same big type)
PRINT total
```

**A wrong turn.** "The input is just 2 numbers, `int` is fine." In C++, `cin >> p` with an `int p` and the value 999999999999999999 fails: the read stops, `p` gets a wrong value, and `q` is never read. Both lines are wrong. This is a quiet failure. There is no error message, only a Wrong Answer.

**Another wrong turn in JavaScript.** Using `Number(data[0])` instead of `BigInt(data[0])`. Small tests pass. Then `987654321987654321` prints as `987654321987654300`, and the judge says Wrong Answer. In JavaScript, `BigInt` values can be added with `+` like normal numbers, but you cannot mix a `BigInt` and a `Number` in one sum.

> **Note:** In Java, `temp` must be `long` too. If you write `int temp = p;`, Java refuses to compile, because a `long` may not fit in an `int`. In C and C++ the same line compiles and silently cuts the value, which is worse.

## Writing The Solution

Check these before you submit:

- Are `p`, `q`, `temp` and the sum all `long long` / `long` (or `BigInt` in JavaScript)?
- In C, do I read and print with `%lld`?
- Is the swap 3 steps, starting with `temp = p`?
- Is line 1 the swapped pair, with one space, and line 2 only the sum?
- Did I test with `1000000000000000000 1000000000000000000`, the largest case?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `250 1000`.

[[visual:star-swap-dry-run]]

| Step | p | q | temp | total | printed |
|---|---|---|---|---|---|
| read | 250 | 1000 | – | – | – |
| swap | 1000 | 250 | 250 | – | – |
| line 1 | 1000 | 250 | 250 | – | `1000 250` |
| add | 1000 | 250 | 250 | 1250 | – |
| line 2 | 1000 | 250 | 250 | 1250 | `1250` |

`temp` keeps the old `p`, 250, so it can be put into `q` after `p` is overwritten.

**What is the time complexity?** O(1): 3 assignments, one addition and 2 prints.

**What is the space complexity?** O(1): 4 boxes of 8 bytes each in C, C++ and Java.

**Interesting observations.**

- 2·10^18 is less than a quarter of the `long long` limit, so even the largest sum is safe. If the values went up to 5·10^18, the sum could pass the limit and even `long long` would overflow.
- JavaScript is the one language where the type is a surprise. Its numbers look unlimited on small tests.
- An overflow is quiet in every language. Only tests with big values find it.

**Common mistakes.**

- An `int` anywhere: in `p`, `q`, `temp` or the sum.
- `Number` instead of `BigInt` in JavaScript.
- `%d` instead of `%lld` in C.
- Forgetting the swap, which passes only when the 2 values are equal.

> **Note:** For big-number problems, write a test with the largest values first, before you write the code. That one test catches most type mistakes.

**Related problems.** `sum-in-64-bit` is the smaller version: values up to 2·10^9 and a sum that passes the `int` limit. `big-two-readings` also reads 2 values that need `long long` / `long`.

**Interview follow-up.** What if the values could be up to 10^19? Each value would still fit in an unsigned 64-bit type (up to about 1.8·10^19), but the sum, up to 2·10^19, would not. You would need a big-number type like Java's `BigInteger`, or Python, or `BigInt`.

**Check every box on the path, not just the input: one `int` or one `Number` is enough to lose a big answer.**
