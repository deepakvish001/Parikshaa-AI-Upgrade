## Problem

**A square rangoli of side `v` has `v · v` dots. Meher starts with side `x`, and in each round the new side is the number of dots of the last square. For `q` questions `(x, k)`, print the side after `k` rounds, modulo `M = 1000000007`. Both `x` and `k` can be as large as `10^18`.**

```
Input:
4
3 2
2 5
5 0
1000000007 3

Output:
81
294967268
5
0
```

Side 3 becomes `3 · 3 = 9` after 1 round and `9 · 9 = 81` after 2 rounds. Side 2 after 5 rounds is `2^32 = 4294967296`, and its remainder is `4294967296 - 4 · 1000000007 = 294967268`. With 0 rounds the side 5 does not change. A side of 1000000007 is 0 modulo `M`, and squaring 0 gives 0 again.

## Understand The Problem

Let's not jump to code. The story hides a simple formula, and the whole problem is about **how big the numbers in that formula get**. So first let's name the pieces.

- **The side before any round:** `x`. It can be bigger than `M`, so it is not yet a remainder.
- **1 round:** the new side is the old side times itself. In remainders: `v → v · v mod M`.
- **`k` rounds:** we do that `k` times. `k` is up to `10^18`, so we cannot really do it `k` times.
- **The answer:** the side after `k` rounds, as a remainder from 0 to 1000000006.

Let's watch the side for `x = 3` round by round, and write each side as a power of 3:

| round | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| side | 3 | 9 | 81 | 6561 | 43046721 |
| as a power of 3 | 3^1 | 3^2 | 3^4 | 3^8 | 3^16 |

The power doubles in every round. Squaring `3^4` gives `3^4 · 3^4 = 3^8`, because powers of the same number multiply by adding their exponents: `4 + 4 = 8`. So **after `k` rounds the side is `x^(2^k)`**. The question is really: **compute `x^(2^k) mod M`, where the exponent `2^k` has up to `10^18` binary digits.**

That last sentence is the heart of the problem. Fast power, which we know from earlier stages, computes `a^b mod M` in about `log2(b)` steps. Here `b = 2^k`, so `log2(b) = k`, and `k` can be `10^18`. Fast power on its own is exactly as slow as squaring `k` times. We need 1 more idea, and it is about the exponent, not the base.

> **Note:** In an interview, when a process is "repeat this step `k` times" and `k` is huge, first write the state after `k` steps as a formula. Here it is `x^(2^k)`. Once you see the formula, ask which part of it is too big, the base or the exponent. The answer tells you which tool to use.

The shape of the solution, before we know it:

```
read q -> for each (x, k): reduce x mod M, shrink the exponent 2^k somehow, fast power -> print q lines
```

### Questions about the input

- How many questions? **From 1 to 2 · 10^4.**
- How big is `x`? **From 0 to 10^18.** It fits in a 64-bit integer (`long long` in C++, `long` in Java), not in an `int`. It can be bigger than `M`, so it must be reduced before we multiply it.
- Can `x` be 0, or a multiple of `M`? **Yes.** Then the remainder is 0, and it stays 0 forever.
- How big is `k`? **From 0 to 10^18.** Also 64-bit. `k = 0` means no round at all.
- Can a question repeat? **Yes.** Each copy gets its own line.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- What range? **From 0 to 1000000006.** A remainder modulo `M` is never negative and never equal to `M`.
- Can the answer be 0? **Only when `x` is a multiple of `M`.** `M` is prime, so a product of numbers that are not multiples of `M` is never a multiple of `M`. Squaring a nonzero remainder can never give 0.
- Can any multiplication overflow? This is the question to settle before writing a line of code. We will only ever multiply 2 numbers that are both below `M` (or below `M - 1`). Their product is below `(10^9 + 7)^2`, which is about `1.000000014 · 10^18`. A signed 64-bit integer holds up to about `9.22 · 10^18`. **So every product fits, as long as both factors are already reduced.** The danger is the raw `x`: `x · x` with `x = 10^18` is `10^36`, far past 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, the questions `(3, 2)`, `(2, 5)`, `(5, 0)`, `(1000000007, 3)` → `81`, `294967268`, `5`, `0`.

