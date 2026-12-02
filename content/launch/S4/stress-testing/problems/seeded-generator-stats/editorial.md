## Problem

**Run the generator `x[i] = (A · x[i-1] + C) mod M` with `M = 2^31 - 1`, starting from the seed `x[0]`, for `i = 1..n`, and turn each `x[i]` into `v[i] = lo + (x[i] mod (hi - lo + 1))`. Print the smallest, the largest and the sum of `v[1..n]`.**

```
Input:
9 5 24 31 -9 9

Output:
-7 7 -2
```

From the seed 31: `x[1] = 5 · 31 + 24 = 179`, `x[2] = 5 · 179 + 24 = 919`, and so on. The width is `9 - (-9) + 1 = 19`, so `v[1] = -9 + 179 mod 19 = -9 + 8 = -1`. The 9 values are `-1, -2, -7, 6, -5, -3, 7, 0, 3`: the smallest -7, the largest 7, the sum -2.

## Understand The Problem

This is the third file of every stress test: **the generator**. A stress test makes thousands of random inputs, and when one of them breaks your program you must be able to make **exactly that input again**, to print it, shrink it and debug it. That is what a seed is for. A seeded generator is a formula: the same seed always gives the same numbers.

The formula here is the oldest one in use, a **linear congruential generator**. The task is to implement it exactly, and "exactly" hides 4 traps that small samples never show:

- **Which `x` is the first value?** `x[0]` is the seed, and it is never shown. The first value comes from `x[1]`.
- **How big is `A · x[i-1]`?** Both are below `2^31`, so the product is below `2^62`. That fits in a signed 64-bit integer (up to about `9.2 · 10^18`), but not in 32 bits.
- **How wide is the range?** `hi - lo + 1` can be `2 · 10^9 + 1`. That still fits in a 32-bit `int` (up to about `2.1 · 10^9`), but only just, and the values `lo + ...` can be anywhere in `-10^9 .. 10^9`.
- **How big is the sum?** Up to `10^6 · 10^9 = 10^15` in size. That needs 64 bits.

The shape of the solution:

```
x = seed -> repeat n times: x = (A·x + C) mod M (64-bit); v = lo + x mod width; update min, max, sum -> print
```

> **Note:** The output is only 3 numbers, but the work is `n = 10^6` steps. That is on purpose: printing a million values would make the output huge. Many real tasks give the input as a generator for the same reason.

### Questions about the input

- How many values? **From 1 to 10^6.**
- What are `A`, `C` and the seed? **Integers from 0 to `M - 1`.** `A = 0` or `C = 0` are allowed, and they give odd sequences (constant, or stuck at 0); the formula still holds.
- What are `lo` and `hi`? **From -10^9 to 10^9, with `lo ≤ hi`.** `lo = hi` is allowed: then every value is `lo`.

### Questions about the output

- Is there always an answer? **Yes,** since `n ≥ 1`.
- Do we store the values? **No need.** A running min, max and sum is enough.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `9 5 24 31 -9 9` → `-7 7 -2`.

**Why this example?** Every step is small enough to do on paper, and the values are spread over a range with negatives, so all 3 outputs say something.

**Example 2:** `6 13 49 60 1 6` → `1 6 21`.

**Why this example?** It is a dice: values from 1 to 6. The 6 values are `2, 3, 4, 5, 6, 1`. Look at the seed: `60 mod 6 = 0`, so the seed's own value would be 1, the same as the last value. A program that starts from the seed shows `1, 2, 3, 4, 5, 6`, a different order but the **same** min, max and sum. The sample cannot see that bug.

**Example 3:** `1 65536 0 65536 0 9` → `2 2 2`.

**Why this example?** `A · x[0] = 65536 · 65536 = 2^32`. In 64 bits, `2^32 mod (2^31 - 1) = 2`, so `v[1] = 2`. In unsigned 32-bit arithmetic `2^32` is 0, so a 32-bit program prints `0 0 0`. 1 step is enough to break it, and none of the samples has a product this big.

