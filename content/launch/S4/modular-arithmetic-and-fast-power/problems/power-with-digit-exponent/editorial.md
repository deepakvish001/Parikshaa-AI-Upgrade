## Problem

**For each of `q` puzzles, print `a^b` modulo `1000000007`, where `a ≤ 10^9` and the exponent `b` is a decimal string of up to 100000 digits. By the statement, `0^0 = 1`.**

```
Input:
3
2 10
3 205
5 0

Output:
1024
125313864
1
```

`2^10 = 1024` is small, so it is its own remainder. `3^205` has 98 digits, and its remainder when divided by 1000000007 is 125313864. Any number to the power 0 is 1.

## Understand The Problem

Let's not jump to code. We already know binary exponentiation: it finds `a^e mod M` in about `log2(e)` steps by looking at the **bits** of `e`. So what is new here?

The exponent. It can have **100000 digits**. A 64-bit integer holds at most 19 digits (its limit is about 9.2 · 10^18). So `b` does not fit in `long long`, in `long`, or in anything built into C++ or Java. We get `b` only as a **string of digits**, and binary exponentiation wants its bits, which we do not have.

The question of this problem is: **how do we raise `a` to an exponent we can read only digit by digit?**

Now the details that decide the output:

- **`b` can be 0.** Then the answer is 1, for every `a`, including `a = 0`.
- **`a` can be 0.** Then the answer is 0 for every `b ≥ 1`.
- **`a` can be 1.** Then the answer is 1 for every `b`.
- **`a` is at most 10^9,** which is below 1000000007. So `a` is a multiple of 1000000007 only when `a = 0`. Keep that in mind; it matters for 1 of the 2 methods.
- **The answer is in 0..1000000006.**

The shape of the solution, before we know it:

```
for each puzzle: r = 1 -> for each digit d of b, left to right: update r -> print r
```

### Questions about the input

- How many puzzles? **From 1 to 10.**
- How long can `b` be? **Up to 100000 digits, and at most 100000 digits over all the puzzles together.**
- Does `b` have leading zeros? **No.** The exponent 0 is written as the single digit `0`.
- How big is `a`? **From 0 to 10^9.** It fits in an `int`, but `a · a` does not, so keep it in 64 bits.

### Questions about the output

- Can the answer be 0? **Yes,** exactly when `a = 0` and `b ≥ 1` (because 1000000007 is prime and `a < 1000000007`).
- Is the answer unique? **Yes.** It is the remainder of 1 fixed whole number.

Short questions, but they decide the plan: read `b` as a string, never as a number, and do not forget `a = 0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `2 10`, `3 205`, `5 0` → `1024, 125313864, 1`.

**Why this example?** It is small enough to follow by hand, digit by digit. `205` has a 0 in the middle, which checks that a 0 digit still does work. And `5 0` checks the exponent 0.

**Example 2:** `2 1000000006`, `0 1000000006`, `0 0` → `1, 0, 1`.

**Why this example?** It shows Fermat's little theorem in action: `2^1000000006` leaves 1. And it shows the trap with `a = 0`: the exponent is the same, but `0^1000000006 = 0`. A method that "reduces the exponent" without care prints 1 for both.

**Example 3:** `10` with exponent 10^24, and `1` with a 29-digit exponent → `698347395, 1`.

**Why this example?** Both exponents are too long for a 64-bit integer. A program that reads `b` as a `long` crashes or reads garbage here.

Let's start from index 0 and see how a number is built from its digits. The string `205` becomes the number 205 like this:

- Start with `p = 0`.
- Digit 2: `p = 10 · 0 + 2 = 2`.
- Digit 0: `p = 10 · 2 + 0 = 20`.
- Digit 5: `p = 10 · 20 + 5 = 205`.

This is **Horner's rule**: each new digit `d` turns `p` into `10p + d`. Now do the same thing with powers instead of numbers. Keep `r = a^p`. When `p` becomes `10p + d`, the power becomes

```
a^(10p + d) = (a^p)^10 · a^d = r^10 · a^d
```

So for `3^205`:

- Start with `r = 3^0 = 1`.
- Digit 2: `r = 1^10 · 3^2 = 9`. That is `3^2`.
- Digit 0: `r = 9^10 · 3^0 = 3^20 = 3486784401`, which leaves 486784380.
- Digit 5: `r = (3^20)^10 · 3^5 = 3^205`, which leaves 125313864.

We never wrote down the number 205 in binary, and we never needed it as an integer.

Observations:

- **Every digit is 1 step.** Each step needs `r^10` and `a^d`.
- **`a^d` has only 10 possible values,** for `d = 0..9`. We can make a table once per puzzle.
- **`r^10` is a small power.** `r^10 = r^8 · r^2`: square 3 times to get `r^2`, `r^4`, `r^8`, then 1 more multiplication.
- **Every value is a remainder below 1000000007,** so every product is of 2 numbers below `M`.

### Brute force

The plain way multiplies `a` into the answer `b` times:

```
r = 1
repeat b times:
    r = r * a mod M