**Why this example?** It has a question small enough to check with a pencil (`3 → 9 → 81`), a question where the true side passes `M` and has to wrap (`2^32`), a question with no round at all, and a question where `x` is a multiple of `M`. Those are the 4 kinds of questions in the problem.

**Example 2:** `(7, 30)` and `(7, 31)` → `928742408` and `379701286`.

**Why this example?** Here the exponent `2^k` is just past `M - 1`: `2^30 = 1073741824`, while `M - 1 = 1000000006`. This is the first `k` where the way we shrink the exponent matters, and it is where 1 of the common wrong solutions starts to fail. We will come back to it.

**Example 3:** `(1000000000000000000, 1)` → `2401`.

**Why this example?** `x` is `10^18`, the largest allowed value. Squaring it directly overflows any 64-bit type. Reduced first, `10^18 mod M = 49`, and `49 · 49 = 2401`. (It is a nice fact: `10^18 = (10^9 + 7)(10^9 - 7) + 49`.)

**Example 4:** `(1000000006, 60)` → `1`.

**Why this example?** 1000000006 is `-1` modulo `M`. One round gives `(-1) · (-1) = 1`, and 1 stays 1 in every later round. A quick check that any formula we find agrees with what squaring obviously does.

Let's start from round 0 and work Example 1, question `(2, 5)`, by hand:

- Round 0: side `2 = 2^1`.
- Round 1: `2 · 2 = 4 = 2^2`.
- Round 2: `4 · 4 = 16 = 2^4`.
- Round 3: `16 · 16 = 256 = 2^8`.
- Round 4: `256 · 256 = 65536 = 2^16`.
- Round 5: `65536 · 65536 = 4294967296 = 2^32`. That is more than `M`, so we take the remainder: `4294967296 - 4 · 1000000007 = 294967268`.

And question `(3, 2)`: `3 → 9 → 81`, which is `3^4`. Question `(5, 0)`: no round, the side is `5 = 5^1`, and `2^0 = 1` agrees. Question `(1000000007, 3)`: the remainder of the side is 0 from the start, `0 · 0 = 0`, so 0.

Observations:

- **After `k` rounds the side is `x^(2^k)`.** Each round doubles the exponent. A short proof: if the side after `r` rounds is `x^(2^r)`, then the next side is `x^(2^r) · x^(2^r) = x^(2^r + 2^r) = x^(2^(r + 1))`.
- **We may reduce at every step.** The remainder of a product depends only on the remainders of its factors. So the remainder of the side after `k` rounds depends only on `x mod M`.
- **A multiple of `M` stays 0.** If `x mod M = 0`, the answer is 0 for every `k`.
- **The exponent is the problem, not the base.** The base is a number below `M`. The exponent `2^k` has `k + 1` binary digits, up to about `10^18` digits.

**A wrong turn first.** We know a trick for huge exponents: reduce them. A learner who remembers "take everything mod `M`" computes `e = 2^k mod M` with fast power and then prints `b^e mod M`. On Example 2, `(7, 30)`, that gives `e = 1073741824 - 1000000007 = 73741817`, and the answer `7^73741817 mod M`. **But this gives the wrong answer!** The right exponent is `73741818`, so the printed value is exactly the true answer divided by 7 (modulo `M`). The rule for exponents is not "mod `M`". It comes from **Fermat's little theorem**: for a prime `M` and any `b` that is not a multiple of `M`, `b^(M - 1) mod M = 1`. So the powers of `b` repeat every `M - 1` steps: `b^(e + (M - 1)) = b^e · b^(M - 1) = b^e`. **Lesson: the base lives modulo `M`, but the exponent lives modulo `M - 1`.** Reduce each at its own level.

**A second wrong turn.** Another learner computes `2^k` with a shift, `(1LL << k) % (M - 1)`, and it works on every small test. **But this gives the wrong answer for `k ≥ 63`!** `1LL << 63` is already past the largest `long long`, and in C++ a shift by 64 or more is undefined behaviour. On x86 the hardware uses only the last 6 bits of the shift count, so `1LL << 64` behaves like `1LL << 0 = 1`. **Lesson: `2^k` for a big `k` is a power like any other; compute `2^k mod (M - 1)` with fast power, never as a raw number.**

### Brute force

The plain way follows the story: square the side `k` times, taking the remainder each time.

```
for each question (x, k):
    v = x mod M
    repeat k times:
        v = v * v mod M
    print v
```

