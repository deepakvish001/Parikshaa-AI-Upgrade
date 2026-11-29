## Problem

**A whole number `n` from 0 to 1000000. With `F(0) = 0`, `F(1) = 1` and `F(i) = F(i - 1) + F(i - 2)`, print `F(n) % 1000000007`, using a `while` loop that keeps 2 values.**

```text
Input:  6
Output: 8
```

Each Fibonacci number needs the 2 before it. So the loop must carry 2 values from one round to the next, and move both of them 1 step on in every round. That shift is the whole skill here, and it is easy to get wrong by 1 round or by 1 line. The second skill is the remainder. `F(1000000)` has more than 200000 digits, but if we take `% 1000000007` in every round, our values never pass about 2 × 10^9.

## Understand The Problem

**Input.** One number `n`. The starter has already read it.

- Can `n` be 0? **Yes.** `F(0) = 0`, so print 0. The loop must be able to run zero times.
- Can `n` be 1? **Yes.** `F(1) = 1`.
- Why 1000000007? It is a common choice for remainders: it is a prime, it is just above 10^9, and 2 values below it add up to less than 2000000014, which still fits in a 32-bit `int`.

**Output.** One number: the remainder of `F(n)` divided by 1000000007.

**Process.** Keep `a = F(i)` and `b = F(i + 1)`, starting at `i = 0`. Each round, move to `i + 1`: the new `a` is the old `b`, and the new `b` is the old `a + b`. After `n` rounds, `a` is `F(n)`.

> **Note:** The remainder of a sum depends only on the remainders of its parts: `(x + y) % m` equals `(x % m + y % m) % m`. That is why we may take `% MOD` in every round and still get the right final remainder.

## Coming Up With The Solution

Let us count Ponni's kolam rows by hand.

**Example 1:** `6` → `8`

Rows 0 to 6: 0, 1, 1, 2, 3, 5, 8.

Why this example? It is the first sample. It is small enough to follow every round, and the answer is still below 1000000007, so the mod does nothing yet.

**Example 2:** `0` → `0`

Why this example? With `i = 0` and the condition `i < n`, the loop runs zero times and `a` is still 0. Code that loops `while (i <= n)` runs once and prints 1.

**Example 3:** `45` → `134903163`

Why this example? `F(44) = 701408733` is the last Fibonacci number below 1000000007. `F(45) = 1134903170` is the first one above it, and 1134903170 - 1000000007 = 134903163. This is where the mod first matters.

**Example 4:** `93` → `720754435`

Why this example? `F(92)` still fits in a signed 64-bit number, but `F(93)` is about 1.2 × 10^19, above 2^63 - 1. Code that adds without the mod and takes it only at the end has already wrapped around here.

**Observations.**

- We never need `F(0)` to `F(i - 1)` again once we have `F(i)` and `F(i + 1)`. 2 variables are enough.
- After the mod, each value is at most 1000000006, so `a + b` is at most 2000000012.
- The loop runs exactly `n` rounds. That is a counted loop, written with a `while` and a counter `i`.

### Brute force

Python integers never overflow. So we can compute the real `F(n)`, all of its digits, and take the remainder once at the end:

```text
READ n
a ← 0, b ← 1, k ← 0
WHILE k < n:
    (a, b) ← (b, a + b)        exact, no mod
    k ← k + 1
PRINT a % 1000000007
```

It is a good checker, because it has no mod to get wrong. But by row 1000000 the numbers have 200000 digits, and every addition must walk through all of them. In C, C++ or Java this way overflows long before that.

### Optimal

```text
READ n
a ← 0                 (F(i))
b ← 1                 (F(i + 1))
i ← 0
WHILE i < n:
    c ← (a + b) % MOD
    a ← b
    b ← c
    i ← i + 1
PRINT a
```

The 3 parts of the loop: the start is `i ← 0` with `a`, `b` set to `F(0)` and `F(1)`. The condition is `i < n`. The change moves `i` and both values 1 step on.

**A wrong turn: 1 round too many.** `while (i <= n)` looks natural, because "we want row `n`". But it runs `n + 1` rounds, so `a` ends as `F(n + 1)`. The sample `6` prints 13, and `0` prints 1.

**Another wrong turn: the mod only at the end.** In C++ or Java, `long` holds the real values up to `F(92)`. `F(93)` passes 2^63 - 1 and wraps around to a wrong number, and every later value is built from it. Taking `% MOD` at the print is too late.

**A third wrong turn: the update order.** `a = b;` and then `b = a + b;` reads the **new** `a`, which is already `b`. So `b` just doubles, and `6` prints 32.

> **Note:** Write down what each variable means, like "`a` is `F(i)`". Then check that it is true before the loop, after each round, and when the loop ends. That one sentence answers the `<` or `<=` question.

## Writing The Solution

Check these before you submit:

- Do you start with `i = 0`, `a = 0`, `b = 1`?
- Is the condition `i < n`?
- Do you compute `c = (a + b) % MOD` **before** you change `a`?
- Then `a = b`, `b = c`, and `i` up by 1?
- Do you use `long long` / `long` (64 bits), so the sum is safe whatever happens?
- Do you print `a`, not `b`?

[[code-tabs]]

In Python, `a, b = b, (a + b) % MOD` does the shift in one line. In C, C++ and Java the extra variable `c` does the same job.

## Testing / Reflection

Let us dry-run the code on the first sample, `6`.

[[visual:fibonacci-mod-dry-run]]

| i after the round | a = F(i) | b = F(i + 1) |
|---|---|---|
| 0 (start) | 0 | 1 |
| 1 | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 3 |
| 4 | 3 | 5 |
| 5 | 5 | 8 |
| 6 | 8 | 13 |

Now `i` is 6, `i < n` is false, and `a = 8` is printed.

**What is the time complexity?** O(n): 1 round per row, each with 1 addition and 1 remainder. For `n = 1000000` that is instant. The brute force is much slower, because its additions work on numbers with up to 200000 digits.

**What is the space complexity?** O(1): `a`, `b`, `c` and `i`.

**Interesting observations.**

- 2 values that **both** move each round are the heart of many loops later: sliding windows, prefix sums, and the next 2 states of a game.
- The mod keeps our numbers small, but it hides the real size. `F(1000000)` is a number with more than 200000 digits, and we never see it.

**Common mistakes.**

- `while (i <= n)`, which gives `F(n + 1)`.
- `a = b` before saving the sum, so the values double.
- No `% MOD` in the loop, so `long` overflows from `F(93)` on.
- Printing `b` instead of `a`.

> **Note:** For any "keep 2 values" loop, test `n = 0`, `n = 1` and `n = 2` first. Those 3 tiny inputs catch the start values, the condition and the update order.

**Related problems.** `biggest-and-where` also carries values from round to round, but only changes them on a condition. `first-power-over-limit` multiplies instead of adding, and must stop before the value overflows.

**Interview follow-up.** How many ways can you climb `n` stairs, taking 1 or 2 stairs per move? It is the same loop with a shifted start: the answer is `F(n + 1)`. Say how you know the start values, by counting the ways for 1 and 2 stairs by hand.

**Keep `a = F(i)` and `b = F(i + 1)`, compute the sum before you overwrite, take the mod every round, and stop at `i < n`.**
