## Problem

**For each length `n` (up to `10^18`), count the strings of `n` lowercase letters that contain at least 1 vowel (`a`, `e`, `i`, `o`, `u`), and print the count mod `1000000007`.**

```
Input:
3
1
2
7

Output:
5
235
230721593
```

With 1 letter, the allowed passwords are the 5 vowels. With 2 letters, there are `26 · 26 = 676` strings in all, and `21 · 21 = 441` of them have no vowel, so `676 - 441 = 235` are allowed. With 7 letters the same idea gives `8031810176 - 1801088541 = 6230721635`, which is `230721593` mod `1000000007`.

## Understand The Problem

Let's not jump to code. First let's be sure what we are counting.

A password is a **string of exactly `n` letters**, each from `a` to `z`, so each place has 26 choices. Letters may repeat, and order matters: `ab` and `ba` are different passwords. A password is **allowed** if at least 1 of its letters is a vowel. There are 5 vowels and `26 - 5 = 21` consonants; the statement says `y` counts as a consonant.

So the question is: **how many strings of length `n` over 26 letters contain at least 1 of 5 special letters?** And then: its remainder mod `1000000007`.

Why a remainder? Because the count explodes. Already for `n = 7` it is about `6 · 10^9`, more than a 32-bit `int` holds. For `n = 14` it passes `10^19`, more than any 64-bit type holds. For `n = 10^18` the count has about `1.4 · 10^18` digits; just writing it down would need more paper than exists. The remainder mod a fixed prime keeps every answer below `1000000007` while still letting 2 people check that they got the same count. That is why so many counting problems end with "print it mod `1000000007`": the number is a fingerprint of the true answer, small enough to print.

Details that decide the output:

- **`n` can be `10^18`.** We cannot list passwords, and we cannot even loop `n` times.
- **The answer is a remainder.** It is between 0 and `1000000006`. It can be 0 even though the true count is never 0.
- **The answer must not be negative.** This is where most wrong solutions fail, as we will see.
- **The modulus is `1000000007`,** a prime just above `10^9`.

The shape of the solution, before we know it:

```
read q -> for each n: count with a vowel = (all) - (no vowel), mod M -> print
```

> **Note:** "At least 1" in a counting problem is a strong hint to count the opposite. "At least 1 vowel" has many shapes (1 vowel, 2 vowels, ..., `n` vowels, in any places), but "no vowel" has only 1 shape: every place is a consonant.

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How big is `n`? **From 1 to 10^18.** It needs a 64-bit type: `long long` in C++, `long` in Java.
- Can `n` be 0? **No,** the smallest is 1.

### Questions about the output

- Is there always an answer? **Yes,** 1 line per question.
- What range? **From 0 to `1000000006`.**
- Can it be negative? **No.** A remainder mod `M` is always printed in the range `0..M - 1`.

Short questions, but each one points to a part of the code: the 64-bit `n`, the fast power, and the non-negative subtraction.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** `n = 1` → `5`.

**Why this example?** It is the smallest case, and we can list every password, from `a` to `z`, and exactly 5 are vowels. Any formula must give 5 here.

**Example 2:** `n = 2` → `235`.

**Why this example?** We can still count by hand in 2 different ways, and the 2 ways must agree. That checks the formula, not just the code.

**Example 3:** `n = 7` → `230721593`.

**Why this example?** The true count `6230721635` is above `1000000007`, so the remainder matters. And it is the smallest `n` where the reduced values cause trouble: `26^7 mod M = 31810120` is smaller than `21^7 mod M = 801088534`. A solution that forgets to fix the sign fails here.

Let's start from index 0 on Example 2 and count directly. A 2-letter password has at least 1 vowel if:

- **both letters are vowels:** `5 · 5 = 25` passwords;
- **only the first is a vowel:** `5 · 21 = 105`;
- **only the second is a vowel:** `21 · 5 = 105`.