It is clearly correct: it is the game itself. Every product has both factors below `M`, so it fits in 64 bits.

How slow is it? 1 question with `k = 10^18` needs `10^18` multiplications. At about `10^9` simple steps per second that is about 30 years, for 1 question, and there can be `2 · 10^4` of them. Our largest tests have `k` near `10^18` on every line, so the C++ version does not finish any of them. It is a fine checker for tests with small `k`, and that is how we use it.

Can fast power save the brute force? Fast power computes `x^B` in about `log2(B)` steps. With `B = 2^k`, that is `k` steps again, the same as squaring `k` times. In fact, squaring `k` times **is** fast power on the exponent `2^k`. We must make the exponent itself smaller.

### Optimal

Let `b = x mod M`. We need `b^(2^k) mod M`.

**Case 1: `b = 0`.** The answer is 0. (`0` to any positive power is 0, and `2^k ≥ 1`.)

**Case 2: `b ≠ 0`.** `M` is prime and `b` is not a multiple of `M`, so Fermat's little theorem gives `b^(M - 1) ≡ 1 (mod M)`. Write `2^k = t · (M - 1) + e` with `e = 2^k mod (M - 1)`. Then

```
b^(2^k) = (b^(M - 1))^t · b^e ≡ 1^t · b^e = b^e   (mod M)
```

So the answer is `b^e mod M`, and `e` is below `M - 1 = 1000000006`. Both `e` and the answer come from ordinary fast power:

- `e = 2^k mod (M - 1)`: fast power with base 2, exponent `k` (up to `10^18`, about 60 binary digits) and modulus `M - 1`.
- `answer = b^e mod M`: fast power with base `b`, exponent `e` (about 30 binary digits) and modulus `M`.

About 90 squarings in all, instead of `10^18`.

Let's walk Example 2, `(7, 30)`. `b = 7`. `2^30 = 1073741824`, and `1073741824 - 1000000006 = 73741818`, so `e = 73741818`. The answer is `7^73741818 mod M = 928742408`. For `(7, 31)`, `e = 2 · 73741818 = 147483636` (still below `M - 1`), and `7^147483636 mod M = 379701286`. And the 2 answers agree with each other: the second must be the square of the first, and `928742408^2 mod M` is indeed `379701286`.

Example 1 again, with the formula: `(3, 2)` has `e = 4`, `3^4 = 81`. `(2, 5)` has `e = 32`, `2^32 mod M = 294967268`. `(5, 0)` has `e = 2^0 = 1`, `5^1 = 5`. `(1000000007, 3)` has `b = 0`, answer 0. Same as the hand run.

**Fast power, traced once.** Let's watch the loop compute `2^32 mod M` for the question `(2, 5)`. The exponent 32 is `100000` in binary: 6 binary digits, only the top one is 1.

| step | last bit of `exp` | `result` after the step | `base` after squaring | `exp` after the shift |
|---|---|---|---|---|
| 1 | 0 | 1 | 4 | 16 |
| 2 | 0 | 1 | 16 | 8 |
| 3 | 0 | 1 | 256 | 4 |
| 4 | 0 | 1 | 65536 | 2 |
| 5 | 0 | 1 | 294967268 | 1 |
| 6 | 1 | 294967268 | (not needed) | 0 |

Look at the `base` column: 4, 16, 256, 65536, 294967268. Those are exactly the sides of the game after rounds 1 to 5. For an exponent `2^k`, fast power does nothing but square the base `k` times. This is why fast power cannot rescue the brute force, and why we must shrink the exponent first. After the shrink, `e` is a number below `10^9`, with at most 30 binary digits, and the loop has at most 30 steps.

**Does `b = 0` really need its own case?** Here, by luck, no. `M - 1 = 1000000006 = 2 · 500000003`, and 500000003 is a prime. `2^k` can never be a multiple of `2 · 500000003`, so `e` is never 0, and `0^e = 0` comes out right by itself. But that is a fact about this one modulus and this one base 2. In a tower like `a^(b^c)` the reduced exponent can be 0, and then `0^0` would print 1 where the true answer is 0. Fermat only speaks about `b` that are not multiples of `M`. **So keep the `b = 0` check: it says exactly where the theorem applies.**