Let's run Example 1 from the seed:

- `x[0] = 31` (not shown).
- `x[1] = 5 · 31 + 24 = 179`. `179 = 9 · 19 + 8`, so `v[1] = -9 + 8 = -1`. min -1, max -1, sum -1.
- `x[2] = 5 · 179 + 24 = 919`. `919 mod 19 = 7`, `v[2] = -2`. min -2, sum -3.
- `x[3] = 4619`, `v[3] = -7`. min -7, sum -10.
- `x[4] = 23119`, `v[4] = 6`. max 6, sum -4.
- The rest: `v = -5, -3, 7, 0, 3`. max 7, and the sum ends at -2.

All of these `x` stay far below `M`, so `mod M` never changed anything yet. With bigger `A` it changes the value at every step.

Observations:

- **The work is a plain loop of `n` steps;** there is nothing to speed up. The whole problem is in the details.
- **The order matters:** update `x` first, then turn it into a value.
- **Every intermediate size must be planned:** product, width, sum.
- **A running min, max and sum** replace a list of `10^6` values.

### Brute force

The plainly correct way writes the definition out and lets Python's exact big integers do the arithmetic:

```
x = seed, values = empty list
repeat n times:
    x = (A * x + C) mod M
    append lo + x mod (hi - lo + 1) to values
print min(values), max(values), sum(values)
```

In Python an integer never overflows, so `A * x` is exact whatever its size, and `sum` is exact too. It keeps all `n` values, which costs memory, but it is impossible to get the sizes wrong. That is our `brute.py`. In a C++ stress test the same brute uses `__int128` for the product; in Java, `BigInteger`.

### The tempting fast versions, and why the samples do not catch them

In all 3 samples `A` and the seed are small, every product `A · x + C` stays below `2^31`, the ranges are short and the sums are tiny. So these 4 versions pass all of them:

**Tempting version 1: unsigned 32-bit.** "`x < 2^31`, so `unsigned` is enough, and unsigned overflow is even defined." It is defined, but it is wrong: an unsigned product keeps only its low 32 bits. **This gives the wrong answer** as soon as `A · x + C ≥ 2^32`, which for random `A` and `x` is almost every step.

**Tempting version 2: Java `int`.** `int x; x = (A * x + C) % M;` The product wraps around in 32 bits, often to a negative number. Java's `%` keeps the sign of the left side, so `x` becomes negative, and `lo + x % width` falls **below `lo`**. This is the classic "negative mod" bug: a value outside the range that the formula promised.

**Tempting version 3: starting from the seed.** The loop uses `x` first and updates it after, so it shows `x[0] .. x[n-1]`. On every sample the seed's value equals the last value (`v` of `x[0]` equals `v` of `x[n]`), so min, max and sum match. **On most inputs they do not.**

**Tempting version 4: an `int` sum.** Each value fits in an `int`, so the sum "should" too. 3 values of `10^9` already make `3 · 10^9 > 2^31 - 1`.

> **Note:** 3 of these 4 bugs are about the **size** of numbers, not about logic. A stress test finds them only if its generator uses large values. "Small tests" should mean a small `n`, not small `A` and `x`.

### How a stress test finds it

Here the stress generator has a twist: it keeps `n` tiny (1 to 5 values) but picks `A`, `C` and the seed from the **full range** `0 .. M - 1`. A small `n` keeps the failing test short; full-range values make the size bugs show up at once. Here is the loop in C++ for version 1:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll M = 2147483647LL;

// brute: 128-bit product, every value stored, then min / max / sum of the list
string brute(ll n, ll A, ll C, ll x, ll lo, ll hi) {
    vector<ll> v;
    for (ll i = 0; i < n; i++) {
        x = (ll)(((__int128)A * x + C) % M);
        v.push_back(lo + x % (hi - lo + 1));
    }
    return to_string(*min_element(v.begin(), v.end())) + " " +
           to_string(*max_element(v.begin(), v.end())) + " " + to_string(accumulate(v.begin(), v.end(), 0LL));
}