These 3 groups do not overlap, so the total is `25 + 105 + 105 = 235`. It works, but look at what happened: we had to split by **how many** vowels and **where** they are. For `n = 7` that is 7 cases by count, each with many arrangements. For `n = 10^18` the direct way is hopeless.

Now count the opposite. All 2-letter strings: `26 · 26 = 676`. Strings with **no** vowel: each place must be a consonant, `21 · 21 = 441`. Every string either has a vowel or not, so the allowed ones are `676 - 441 = 235`. The same answer, in 1 line.

Observations:

- **All strings of length `n`: `26^n`.** Each of the `n` places has 26 choices, independent of the others.
- **Strings with no vowel: `21^n`.** Each place has 21 choices.
- **The allowed passwords number `26^n - 21^n`.** The complement turns many cases into 1 subtraction.
- **`n` is up to `10^18`, so both powers need fast power.**

(The direct count is not wrong, just long: summing over the number of vowels `j` gives `C(n, j) · 5^j · 21^(n - j)` for each `j` from 1 to `n`, and by the binomial theorem that sum is exactly `26^n - 21^n`. The complement gets there without any of it.)

### Brute force

The first working program computes the 2 powers by multiplying `n` times:

```
t = 1, s = 1
repeat n times:
    t = t * 26 % M
    s = s * 21 % M
print (t - s + M) % M
```

It is correct, but it does `n` rounds per question. With `n = 10^18` that is `10^18` rounds, about 30 years at `10^9` rounds a second. It is fine for `n` up to about `10^7`, and that is all.

### Optimal

We need `26^n mod M` and `21^n mod M` fast. That is **binary exponentiation**: square the base and halve the exponent, multiplying the base into the result whenever the exponent is odd.

```
power(base, e):
    result = 1
    base = base % M
    while e > 0:
        if e is odd: result = result * base % M
        base = base * base % M
        e = e / 2
    return result
```

Let's walk `power(26, 7)` by hand. `7` is `111` in binary, so every round takes the base:

- `e = 7`, odd: `result = 1 · 26 = 26`. `base = 26 · 26 = 676`, `e = 3`.
- `e = 3`, odd: `result = 26 · 676 = 17576`. `base = 676 · 676 = 456976`, `e = 1`.
- `e = 1`, odd: `result = 17576 · 456976 = 8031810176 → 31810120`. The base squares once more, and `e = 0`.

So `26^7 mod M = 31810120`, after 3 rounds instead of 7 multiplications. In the same way `power(21, 7)` goes `21`, then `21 · 441 = 9261`, then `9261 · 194481 = 1801088541 → 801088534`.

Look at the last product: `8031810176`. It is above `2^31 = 2147483648`, so it does not fit in a 32-bit `int`, even though both factors did. This is why `result` and `base` must be 64-bit, even when the modulus fits in an `int`. And it is why we take `% M` inside the loop, after every multiplication: if we waited until the end, `26^n` for large `n` would have more digits than any computer can hold.

For `e = 10^18` the loop runs about 60 times, because `2^60` is more than `10^18`. Each question needs 2 powers, so about 120 rounds. For `10^4` questions that is about `1.2 · 10^6` rounds in total.

**Why can nothing overflow?** `M = 1000000007` is below `2^30`. Inside the loop, `result` and `base` are always remainders, so both are below `M`. A product of 2 values below `M` is below `M^2`, about `10^18`, which is below `2^60`, well inside a signed 64-bit integer (up to about `9.22 · 10^18`). Then `% M` brings it back below `M`. The exponent `e` is only halved, never multiplied, so it is safe in 64 bits too.

Now the subtraction. Let's walk Example 3, `n = 7`:

- `total = 26^7 mod M = 31810120`.
- `novowel = 21^7 mod M = 801088534`.
- `total - novowel = 31810120 - 801088534 = -769278414`.

The true difference `26^7 - 21^7` is positive, of course. But after reducing each power separately, the smaller-looking remainder can belong to the larger number. The difference of the remainders is still correct **mod `M`**, but it can fall below 0.