> **Note:** Fermat's little theorem needs 2 things: `M` prime, and `b` not a multiple of `M`. Both hold here (after the `b = 0` check). For a modulus that is not prime, the exponent rule changes (Euler's theorem, and more care when `b` and the modulus share a factor). That belongs to a later stage.

**C++.**

```cpp
long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each question (x, k):
long long b = x % MOD;
long long e = power_mod(2, k, MOD - 1);
long long ans = (b == 0) ? 0 : power_mod(b, e, MOD);
```

`x` and `k` are read as `long long`, because both reach `10^18`. Inside `power_mod`, `result` and `base` are always below `m ≤ 1000000007`, so `result * base` and `base * base` are below about `1.000000014 · 10^18`: no overflow. The first line `base %= m` makes this true even if a caller passes a big base. The name is `power_mod`, not `pow`, so it does not clash with the `pow` of `<cmath>`.

**Java.**

```java
static long powerMod(long base, long exp, long m) {
    long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each question (x, k):
long b = x % MOD;
long e = powerMod(2, k, MOD - 1);
long ans = (b == 0) ? 0 : powerMod(b, e, MOD);
```

Java's `long` is 64-bit, and the same bound holds: both factors below `M`, so each product is below about `1.000000014 · 10^18`. `x` and `k` are never negative here, so `%` gives a value from 0 to `m - 1`. In Java an overflow does not crash; it wraps silently. That is why the reduction `base %= m` comes **before** the first multiply.

**Why is it correct?** Two facts. First, the side after `k` rounds is `x^(2^k)`, and its remainder equals `b^(2^k) mod M` with `b = x mod M`, because remainders can be taken before multiplying. Second, for `b ≠ 0` Fermat lets us replace the exponent `2^k` by any number with the same remainder modulo `M - 1`, and `e = 2^k mod (M - 1)` is such a number. For `b = 0` the answer is 0. The fast power itself is the usual loop: it keeps `result · base^exp` equal to the wanted power at every step, while `exp` loses 1 binary digit per step.

**Complexity boxes.** The brute force is O(k) per question, which is hopeless. What could be better? O(log of the exponent) is what fast power gives, but the exponent is `2^k`, so that is O(k) again. The step that helps is to make the exponent small first: computing `e` costs O(log k), about 60 steps, and then `b^e` costs O(log M), about 30 steps. So O(log k + log M) per question, O(q · log k) in all. We cannot do better than reading the `2q` numbers anyway.

**A different way to see it.** Write `ord` for the smallest `d ≥ 1` with `b^d ≡ 1`. The powers of `b` go round a circle of length `ord`, and Fermat says `ord` divides `M - 1`. Reducing the exponent modulo `M - 1` is reducing it modulo a multiple of the circle length, which is always safe. We do not need `ord` itself, only a number it divides, and `M - 1` is that number for every nonzero `b` at once.

## Writing The Solution

If the 2 reductions are clear, the code is short. Sanity checks first:

- Are `x` and `k` read into 64-bit variables?
- Is `x` reduced modulo `M` **before** any multiplication?
- Is the exponent reduced modulo `M - 1`, not `M`?
- Is `2^k mod (M - 1)` computed with fast power, never with a shift?
- Is the `b = 0` case handled before Fermat is used?
- Does every product have both factors below the modulus, so it stays below about `10^18`?
- Is `MOD` written as the integer `1000000007`, not as `1e9 + 7`? (`1e9 + 7` is a `double` in C++ and Java; in an integer expression it brings floating point in.)
- Are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have `2 · 10^4` lines of 2 numbers with 19 digits each, about 800 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A small script that makes random questions with `x` up to `10^18` and `k` up to 60, runs the fast solution and the brute force, and compares the outputs, finds both wrong turns at once: any `k ≥ 30` catches the exponent taken modulo `M`, and any `k ≥ 63` catches the shift. It also finds a missing reduction of `x`, because random `x` up to `10^18` overflow on the first multiply.

[[code-tabs]]

The C++, Java and C versions are the same program: read `q`, then for each question reduce `x`, compute `e` with 1 fast power and the answer with another. The Python version uses Python's built-in `pow(b, e, m)`, which is the same fast power written in C; Python's integers never overflow, but the 2 reductions are still needed to keep the exponent small. JavaScript stores numbers as 64-bit floats, exact only up to `2^53`, about `9 · 10^15`. `x` and `k` go up to `10^18`, and a product of 2 remainders up to `10^18` too, so the JavaScript version uses `BigInt` for the whole computation.

