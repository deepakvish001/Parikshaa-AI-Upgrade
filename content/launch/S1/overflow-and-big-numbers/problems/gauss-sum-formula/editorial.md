## Problem

**Halwai Ramesh-ji makes a triangle of laddoos on a tray. Row 1 has 1 laddoo, row 2 has 2, and row `n` has `n`. Print the total, 1 + 2 + … + `n`, using the formula `n * (n + 1) / 2`. Here `n` can be as big as 10^9, so the multiply must happen in 64 bits.**

```text
Input:  100000
Output: 5000050000
```

The formula is old and famous. The lesson here is how to compute it safely: which type, and in which order.

## Understand The Problem

Read the bounds first. They decide the type and the order.

**Input.** One line with 1 whole number `n`, the number of rows. The starter has already read it into a `long long` (C, C++) or `long` (Java).

- How small can `n` be? 1. A tray with one laddoo. The answer is 1.
- How big can `n` be? 10^9 = 1000000000. That fits in an `int` by itself.
- How big can `n * (n + 1)` be? About 10^9 × 10^9 = 10^18. That is far past 2147483647, the largest `int`.
- How big is the final answer? Half of that: 500000000500000000, about 5·10^17. Still far past the `int` limit.

**Output.** One line with the total. No label, no extra words.

**Process.** One multiply, one divide. Order matters, and so does the box.

> **Note:** Check the biggest value in the **middle** of the work, not just the answer. Here the product `n * (n + 1)` is about twice the answer. A `long long` / `long` holds about 9.2·10^18, so 10^18 still fits, with room to spare.

Why is `n * (n + 1)` always even? One of `n` and `n + 1` is even, because they are neighbours. So dividing by 2 never leaves a remainder. That is why we can divide **after** multiplying and get an exact whole number.

## Coming Up With The Solution

Let us try a few trays by hand.

**Example 1:** `4` → `10`

Why this example? It is the first sample. 1 + 2 + 3 + 4 = 10, and 4 × 5 / 2 = 20 / 2 = 10. You can check the formula on your fingers.

**Example 2:** `100000` → `5000050000`

Why this example? It is the second sample. The product is 100000 × 100001 = 10000100000, about 10^10. That is far past the `int` limit. An `int` program prints a wrong number here.

**Example 3:** `5` → `15`

Why this example? `n` is odd. 5 × 6 / 2 = 15 is right. But if you halve first, 5 / 2 is 2 in whole-number division, and 2 × 6 = 12. Wrong. Odd numbers show the order bug.

**Example 4:** `65535` → `2147450880`

Why this example? The answer 2147450880 fits in an `int`, just. But the product 65535 × 65536 = 4294901760 does not. So even when the answer fits, the middle step can overflow.

**Observations.**

- The sum of 1 to `n` grows like `n` × `n` / 2. Squares grow fast.
- One of `n`, `n + 1` is always even, so the division by 2 is exact.
- In Python whole numbers grow as needed. In JavaScript a `Number` is exact only up to 2^53 − 1, about 9·10^15, and our answer reaches 5·10^17, so JavaScript needs `BigInt`.

### Brute force

The literal way is to add the rows one by one:

```text
total ← 0
FOR row from 1 to n:
    total ← total + row
PRINT total
```

This is correct, and with a 64-bit total it never overflows. But it does `n` additions. For `n` = 10^9 that is a billion steps, which takes many seconds. It also needs a loop, which you will meet in a later chapter. It makes a good checker for small `n`.

### Optimal

Pair the rows from both ends. Row 1 and row `n` together have `n + 1` laddoos. Row 2 and row `n − 1` also have `n + 1`. Every pair has `n + 1`, and there are `n / 2` pairs. So the total is `n * (n + 1) / 2`.

```text
READ n                 (already in long long / long)
prod ← n * (n + 1)     (64-bit, up to about 10^18)
total ← prod / 2       (exact: prod is always even)
PRINT total
```

**A wrong turn.** "Divide early so the numbers stay small." So someone writes `n / 2 * (n + 1)`. For even `n` this is fine. For odd `n` the whole-number division throws away the half. With `n` = 5 it prints 12, not 15. Divide **last**, after the multiply, when the division is exact.

**Another wrong turn.** "`n` fits in `int`, so I read it as `int` and store the answer in `long long`." The line `long long total = n * (n + 1) / 2;` looks safe. It is not. The right side is worked out in `int` first, it overflows, and only then the broken value goes into the big box. In Java `(long) (n * (n + 1) / 2)` has the same bug: the cast comes too late.

> **Note:** The box on the left does not decide the type of the work. The values on the right do. Make `n` itself 64-bit, or write `1LL * n * (n + 1)` in C++ and `(long) n * (n + 1)` in Java.

## Writing The Solution

The work is 2 short lines. Check these before you submit:

- Is `n` (or the product) a `long long` (C, C++) or `long` (Java)?
- Do I multiply first and divide by 2 last?
- In C, do I print with `%lld`?
- In JavaScript, do I use `BigInt`, with `1n` and `2n`?
- Did I test an odd `n`, like 5, and the largest `n`, 1000000000?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `4`.

[[visual:laddoo-triangle-dry-run]]

| Step | n | prod | total | printed |
|---|---|---|---|---|
| read | 4 | – | – | – |
| multiply | 4 | 20 | – | – |
| halve | 4 | 20 | 10 | – |
| print | 4 | 20 | 10 | `10` |

Now do it on paper for `1000000000`. The product row shows 1000000001000000000, and the total row shows 500000000500000000. In an `int`, the multiply row would already be broken. That one row is the bug.

**What is the time complexity?** O(1). One multiply, one divide, one print, whatever `n` is. The brute force loop is O(n).

**What is the space complexity?** O(1): 3 boxes, `n`, `prod` and `total`.

**Interesting observations.**

- The formula turns a billion additions into 2 steps. That is the power of a good idea.
- The middle value is bigger than the answer. Always check the biggest value at every step.
- 64 bits hold about 9.2·10^18. If `n` could reach 10^10, even `n * (n + 1)` would not fit, and you would need a new plan.

**Common mistakes.**

- An `int` multiply, even with a `long long` box on the left.
- Halving first: wrong for every odd `n`.
- `%d` instead of `%lld` in C.
- In JavaScript, plain `Number`: the last digits of big answers come out wrong.

> **Note:** Make it a habit: before you write a formula with `*` and `/`, ask two things. Is every step exact? Does every step fit in its box?

**Related problems.** `cube-of-number` multiplies a number by itself 3 times and needs 64 bits for the same reason. `handshakes-big` counts handshakes in a big group with a formula very close to this one.

**Interview follow-up.** What if you need the sum from `a` to `b`, not from 1? Take the sum up to `b` and subtract the sum up to `a − 1`. Both parts use the same formula, and both need 64 bits when the numbers are big.

**Multiply first, divide last, and do it all in 64 bits: the order and the box both decide the answer.**