print r
```

It is clearly correct, and for `b = 10` it is fine. But `b` can be a number with 100000 digits. Even `b = 10^18`, with only 19 digits, would take **10^18 steps**, about 30 years at 10^9 steps per second. With 100000 digits the number of steps has 100000 digits too. It can never finish.

What about binary exponentiation on `b`? That needs `b` in binary, about `100000 · 3.32 ≈ 332000` bits. Python can turn the string into a big integer and call `pow(a, b, M)`, and that is our `brute.py`. C++ and Java have no such big integer built in, and the conversion itself is slow for very long strings. So we want something that works on the decimal digits directly.

### Optimal

**Method 1: Horner on the digits.** It follows straight from the hand run above:

```
pw[d] = a^d mod M for d = 0..9
r = 1
for each digit d of b, from left to right:
    r = r^10 · pw[d] mod M
print r
```

**Why is it correct?** Let `p` be the number formed by the digits read so far. Before the loop `p = 0` and `r = 1 = a^0`. Each step makes `p` into `10p + d` and `r` into `r^10 · a^d`, which is `a^(10p + d)` if `r` was `a^p`. So after the last digit, `p = b` and `r = a^b` (mod `M`). The exponent 0 and the base 0 need no special case: for `b = "0"` the loop runs once with `d = 0` and gives `1^10 · a^0 = 1`, including `0^0 = 1`. For `a = 0` and `b ≥ 1`, the first nonzero digit multiplies by `pw[d] = 0`, and after that `r` stays 0.

**Why can't anything overflow?** `r` and every `pw[d]` are below `M`. Each of the squarings `r · r`, `r^2 · r^2`, `r^4 · r^4`, then `r^8 · r^2`, then `r^10 · pw[d]`, is a product of 2 numbers below `M`, so below about 10^18, inside 64 bits.

**How fast is it?** Each digit costs 3 squarings and 2 multiplications, 5 in all. For 100000 digits that is **5 · 10^5 multiplications**, a few milliseconds.

**Method 2: reduce the exponent with Fermat.** Fermat's little theorem says: if `M` is prime and `a` is not a multiple of `M`, then `a^(M - 1)` leaves 1. So `a^(M - 1) = 1`, `a^(2(M - 1)) = 1`, and in general the powers of `a` **repeat every `M - 1` steps**. That means `a^b` leaves the same remainder as `a^(b mod (M - 1))`. We can find `e = b mod 1000000006` digit by digit, the same Horner way:

```
e = 0
for each digit d of b: e = (e · 10 + d) mod (M - 1)
answer = power_mod(a, e)
```

Here `e · 10 + d` is below `10^10 + 10`, safe in 64 bits. Then 1 binary exponentiation with `e < 10^9 + 6`, about 30 steps.

But note the condition: **`a` must not be a multiple of `M`.** For `a = 0`, Fermat says nothing. Take `b = 1000000006`. Then `e = 0`, and `power_mod(0, 0) = 1`. **But this gives the wrong answer!** `0^1000000006` is 0. The lesson: with exponent reduction, handle a base that is a multiple of `M` first. Here that is only `a = 0` (since `a ≤ 10^9 < M`): print 1 if `b` is `"0"`, else 0. Our C program uses Method 2 with exactly this check; the other 4 use Method 1, which has no such trap.

Let's run both methods on Example 2, because that is where they differ.

- `2 1000000006`, Method 2: `e = 1000000006 mod 1000000006 = 0`, and `2^0 = 1`. Fermat says the true answer leaves 1 too, so it matches.
- `2 1000000006`, Method 1: 10 digits, 10 steps of `r = r^10 · 2^d`. It never uses Fermat at all, and it ends at 1 as well. That is a nice check that both are right.
- `0 1000000006`, Method 1: the table is `pw = 1, 0, 0, ..., 0`. The first digit is 1, so `r = 1^10 · pw[1] = 0`. From then on `r^10 = 0`, so `r` stays 0. The answer is 0.
- `0 1000000006`, Method 2: without the check, `e = 0` and the answer comes out as 1. With the check, `a = 0` and `b` is not `"0"`, so we print 0.
- `0 0`: Method 1 does 1 step with `d = 0`: `r = 1^10 · pw[0] = 1`. Method 2 with the check sees `a = 0` and `b = "0"` and prints 1.

Why do the powers repeat every `M - 1` steps at all? Here is the short picture. Take the `M - 1` nonzero remainders `1, 2, ..., M - 1` and multiply each by `a`. Because `M` is prime and `a` is not a multiple of `M`, no 2 of the products leave the same remainder, and none leaves 0, so the products are the same `M - 1` remainders in a new order. Multiply all of them: on one side we get `a^(M - 1)` times the product of `1..M - 1`, on the other just the product of `1..M - 1`. The product of `1..M - 1` is not a multiple of `M`, so we can cancel it, and `a^(M - 1)` leaves 1. That is Fermat's little theorem, and the cancelling step is exactly where "`a` not a multiple of `M`" is needed.

> **Note:** Exponents are reduced modulo `M - 1`, not `M`. The base lives modulo `M`; the exponent counts how many times you multiply, and that count repeats with period `M - 1` (for a prime `M` and a base that is not a multiple of `M`).

Now the other tempting wrong turns.

**Reducing `b` modulo `M` instead of `M - 1`.** It feels natural, "everything mod `M`". Try `3^1000000007`. By Fermat, `3^1000000006` leaves 1, so `3^1000000007` leaves `3`. Reducing the exponent mod `M` gives `1000000007 mod 1000000007 = 0`, and `3^0 = 1`. Wrong. The base and the exponent play different roles, so they have different moduli.

**Reading `b` into a `long`.** In Java `Long.parseLong` throws an exception for 20 digits or more; in C++ `stoll` throws, and `cin >> long long` sets a fail state and stores the largest `long long` instead. Even if it did not fail, the number would be wrong. The lesson: when the statement says "up to 100000 digits", read a string.

**C++: Horner on the digits, with a table of `a^d`.**

```cpp
long long tenth_power(long long x) {
    long long x2 = x * x % MOD;
    long long x4 = x2 * x2 % MOD;
    long long x8 = x4 * x4 % MOD;
    return x8 * x2 % MOD;
}