## Testing / Reflection

Let's run the code on Sample 1. For each question we watch `x` reduced to `b`, the exponent `2^k` reduced to `e`, and the answer `b^e`.

[[visual:squaring-rounds-dry-run]]

The 4 questions give `e = 4, 32, 1, 8` and the answers 81, 294967268, 5 and 0. For the last question `e` is 8, but `b = 0`, so the answer is 0.

**Time complexity:** O(log k) to compute `e` and O(log M) to compute `b^e`, so O(log k + log M) per question and O(q · (log k + log M)) in all: about `2 · 10^4 · 90 ≈ 2 · 10^6` multiplications in the largest test, against up to `10^18` per question for the brute force.

**Space complexity:** O(1) per question, plus the output string.

Interesting observations:

- **Repeating a step `k` times can be a closed formula.** Here `k` squarings are 1 power, `x^(2^k)`. Write the state after `k` steps before you code the steps.
- **A number and its exponent live at different levels.** The base is reduced modulo `M`, the exponent modulo `M - 1`. Mixing the levels is the most common bug in power towers.
- **Fast power is not always fast.** It is fast in the size of the exponent's digits. An exponent with `10^18` digits makes it as slow as the brute force.
- **0 is special.** Fermat says nothing about multiples of `M`, so a reduced exponent must never decide the answer for `b = 0`.
- **10^18 mod M = 49.** A large input reduced first becomes a small, safe number.

How we tested it:

- The brute force, squaring `k` times, checked every test with `k` up to 1000.
- `k = 29, 30, 31` with `x = 2` catch the exponent taken modulo `M`.
- `k = 62, 63, 64` catch `1LL << k`.
- `x = 3 · 10^9` and `x` near `10^18` catch a missing reduction of `x`.
- Multiples of `M` (`1000000007`, `2000000014`, `0`) check the answer 0; `M - 1` and `M + 1` check the values `-1` and `1`.
- `k = 0` checks that no round leaves `x mod M`.
- `2 · 10^4` questions with `k` near `10^18` catch squaring `k` times: the C++ brute force does not finish even 1 of them.

Common mistakes:

- Reducing the exponent modulo `M` instead of `M - 1`.
- Building `2^k` as `1LL << k` or as a `double`.
- Multiplying `x` before reducing it, so `x · x` overflows.
- Forgetting `k = 0`: `2^0 = 1`, so the answer is `x mod M`, not 1.
- Writing `MOD` as `1e9 + 7`.
- Squaring `k` times.

Related problems in this chapter: `power-tower-mod-prime` (the same exponent reduction for `a^(b^c)`, where the reduced exponent can be 0), `fibonacci-at-huge-n` (another huge-`n` problem, solved with a matrix power) and `geometric-sum-mod` (a sum of powers with a huge `n`).

Interview follow-ups:

- **What if each round cubes the side instead?** Then the side after `k` rounds is `x^(3^k)`, and the same method works with `e = 3^k mod (M - 1)`.
- **What if the modulus is not prime, say `10^9`?** Fermat no longer applies. Euler's theorem replaces `M - 1` by `φ(m)` when `b` and `m` share no factor, and the general case needs more care. That belongs to a later stage.
- **What if each round is `v → v · v + 1`?** Then there is no closed formula like `x^(2^k)`, and no exponent to shrink. With `k` up to `10^18` you would look for a cycle in the values instead.
- **What if many questions share the same `x`?** Each question still costs only O(log k). Nothing needs to be shared.
- **What if `M - 1` had to be used as a modulus for a big product?** Here the factors of the exponent's fast power are below `M - 1`, so the same 64-bit bound holds. For a modulus near `10^18` you would need a 128-bit multiply.

**Revision card:** side after `k` rounds = `x^(2^k)`; `b = x mod M`; `b = 0` gives 0; else `e = 2^k mod (M - 1)` by fast power, answer `b^e mod M` by fast power; O(log k) per question; every product has both factors below `M`, so 64 bits are enough.

**When the exponent itself is too big for fast power, shrink it with Fermat: modulo `M - 1`, not modulo `M`, and only for a base that is not a multiple of `M`.**
