## Problem

**A bank prints a check code on each cheque: `(a × b) % m`, where `a`, `b` and `m` are each up to 10^9. Print the code. The product can reach 10^18, so it must be made in a 64-bit box, and in JavaScript as a `BigInt`.**

```text
Input:  999999999 999999999 1000000000
Output: 1
```

The answer is small, always below `m`. The product in the middle is huge. That gap is the whole lesson.

## Understand The Problem

Find the biggest value the program makes before you choose a type.

**Input.** One line with 3 whole numbers: `a`, `b` and `m`. The starter has already read them into `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript).

- Each of `a` and `b` is at most 10^9. Each fits in `int`.
- `m` is at least 1, so there is never a division by 0.
- `a × b` is at most 10^9 × 10^9 = 10^18. The `int` limit is about 2.1·10^9. The `long long` / `long` limit is about 9.2·10^18. So the product needs 64 bits, and 64 bits are enough.
- Can `a` or `b` be 0? **Yes.** Then the product is 0 and the code is 0.

**Output.** One line with one whole number from 0 to `m − 1`.

**Process.** One multiply, one remainder.

> **Note:** `%` gives the remainder after division. `408 % 100` is 8, because 408 = 4 × 100 + 8. When `m` is 10^9, the remainder is just the last 9 digits of the product.

Why can't `% m` save us from the big product? Because the computer works from left to right. In `a * b % m` it makes `a * b` first, and only then takes the remainder. If `a * b` has already wrapped in an `int`, the remainder of a broken number is also broken.

There is one more trap, in JavaScript. A `Number` is exact only up to 2^53 − 1, about 9·10^15. Past that, it keeps only about 16 digits and rounds the rest. 10^18 has 19 digits. So in JavaScript the product must be a `BigInt`.

## Coming Up With The Solution

Let us try some inputs by hand. For each one, write the product in full, then take the remainder.

**Example 1:** `12 34 100` → `8`

Why this example? It is the first sample. 12 × 34 = 408, and 408 % 100 = 8. Small numbers: it checks only the steps.

**Example 2:** `999999999 999999999 1000000000` → `1`

Why this example? It is the second sample. The product is 999999998000000001. Its last 9 digits are 000000001, so the code is 1. In `int` the product wraps and Java prints 808348673. A JavaScript `Number` rounds the product to 999999998000000000 and prints 0.

**Example 3:** `65536 65536 999999999` → `294967300`

Why this example? 65536 × 65536 = 2^32 = 4294967296. In a 32-bit `int` this is exactly 0, so an `int` program prints 0. The true code is 4294967296 − 4 × 999999999 = 294967300.

**Example 4:** `46340 46340 1000000000` → `147395600`

Why this example? The product 2147395600 is the biggest square that still fits in `int`. An `int` program gets this one right. It shows where the edge is.

**Observations.**

- The output is always smaller than `m`, so it fits in `int`. Only the middle step is big.
- With `m = 1` every remainder is 0.
- The order in the statement is `(a × b) % m`: multiply, then remainder. Not `a × (b % m)` done in a small box.

### Brute force

Can we find the code without ever making a big number? Yes: build `a × b` from additions, and take `% m` after each one. Doubling helps: look at `b` in binary, one digit at a time.

```text
result ← 0
x ← a % m
y ← b
WHILE y > 0:
    IF y is odd: result ← (result + x) % m
    x ← (x + x) % m
    y ← y / 2
PRINT result
```

Every value here stays below 2 × m, so it never needs 64 bits. It is a good checker, and the trick is famous. But it needs loops, which come later in the course, and it is much longer than one multiply. With a 64-bit box we do not need it.

### Optimal

Make the product in a box that holds 10^18:

```text
READ a, b, m          (already in long long / long / BigInt)
product ← a × b       (up to 10^18: fits in 64 bits)
code ← product % m
PRINT code
```

**A wrong turn.** "Each number fits in `int`, so I read into `int`." In Java: `int a = in.nextInt();` and then `a * b % m`. On the second sample the product wraps and the program prints 808348673 instead of 1. Java gives no warning.

**Another wrong turn.** "I learnt that `(a × b) % m` equals `((a % m) × b) % m`, so I will take `a % m` first and keep `int`." The rule is true in maths. But it only helps when `m` is small. Here `m` can be 999999999, and `a % m` can be 999999998. Times `b`, that is about 10^18 again, and the `int` wraps. The trick does not make the product small; only a bigger box does.

> **Note:** In JavaScript, a big product in a plain `Number` gives no error. It quietly rounds to the nearest value it can store. Use `BigInt` whenever a value can pass 2^53 − 1, about 9·10^15, and print it with `.toString()`.

## Writing The Solution

The code is 2 lines of work. Check these before you submit:

- Is `product` a `long long` (C, C++) or `long` (Java), not an `int`?
- In JavaScript, are all 3 values `BigInt`? Mixing `BigInt` and `Number` in one `*` is an error.
- In C, do I print with `%lld`?
- Do I multiply first and take `% m` second?
- Did I print only the number?
- Did I test `65536 65536 999999999` and `999999999 999999999 1000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `12 34 100`.

[[visual:cheque-code-dry-run]]

| Step | a | b | m | product | code |
|---|---|---|---|---|---|
| read | 12 | 34 | 100 | – | – |
| product | 12 | 34 | 100 | 408 | – |
| mod | 12 | 34 | 100 | 408 | 8 |
| print | 12 | 34 | 100 | 408 | 8 |

Now do it on paper with `65536 65536 999999999`. In a 64-bit box the product row shows 4294967296 and the code row 294967300. In an `int` box the product row would show 0, and the code row 0 too. That one row is the bug.

**What is the time complexity?** O(1). One multiply and one remainder.

**What is the space complexity?** O(1): 5 boxes.

**Interesting observations.**

- 10^18 is safe in 64 bits, but just barely: the limit is about 9.2·10^18. If `a` and `b` could reach 4·10^9, even `long long` would not be enough.
- This exact pattern, "multiply 2 numbers below 10^9 and take a remainder", is in many contest problems. A common key is 1000000007. Products of 2 such remainders always fit in `long long`.
- `% m` makes the answer small. It does not make the middle step small.

**Common mistakes.**

- An `int` product, or `long long product = a * b;` with `int` inputs.
- Taking `a % m` first and thinking the product is now safe.
- A plain `Number` in JavaScript.
- `%d` instead of `%lld` in C.

> **Note:** Before you trust a maths trick to prevent overflow, put the largest allowed values into it. If a middle value can still pass the limit, the trick does not protect you.

**Related problems.** `bulk-order-bill` also has a middle value, `bill × d`, that is bigger than the answer. `chessboard-squares-big` multiplies 3 numbers and needs the division in the right place.

**Interview follow-up.** What if `a`, `b` and `m` could each be up to 10^18? Then `a × b` can reach 10^36, and no 64-bit type holds it. 2 answers are common. In C++ with GCC you can use the 128-bit type `__int128` for the product. Or you can use the doubling method from the brute force, which never makes a value bigger than 2 × m, so it fits in 64 bits as long as `m` is below about 4.6·10^18.

**The remainder is small, but the product is not: make `a × b` in a 64-bit box (a `BigInt` in JavaScript) before you take `% m`.**
