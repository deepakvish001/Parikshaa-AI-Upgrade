## Problem

**At a Channapatna toy workshop, Kavya builds a big cube out of small wooden blocks. Each edge has `n` blocks. Print how many blocks the cube needs: `n * n * n`. Here `n` can be up to 10^6, so the answer can reach 10^18.**

```text
Input:  2000
Output: 8000000000
```

Cubing is just 2 multiplies. The lesson is how fast the answer grows, and why `pow` is the wrong tool for whole numbers.

## Understand The Problem

Read the bounds first. They decide the type.

**Input.** One line with 1 whole number `n`, the number of blocks along one edge. The starter has already read it into a `long long` (C, C++) or `long` (Java).

- How small can `n` be? 1. A cube of 1 block. The answer is 1.
- How big can `n` be? 10^6 = 1000000. That fits easily in an `int`.
- How big is `n * n`? Up to 10^12. Already past 2147483647, the largest `int`.
- How big is `n * n * n`? Up to 10^18. A `long long` / `long` holds about 9.2·10^18, so it fits, but only just.

**Output.** One line with the number of blocks. Nothing else.

**Process.** 2 multiplies: `n` times `n`, and that times `n` again.

> **Note:** The lesson table has this exact row: `a` ≤ 10^6, answer `a` × `a` × `a`, biggest result 10^18, type 64-bit (just). A small input can make a huge answer when you multiply it by itself.

Why does the answer grow so fast? When `n` becomes 10 times bigger, `n * n * n` becomes 10 × 10 × 10 = 1000 times bigger. So 100 blocks a side need 1000000 blocks, and 10^6 a side need 10^18.

## Coming Up With The Solution

Let us try a few cubes by hand.

**Example 1:** `3` → `27`

Why this example? It is the first sample. A Rubik's cube shape: 3 layers, each with 3 rows of 3 blocks. 3 × 3 × 3 = 27. Small enough to picture.

**Example 2:** `2000` → `8000000000`

Why this example? It is the second sample. 2000 × 2000 × 2000 = 8000000000, almost 4 times the `int` limit. An `int` multiply prints a wrong number here.

**Example 3:** `1291` → `2151685171`

Why this example? 1290 cubed is 2146689000, which still fits in `int`. 1291 cubed is 2151685171, just past it. So 1291 is the smallest side where an `int` breaks.

**Example 4:** `999999` → `999997000002999999`

Why this example? The answer has 18 digits. A `double` keeps only about 15 to 16 correct digits, so `pow(999999, 3)` loses the last ones. Only exact whole-number multiplies print this right.

**Observations.**

- The input is small, the answer is huge. Always check the answer, not the input.
- 10^18 is close to the 64-bit top, about 9.2·10^18. If `n` could reach 3·10^6, even 64 bits would not be enough.
- In Python whole numbers grow as needed. In JavaScript a `Number` is exact only up to 2^53 − 1, about 9·10^15, so this problem needs `BigInt`.

### Brute force

Build the cube by adding, the way a child stacks blocks:

```text
layer ← 0
REPEAT n times: layer ← layer + n      (one layer: n rows of n)
cube ← 0
REPEAT n times: cube ← cube + layer    (n layers)
PRINT cube
```

This is correct and uses only `+`. But it does 2 × `n` additions, and it needs loops, which come in a later chapter. It is a good checker, because it does not use multiply at all.

### Optimal

Multiply directly, in 64 bits:

```text
READ n                 (already in long long / long)
sq ← n * n             (up to 10^12)
cube ← sq * n          (up to 10^18)
PRINT cube
```

**A wrong turn.** "`n` fits in `int`, so read it as `int` and put the answer in a `long long`." The line `long long cube = n * n * n;` multiplies in `int` first. It wraps, and only the broken value reaches the big box. In Java `(long) (n * n * n)` has the same bug: the cast is too late. Make `n` itself 64-bit, or cast before the first multiply.

**Another wrong turn.** "C has `pow`, so `pow(n, 3)` gives the cube." `pow` works in `double`. A `double` stores about 15 to 16 correct digits. For `999999` the true answer has 18 digits, and `(long long) pow(n, 3)` prints `999997000002999936`. The last digits are gone. Printing `pow` with `cout` is worse: you get `1e+18`.

> **Note:** For whole numbers, multiply with `*`. Keep `pow` for real numbers, like a square root or a growth rate, where a tiny error is fine.

## Writing The Solution

The work is 1 or 2 short lines. Write the chain so the very first multiply already sees a 64-bit value. C and Java work from left to right, so then every later multiply in the chain is 64-bit too. Check these before you submit:

- Is `n` (or the first multiply) a `long long` (C, C++) or `long` (Java)?
- Did I avoid `pow` and `Math.pow`?
- In C, do I print with `%lld`?
- In JavaScript, do I use `BigInt`?
- Did I test `1291` and `999999`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `3`.

[[visual:block-cube-dry-run]]

| Step | n | sq | cube | printed |
|---|---|---|---|---|
| read | 3 | – | – | – |
| square | 3 | 9 | – | – |
| cube | 3 | 9 | 27 | – |
| print | 3 | 9 | 27 | `27` |

Now do it on paper for `1000000`. The square row shows 1000000000000, and the cube row shows 1000000000000000000. In an `int`, the square row would already be broken.

**What is the time complexity?** O(1). 2 multiplies and a print, whatever `n` is. The brute force is O(n).

**What is the space complexity?** O(1): 3 boxes, `n`, `sq` and `cube`.

**Interesting observations.**

- Tripling the power makes a small number giant: 10^6 becomes 10^18.
- `pow` is right for small numbers, which is why it can pass the samples and fail later.
- The same 64-bit check works for any product: add up the digits of the sizes. 6 + 6 + 6 zeros means 18 zeros, and 18 is still below 19.

**Common mistakes.**

- An `int` multiply, even with a `long long` box on the left.
- `pow(n, 3)` for whole numbers.
- `%d` instead of `%lld` in C.
- Plain `Number` in JavaScript for a 10^18 answer.

> **Note:** A sample with small numbers can hide both bugs. Always run the largest input, and one with many 9s, like `999999`.

**Related problems.** `gauss-sum-formula` multiplies 2 big numbers and then halves, so order matters there too. `product-of-two-big` multiplies 2 different big inputs and needs the same 64-bit care.

**Interview follow-up.** What if `n` could be 10^7? Then `n * n * n` is 10^21, past 9.2·10^18, and even 64 bits overflow. You would print it with `BigInt` in JavaScript, or use plain Python, or use a type with 128 bits where the language has one.

**Count the zeros before you choose the box: 10^6 cubed is 10^18, and only exact 64-bit multiplies keep every digit.**