string fast(ll n, ll A, ll C, ll x0, ll lo, ll hi) {  // the idea we doubt: 32-bit unsigned
    unsigned a = A, c = C, x = x0;
    ll mn = hi, mx = lo, s = 0;
    for (ll i = 0; i < n; i++) {
        x = (a * x + c) % (unsigned)M;
        ll v = lo + x % (hi - lo + 1);
        mn = min(mn, v), mx = max(mx, v), s += v;
    }
    return to_string(mn) + " " + to_string(mx) + " " + to_string(s);
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        ll n = 1 + rng() % 5;                         // few values...
        ll A = rng() % M, C = rng() % M, x = rng() % M;  // ...but the FULL range of A, C, x0
        ll lo = (ll)(rng() % 21) - 10, hi = lo + rng() % 10;
        if (brute(n, A, C, x, lo, hi) != fast(n, A, C, x, lo, hi)) {
            printf("seed %d: %lld %lld %lld %lld %lld %lld\nbrute %s\nfast  %s\n", seed, n, A, C, x, lo, hi,
                   brute(n, A, C, x, lo, hi).c_str(), fast(n, A, C, x, lo, hi).c_str());
            return 0;
        }
    }
    puts("no difference found");
}
```

And in Java for version 2, with `BigInteger` as the brute:

```java
import java.math.BigInteger;
import java.util.*;

public class Stress {
    static final long M = 2147483647L;

    static String brute(long n, long A, long C, long x, long lo, long hi) {  // BigInteger: no overflow
        BigInteger bx = BigInteger.valueOf(x);
        List<Long> v = new ArrayList<>();
        for (long i = 0; i < n; i++) {
            bx = bx.multiply(BigInteger.valueOf(A)).add(BigInteger.valueOf(C)).mod(BigInteger.valueOf(M));
            v.add(lo + bx.longValue() % (hi - lo + 1));
        }
        long s = 0;
        for (long t : v) s += t;
        return Collections.min(v) + " " + Collections.max(v) + " " + s;
    }