What does `%` do with a negative number? It depends on the language:

- In **Python**, `-769278414 % 1000000007` is `230721593`. Python's `%` always gives a result with the sign of the divisor, so it is never negative.
- In **C, C++, Java and JavaScript**, `-769278414 % 1000000007` is `-769278414`. Their `%` keeps the sign of the left side.

The fix that works in every language: **add `M` before the last `%`.**

```
ans = (total - novowel + M) % M
```

Since both values are in `0..M - 1`, `total - novowel` is in `-(M - 1)..M - 1`, so `total - novowel + M` is in `1..2M - 1`: always positive, and the `%` maps it into `0..M - 1`. For Example 3: `-769278414 + 1000000007 = 230721593`, and `230721593 % M` is itself. In Java, `Math.floorMod(total - novowel, M)` does the same.

**Why is it correct?** `26^n` counts all strings, `21^n` counts the strings with no vowel, and the allowed strings are exactly the others, so the count is `26^n - 21^n`. Remainders respect subtraction: `(x - y) mod M = ((x mod M) - (y mod M)) mod M`, as long as the final `mod` maps into `0..M - 1`. The `+ M` makes sure it does.

Now the tempting wrong turns.

The first is the one above: `(total - novowel) % M` without `+ M`. It passes Examples 1 and 2, where nothing goes negative. **But this gives the wrong answer!** For `n = 7`, C++ and Java print `-769278414`. It is the most common bug in modular counting, because small tests never show it. The lesson: **every subtraction mod `M` needs a `+ M`**, even when you are sure the true value is positive. The true value may be positive; the reduced values do not know that.

The second wrong turn is writing the modulus as `1e9 + 7`. In C++ `const long long MOD = 1e9 + 7;` happens to work, because the floating-point value `1000000007.0` is converted to an exact integer. In Python, `MOD = 1e9 + 7` is a float, and everything it touches becomes a float. A float keeps only about 16 significant digits, so a product near `10^18` loses its last digits, and the output also looks like `235.0`. The lesson: **write the modulus as the integer `1000000007`**, every time, in every language.

The third wrong turn is subtracting the wrong set: `26^n - 5^n`. `5^n` counts passwords made **only** of vowels. The opposite of "at least 1 vowel" is "no vowel at all", which is `21^n`. Check it on Example 1: `26 - 5 = 21` is the number of consonants, the very passwords that are **not** allowed. A 1-line check on the smallest case catches it.

> **Note:** Test every complement formula on `n = 1`, where you can list the answer. Here it must be 5, the vowels. `26 - 21 = 5` passes; `26 - 5 = 21` fails at once.

The third sample shows something about the prime `M`. For `n = 1000000006 = M - 1`, both `26^n` and `21^n` leave the remainder 1. That is **Fermat's little theorem**: for a prime `M` and `a` not divisible by `M`, `a^(M - 1) ≡ 1 (mod M)`. So the answer is `1 - 1 = 0`, even though the true count is a huge positive number. And for `n = M`, the powers are back to 26 and 21, so the answer is 5 again. A remainder of 0 does not mean the count is 0.

**C++: fast power and a safe subtraction.**

```cpp
const long long MOD = 1000000007;
long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// in main, for each n:
long long ans = (power_mod(26, n) - power_mod(21, n) + MOD) % MOD;
```

The function is called `power_mod`, not `pow`: with `using namespace std`, a function of your own named `pow` would clash with the one from `<cmath>`.

**Java: the same with `long`.**

```java
static final long MOD = 1000000007L;
static long powerMod(long base, long e) {
    long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// in main, for each n:
long ans = (powerMod(26, n) - powerMod(21, n) + MOD) % MOD;
```

`n` is read with `in.nextLong()`. `Integer.parseInt` would throw on anything above `2147483647`.

## Writing The Solution

Sanity checks before the code:

- Is `MOD` the integer `1000000007`, not `1e9 + 7`?
- Is `n` read as a 64-bit value?
- Are both powers computed by fast power, with every product of 2 values below `MOD`?
- Is the subtraction `(a - b + MOD) % MOD`?
- Does `n = 1` give 5?

[[code-tabs]]

All 5 programs compute `26^n` and `21^n` with the same loop and subtract with `+ MOD`. C++, Java and C use 64-bit integers; every product is below `2^60`. JavaScript numbers are exact only up to `2^53`, and both `n` and the products pass that, so the JavaScript program uses `BigInt`. Python would be fine without `+ MOD`, because its `%` is never negative, but the reference keeps it so the code reads the same in every language.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 lines for each length.

[[visual:password-dry-run]]

For `n = 1` and `n = 2` the differences are small and positive. For `n = 7` the difference of the reduced powers is `-769278414`, and adding `1000000007` turns it into `230721593`.

**Time complexity:** O(log n) per question, about 120 multiplications for 2 powers with `n = 10^18`, so O(q · log n) in total. The brute force is O(n) per question.

**Space complexity:** O(1) per question.

Interesting observations:

- **"At least 1" means "all minus none".** The complement turns many cases into 1 subtraction.
- **Independent choices multiply.** `n` places with 26 choices each give `26^n`.
- **A subtraction of remainders can go negative,** even when the true difference is positive.
- **`%` on negatives differs between languages.** Python is never negative; C, C++, Java and JavaScript keep the sign.
- **A remainder of 0 is not a count of 0.** Fermat's theorem makes `n = M - 1` give 0.

How we tested it:

- For `n ≤ 3` our checker lists every password and counts the ones with a vowel, which checks the formula itself.
- Tests with only those `n` where `26^n mod M < 21^n mod M` catch a missing `+ M`.
- Tests with `n` near multiples of `M - 1` give answers near 0.
- Tests with `n` up to `10^18` make the plain loop run out of time.
- The output `235.0` of a float modulus fails already on the samples.

Common mistakes:

- Forgetting `+ MOD` before the last `%`.
- Writing `1e9 + 7` instead of `1000000007`.
- Subtracting `5^n` instead of `21^n`.
- Reading `n` into an `int`.
- Multiplying `n` times instead of using fast power.

Related problems in this chapter: `last-digits-of-power` (fast power mod `10^k`), `mod-ledger-ops` (subtraction mod `M` step by step, with the same `+ M` fix), `sum-of-squares-mod` (a formula with a division, where the inverse of 6 is needed), and `geometric-sum-mod` (a sum of powers, which needs the inverse of `r - 1`).

Interview follow-ups:

- **What if the password needs at least 1 vowel and at least 1 digit, over 36 symbols?** Use inclusion-exclusion: all, minus no vowel, minus no digit, plus neither: `36^n - 31^n - 26^n + 21^n`. Each subtraction needs its `+ M`.
- **What if it needs exactly 1 vowel?** Choose its place (`n` ways), its letter (5 ways), and consonants elsewhere: `n · 5 · 21^(n - 1)`. Reduce `n` mod `M` before multiplying.
- **What if it needs at least 2 vowels?** All minus none minus exactly 1: `26^n - 21^n - n · 5 · 21^(n - 1)`.
- **What if many questions repeat the same large `n`?** Cache the answers in a map from `n` to the result. With `10^4` questions the plain method is already fast, but in a real service the same lengths come up again and again.
- **What if the modulus were up to `10^18`?** Then products of 2 remainders no longer fit in 64 bits, and you need a safe multiply like in `mulmod-big-modulus`.

**Revision card:** at least 1 vowel = `26^n - 21^n`; both by fast power mod `1000000007` (an integer literal), products below `2^60`; print `(a - b + M) % M`; check `n = 1` gives 5.

**Count the opposite when the question says "at least 1", let fast power handle the huge exponent, and give every modular subtraction its `+ M`, because remainders forget which number was bigger.**