// inside the loop over puzzles, with a already reduced mod MOD:
long long pw[10];
pw[0] = 1;
for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
long long r = 1;
for (char ch : b) r = tenth_power(r) * pw[ch - '0'] % MOD;
cout << r << "\n";
```

**Java: the same with `long` and `charAt`.**

```java
static long tenthPower(long x) {
    long x2 = x * x % MOD;
    long x4 = x2 * x2 % MOD;
    long x8 = x4 * x4 % MOD;
    return x8 * x2 % MOD;
}

// inside the loop over puzzles, with a already reduced mod MOD:
long[] pw = new long[10];
pw[0] = 1;
for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
long r = 1;
for (int j = 0; j < b.length(); j++) r = tenthPower(r) * pw[b.charAt(j) - '0'] % MOD;
out.append(r).append('\n');
```

`ch - '0'` turns the character `'7'` into the number 7, because the digit characters are consecutive in the character table.

## Writing The Solution

If Horner's rule is clear, this part is short. Sanity checks first:

- Is `b` read as a string, never parsed into a number?
- Is `a` reduced and stored in 64 bits before any product?
- Does the table hold `a^0 = 1` up to `a^9`?
- Is `r^10` really the 10th power: `x^8 · x^2`, not `x^8 · x`?
- Does `b = "0"` give 1, and `a = 0` with `b ≥ 1` give 0?
- If you reduce the exponent instead, is it mod `M - 1`, and is `a = 0` handled before it?

[[code-tabs]]

Python, C++, Java and JavaScript use Horner on the digits with a table of `a^0..a^9`. C uses Method 2: it reduces `b` mod 1000000006 digit by digit, handles `a = 0` first, and finishes with 1 binary exponentiation. JavaScript uses `BigInt`, because a product of 2 remainders passes 2^53. Python's `pow(r, 10, MOD)` is the built-in modular power; the loop around it is the method we teach.

## Testing / Reflection

Let's run the code on Example 1 and watch each digit turn `r` into `r^10 · a^d`.

[[visual:digit-power-dry-run]]

For `2^10` the digits 1 and 0 give 2, then `2^10 = 1024`. For `3^205` the digits 2, 0 and 5 give `3^2`, `3^20` and `3^205`. For `5^0` the single digit 0 leaves `r = 1`.

**Time complexity:** O(total digits): about 5 multiplications per digit, so about 5 · 10^5 for the largest input. Method 2 is also O(total digits) plus O(log M) per puzzle. The brute force would need `b` multiplications, a number with up to 100000 digits.

**Space complexity:** O(1) besides the input string: a table of 10 values and `r`.

Interesting observations:

- **Horner's rule works for powers too.** Building `p → 10p + d` on numbers becomes `r → r^10 · a^d` on powers.
- **Exponents live modulo `M - 1`.** For a prime `M` and `a` not a multiple of `M`, the powers of `a` repeat every `M - 1` steps.
- **The base 0 breaks exponent reduction.** `0^b` is 0 for every `b ≥ 1`, whatever `b mod (M - 1)` is.
- **`0^0 = 1` comes out by itself** in Horner's method, because the table has `a^0 = 1`.
- **Digit-by-digit reduction never overflows:** `e · 10 + d` stays below `10^10 + 10`.

How we tested it:

- Python's exact `pow(a, int(b), M)` checked every small test.
- Exponents of 20 or more digits crash a program that parses `b` into a `long`.
- Exponents of the form `k · (M - 1) + t` make "reduce mod `M`" give a different power.
- Tests with `a = 0` and `b` a positive multiple of `M - 1` catch exponent reduction without the zero check.
- Tests with `b = 0`, `a = 0`, `a = 1` and `a = 10^9` check the small cases.
- The largest tests have 100000 digits of exponent, in 1 puzzle or spread over 10.

Common mistakes:

- Parsing `b` with `stoll`, `Long.parseLong` or `cin >> long long`.
- Reducing the exponent mod `M` instead of mod `M - 1`.
- Using exponent reduction for `a = 0`.
- Computing `r^10` as `r^8 · r` or some other wrong small power.
- Forgetting to reduce `a` before squaring when `a` could be large.
- Using the floating-point `pow` from `<cmath>`.

Related problems in this chapter: `mod-ledger-ops` (the basic rules of remainders), `sum-of-squares-mod` (division under a prime modulus with an inverse), and `power-tower-mod-prime` (an exponent that is itself a power, `a^(b^c)`, reduced mod `M - 1` with the same zero care).

Interview follow-ups:

- **What if the base `a` is also a long decimal string?** Reduce it digit by digit mod `M` first: `a = (a · 10 + d) mod M`. The exponent needs `M - 1`, the base needs `M`.
- **What if `M` is not prime?** Fermat's shortcut is gone, but Horner's method still works unchanged, because it never reduces the exponent. That is one reason to prefer it.
- **What if `b` is given in binary instead?** Then plain binary exponentiation reads the bits directly, from the top: `r = r^2 · a^bit`. It is Horner's rule with base 2.
- **Can Horner's method be made faster?** Process several digits at once: with a table of `a^0..a^999`, each group of 3 digits costs `r^1000` (about 10 squarings) and 1 lookup. It rarely matters at 10^5 digits.
- **What is `a^b mod M` when `M` is huge, up to 10^18?** Then every product of 2 remainders can reach 10^36. You need `__int128` or a doubling multiply, as in `mulmod-big-modulus`.

**Revision card:** read `b` as a string; `r = 1`; for each digit `d`: `r = r^10 · a^d mod M`, with `a^0..a^9` in a table and `r^10 = r^8 · r^2`; or `e = b mod (M - 1)` digit by digit then fast power, with `a = 0` handled first; O(digits).

**When the exponent is too long to hold, read it like a number: each digit turns `a^p` into `(a^p)^10 · a^d`, and the base 0 is the only trap if you reduce the exponent instead.**