    static String fast(long n, long A, long C, long x0, long lo, long hi) {  // the idea we doubt: int state
        int a = (int) A, c = (int) C, x = (int) x0;
        long mn = hi, mx = lo, s = 0;
        for (long i = 0; i < n; i++) {
            x = (a * x + c) % (int) M;
            long v = lo + x % (hi - lo + 1);
            mn = Math.min(mn, v); mx = Math.max(mx, v); s += v;
        }
        return mn + " " + mx + " " + s;
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            long n = 1 + rng.nextInt(5);
            long A = rng.nextInt((int) M), C = rng.nextInt((int) M), x = rng.nextInt((int) M);
            long lo = rng.nextInt(21) - 10, hi = lo + rng.nextInt(10);
            String want = brute(n, A, C, x, lo, hi), got = fast(n, A, C, x, lo, hi);
            if (!want.equals(got)) {
                System.out.println("seed " + seed + ": " + n + " " + A + " " + C + " " + x + " " + lo + " " + hi);
                System.out.println("brute " + want + "\nfast  " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

Both stop at the very first seed. The C++ loop prints `1 2135392492 946286477 1857819721 0 3`: brute `2 2 2`, fast `1 1 1`. The Java loop prints `1 215764588 880641847 874970313 10 14`: brute `14 14 14`, fast `10 10 10`. With random full-range `A` and `x`, the product passes 32 bits on nearly every step.

Those numbers are hard to reason about, so **shrink** them: keep `n = 1`, set `C = 0`, and make `A` and the seed as small as possible while the 2 programs still disagree. The smallest failing tests are:

- **Unsigned 32-bit:** `1 65536 0 65536 0 9`. `A · x = 2^32`: brute `2 2 2`, fast `0 0 0`.
- **Java `int`:** `1 2 0 1073741824 0 9`. `A · x = 2^31` wraps to `-2^31`, then `% M` gives -1 and `v = -1`, below `lo = 0`: brute `1 1 1`, fast `-1 0 -1`.
- **Starting from the seed:** `1 0 0 1 0 9`. `x[1] = 0`, so the brute shows 0; the wrong loop shows the seed 1: brute `0 0 0`, fast `1 1 1`. A normal small-range stress loop finds this one too.
- **`int` sum:** `3 0 0 0 1000000000 1000000000`. 3 values of `10^9`: brute sum 3000000000, fast -1294967296. Here the generator needs `lo` and `hi` near `10^9`, so add a mode for that.

Each shrunk test is 1 line you can check with a calculator, and each one names its bug.

In a contest you often keep the 3 parts as 3 separate programs instead of 1 file: a generator that reads a seed and prints 1 test, the brute, and your fast solution. A small script then runs, for seed 1, 2, 3 and so on, the generator into a file, both programs on that file, and stops when the 2 outputs differ (with the compare rules of `compare-two-outputs`). The seed is what makes this work: when the script stops at seed 4127, you run the generator with 4127 again and get the same test, as often as you like, while you add prints to your code. A generator that used the clock or an unseeded random device would show you a failure once and never again. This is also why the generator in this problem is a formula and not a library call: the same formula gives the same numbers in C++, Java and Python, so a test found in 1 language can be replayed in another.

### Optimal

The correct program is the loop itself, with every size planned:

```
x = seed (64-bit), width = hi - lo + 1 (64-bit)
mn = hi, mx = lo, s = 0 (64-bit)
repeat n times:
    x = (A * x + C) mod M        // A * x < 2^62: fits in a signed 64-bit integer
    v = lo + x mod width          // x >= 0, so x mod width >= 0 and v is in lo..hi
    mn = min(mn, v); mx = max(mx, v); s = s + v
print mn, mx, s
```

**Why is it correct?** Each step computes exactly the definition: `A · x` is below `(2^31 - 1)^2 < 2^62`, and `A · x + C` is below `2^62 + 2^31`, still far below `2^63`, so nothing overflows and `%` gives the true remainder. Since `x ≥ 0` and `width ≥ 1`, `x mod width` is in `0 .. width - 1`, so `v` is in `lo .. hi`. Starting `mn` at `hi` and `mx` at `lo` is safe because every `v` is in that range: after the first value, `mn` and `mx` are both real values. The sum of at most `10^6` values of size at most `10^9` is at most `10^15` in size.

**C++: `long long` for every variable.**

```cpp
long long n, A, C, x, lo, hi;
cin >> n >> A >> C >> x >> lo >> hi;
const long long M = 2147483647LL;
long long width = hi - lo + 1;
long long mn = hi, mx = lo, s = 0;
for (long long i = 1; i <= n; i++) {
    x = (A * x + C) % M;
    long long v = lo + x % width;
    if (v < mn) mn = v;
    if (v > mx) mx = v;
    s += v;
}
cout << mn << " " << mx << " " << s << "\n";
```

Reading `A` and `x` as `long long` is the whole fix: then `A * x` is a 64-bit multiplication. If `A` were an `int` and `x` a `long long`, it would still be fine, because C++ converts `A` to `long long` first; if both were `int`, the product would overflow before any conversion.

**Java: `long` for every variable.**

```java
long n = in.nextLong(), A = in.nextLong(), C = in.nextLong(), x = in.nextLong();
long lo = in.nextLong(), hi = in.nextLong();
final long M = 2147483647L;
long width = hi - lo + 1;
long mn = hi, mx = lo, s = 0;
for (long i = 1; i <= n; i++) {
    x = (A * x + C) % M;
    long v = lo + x % width;
    if (v < mn) mn = v;
    if (v > mx) mx = v;
    s += v;
}
System.out.println(mn + " " + mx + " " + s);
```

Java has no unsigned trap, but its `int` wraps silently, and `%` of a negative number is negative. With everything in `long`, `x` never goes negative.

## Writing The Solution

Sanity checks first:

- Are `A`, `C`, `x`, `lo`, `hi`, the width and the sum all 64-bit?
- Is `x` updated **before** it is turned into a value, so `x[0]` is never shown?
- Is the value `lo + x % width`, with `width = hi - lo + 1`?
- Do `mn` and `mx` start at values that the first real value will replace correctly?
- Does Example 3, `1 65536 0 65536 0 9`, print `2 2 2`?

[[code-tabs]]

All 5 programs run the same loop. C, C++ and Java use 64-bit integers throughout. Python's integers are exact by themselves, and its loop of `10^6` steps takes well under half the time limit. JavaScript numbers are exact only up to `2^53`, below the `2^62` of `A · x`, so the JavaScript version splits `A` into 2 halves of 16 bits: `A · x mod M` becomes `((A_high · x) mod M) · 2^16 + A_low · x`, and every piece stays below `2^47`.

## Testing / Reflection

Let's run the code on Example 1 and watch `x`, the value and the 3 running stats.

[[visual:seed-dry-run]]

`x` grows 179, 919, 4619 and so on, each one turned into a value between -9 and 9 by `mod 19`. The running min reaches -7 at the third value and the max reaches 7 at the seventh; the sum ends at -2.

**Time complexity:** O(n), 1 multiplication and 2 remainders per value, about `3 · 10^6` operations for `n = 10^6`.

**Space complexity:** O(1). The brute force keeps all values, O(n).

Interesting observations:

- **A seed makes randomness repeatable,** which is exactly what a stress test needs to replay a failure.
- **Size bugs need large values, not large `n`.** 1 step with a big `A` is enough to break a 32-bit program.
- **"Defined" is not "correct".** Unsigned overflow is defined in C++ and int overflow in Java, and both give wrong numbers.
- **A wrapped `int` turns into a negative mod,** and the value leaves its range.
- **The seed is not a value.** A loop that shows first and updates after is off by 1.

How we tested it:

- The brute, with exact big integers, checked every small test.
- Tests with `A`, `C` and the seed near `M` catch 32-bit products, unsigned or signed.
- Tests where the seed's value differs from `v[n]` catch "starting from the seed".
- Tests with `lo` and `hi` near `10^9` and `n = 10^6` catch an `int` sum.
- `A = 0`, `A = 1`, `lo = hi` and the widest range check the corners of the formula.

Common mistakes:

- Keeping `x` or `A` in 32 bits.
- Using the seed as the first value.
- Keeping the sum in an `int`.
- Writing `x % (hi - lo)` instead of `x % (hi - lo + 1)`, which never produces `hi`.
- Starting `mn` or `mx` at 0, which is wrong when all values are negative or all positive.

Related problems in this chapter: `coin-greedy-counterexample` (a full stress loop with a seeded generator), `compare-two-outputs` (the compare step), and `floor-and-ceil-mean` (where small random tests miss the size bugs too).

Interview follow-ups:

- **Why `M = 2^31 - 1`?** It is a prime, so with a good `A` (like 48271) and `C = 0` the sequence runs through every value from 1 to `M - 1` before it repeats.
- **What if `M` were close to `2^63`?** Then `A · x` does not fit in 64 bits. Use `__int128` in C++, `Math.multiplyHigh` or `BigInteger` in Java, or a "multiply by halves" trick like the JavaScript reference.
- **Can you jump straight to `x[10^18]`?** Yes: the step `x → A·x + C` is an affine map, and composing it with itself is fast exponentiation on pairs `(A, C)`, about 60 steps.
- **Why not use the language's own random library in a stress test?** You can, with a fixed seed. But its numbers differ between languages and even between versions, so a failing seed found in C++ does not reproduce in Java. A formula you write yourself is the same everywhere.

**Revision card:** 64-bit everywhere; `x = (A·x + C) % M` first, then `v = lo + x % (hi - lo + 1)`; running min, max, sum; the seed is not a value; stress with tiny `n` and full-range `A`, `x`.

**A generator must be exact before it can be trusted: plan the size of every product and sum, and remember that a stress test finds size bugs only when its random numbers are big.**
