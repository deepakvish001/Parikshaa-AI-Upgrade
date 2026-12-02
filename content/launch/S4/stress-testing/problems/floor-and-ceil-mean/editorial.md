## Problem

**Given `n` integers `a[1..n]` (they can be negative and as large as 10^12 in size), print the floor and the ceiling of their mean `(a[1] + ... + a[n]) / n`, exactly.**

```
Input:
7
12 -5 7 0 -3 9 3

Output:
3 4
```

The sum is `12 - 5 + 7 + 0 - 3 + 9 + 3 = 23`, and `23 / 7` is about 3.29. Rounded down that is 3, rounded up 4.

## Understand The Problem

The task looks like 1 line of code: add, divide, round. And that is exactly why it is in the stress testing chapter. **The 1-line versions pass every sample and fail on hidden tests**, for 3 different reasons, and none of them shows up on small positive numbers.

First, the 2 words:

- **Floor** of `x`: the largest integer `≤ x`. `⌊3.29⌋ = 3`, `⌊-3.5⌋ = -4`, `⌊-3⌋ = -3`.
- **Ceiling** of `x`: the smallest integer `≥ x`. `⌈3.29⌉ = 4`, `⌈-3.5⌉ = -3`, `⌈-3⌉ = -3`.

Look at `-3.5` again. Its floor is -4, which is **further from 0**. Many people think "rounding down" means "drop the part after the point", which gives -3. That is called **truncation**, rounding towards 0, and for negative numbers it is the ceiling, not the floor.

The shape of the solution:

```
s = a[1] + ... + a[n]   (exact, 64-bit) -> floor(s / n) and ceil(s / n) with integer arithmetic only
```

> **Note:** "Round down" means towards minus infinity, not towards 0. For positive numbers the 2 are the same, which is why a bug here hides until a negative sum shows up.

### Questions about the input

- How many values? **From 1 to 2 · 10^5.**
- How big is a value? **From -10^12 to 10^12.** Already 1 value does not fit in a 32-bit `int`.
- How big is the sum? **Up to `2 · 10^5 · 10^12 = 2 · 10^17` in size.** A 64-bit integer holds about `9.2 · 10^18`, so `long long` / `long` is safe. A `double` holds integers exactly only up to `2^53`, about `9 · 10^15`, so it is **not** safe.
- Can the sum be negative? **Yes,** and it can be negative and divisible by `n`, or negative and not divisible. Those are 2 different cases for many wrong programs.

### Questions about the output

- Is there always an answer? **Yes,** since `n ≥ 1`.
- When are the 2 numbers equal? **Exactly when `n` divides the sum.** Otherwise the ceiling is the floor plus 1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `12 -5 7 0 -3 9 3` → `3 4`.

**Why this example?** It has losses, but the sum is positive, 23. It is the case where every simple formula works, so it shows the plain idea: add everything, then divide.

**Example 2:** `-3 -4` → `-4 -3`.

**Why this example?** The sum is -7, not divisible by 2. The mean is -3.5. C++ and Java compute `-7 / 2 = -3`, which is the ceiling, not the floor. This test is not among the samples.

**Example 3:** `-3 -3 -3 -3` → `-3 -3`.

**Why this example?** The sum is -12, divisible by 4. The mean is exactly -3, so both answers are -3. A program that "fixes" negative sums by subtracting 1 every time gets this one wrong.

Let's run Example 1 from the start:

- Day 1: `s = 12`.
- Day 2: `s = 12 - 5 = 7`.
- Day 3: `s = 14`. Day 4: `s = 14`. Day 5: `s = 11`. Day 6: `s = 20`. Day 7: `s = 23`.
- `23 = 3 · 7 + 2`, so the mean is between 3 and 4: floor 3, ceiling 4.

Observations:

- **The sum is the only thing that matters.** Once we have `s`, the answer depends only on `s` and `n`.
- **The rounding direction depends on the sign of `s`** in C++ and Java, because their `/` truncates.
- **Divisible and not divisible behave differently.** Any fix must check `s % n != 0`.
- **The numbers are too big for `int` and for `double`.** Only 64-bit integers are exact here.

### Brute force

The plainly correct way keeps the mean as an exact fraction. Python has one built in:

```
mean = Fraction(sum of a, n)
print floor(mean), ceil(mean)
```

`Fraction` stores numerator and denominator as exact integers, and `math.floor` and `math.ceil` on a `Fraction` are exact. There is no rounding anywhere, so there is nothing to get wrong. It is a bit slower per step than plain integers, but it is still O(n), and it is our `brute.py`.

For a stress test in C++ or Java, where there is no `Fraction`, an even simpler brute works for small sums: **walk `k` until it passes the mean.** The floor is the largest `k` with `k · n ≤ s`, and the ceiling is the smallest `k` with `k · n ≥ s`. With `|s| ≤ 20` a loop from -1000 is instant, and it uses only multiplication and comparison, which have no rounding direction to get wrong.

### The tempting fast versions, and why the samples do not catch them

All 3 samples have a **positive** sum (23, 2 and 14) and small values. Here are 4 versions that pass all 3 of them.

**Tempting version 1: the school idiom.** `floor = s / n` and `ceil = s / n + (s % n != 0)`. For `s ≥ 0` it is perfect. **But this gives the wrong answer!** For `s = -7`, `n = 2`, C++ gives `s / n = -3` and `s % n = -1`, so it prints `-3 -2`. The truth is `-4 -3`. Both numbers are wrong, each by 1.

**Tempting version 2: a patch for negatives.** "For negative `s`, `/` rounds the wrong way, so subtract 1." That fixes `-7 / 2`: `-3 - 1 = -4`. **But it breaks when `n` divides `s`.** For `-12 / 4` it gives `-3 - 1 = -4`, and the true floor is -3. The patch forgot the `s % n != 0` condition.

**Tempting version 3: floats.** `math.floor(s / n)` in Python, or `floor((double)s / n)` in C++. On small numbers it is right. **But a `double` keeps only about 16 significant digits.** Take 16383 days of `10^12` and 1 day of `10^12 - 1`. The sum is `16384 · 10^12 - 1`, and the mean is `10^12 - 1/16384`, just below `10^12`. Near `10^12`, 2 neighbouring doubles are `2^-13`, about `1.2 · 10^-4`, apart. The distance `1/16384 = 2^-14` is only half of that step, too small to keep, so the mean is rounded to exactly `10^12`. The float version prints `1000000000000 1000000000000`; the truth is `999999999999 1000000000000`.

**Tempting version 4: an `int` sum.** In Java, `int sum = 0; sum += Long.parseLong(token);` even compiles, because `+=` hides a cast. It wraps past `2^31 - 1`. On the samples the sums are tiny; on 1 day of `10^12` the sum is garbage.

> **Note:** Small random tests find bugs in **logic** (signs, divisibility, off-by-one). They do not find bugs in **size** (overflow, float precision), because small numbers never overflow. For those you must add a few targeted large tests by hand.

### How a stress test finds it

Here is the full stress loop in C++ for version 1. The generator makes 1 to 4 values in `-5 .. 5` from a seed, the brute walks `k`, and the loop stops at the first difference:

```cpp
#include <bits/stdc++.h>
using namespace std;

// brute: walk k until it passes the mean; only for small sums, but obviously right
pair<long long, long long> brute(long long s, long long n) {
    long long lo = -1000;
    while ((lo + 1) * n <= s) lo++;   // largest lo with lo * n <= s
    long long hi = 1000;
    while ((hi - 1) * n >= s) hi--;   // smallest hi with hi * n >= s
    return {lo, hi};
}

pair<long long, long long> fast(long long s, long long n) {  // the idea we doubt
    return {s / n, s / n + (s % n != 0 ? 1 : 0)};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 4;                       // 1 to 4 values
        vector<long long> a(n);
        for (auto& x : a) x = (long long)(rng() % 11) - 5;  // -5 to 5
        long long s = accumulate(a.begin(), a.end(), 0LL);
        if (brute(s, n) != fast(s, n)) {
            printf("seed %d\n%d\n", seed, n);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %lld %lld, fast %lld %lld\n", brute(s, n).first, brute(s, n).second,
                   fast(s, n).first, fast(s, n).second);
            return 0;
        }
    }
    puts("no difference found");
}
```

And in Java, testing version 2, the "negative, so minus 1" patch:

```java
import java.util.*;

public class Stress {
    static long[] brute(long s, long n) {  // walk k until it passes the mean
        long lo = -1000, hi = 1000;
        while ((lo + 1) * n <= s) lo++;
        while ((hi - 1) * n >= s) hi--;
        return new long[]{lo, hi};
    }

    static long[] fast(long s, long n) {  // the idea we doubt: "negative, so minus 1"
        long lo = s / n;
        if (s < 0) lo--;
        return new long[]{lo, lo + (s % n != 0 ? 1 : 0)};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(4);
            long[] a = new long[n];
            long s = 0;
            for (int i = 0; i < n; i++) { a[i] = rng.nextInt(11) - 5; s += a[i]; }
            if (!Arrays.equals(brute(s, n), fast(s, n))) {
                System.out.println("seed " + seed + ": " + Arrays.toString(a)
                    + " brute " + Arrays.toString(brute(s, n)) + ", fast " + Arrays.toString(fast(s, n)));
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

The C++ loop stops at seed 4 with `-4 3 -3`: the sum is -4 over 3 days, the brute says `-2 -1`, the idiom says `-1 0`. The Java loop stops at seed 17 with `1 0 -4`: the sum is -3 over 3 days, exactly -1, and the patch says `-2 -2`. Both within a fraction of a second.

**Shrink** each one: drop a value or move a value towards 0, and keep the change while brute and fast still differ. The smallest failing tests are:

- **School idiom:** `2` / `-1 0`. The mean is -0.5: brute `-1 0`, idiom `0 1`.
- **"Negative, so minus 1":** `1` / `-1`. The mean is exactly -1: brute `-1 -1`, patch `-2 -2`.
- **Float mean:** no small test fails, and the loop above runs all 100000 seeds and says "no difference found". The smallest failing test of this shape has `n = 16384`: 16383 values of `10^12` and 1 of `10^12 - 1`.
- **`int` sum:** also no small test fails. The smallest is `1` / `2147483648`: the `int` wraps to -2147483648.

The last 2 lines are the real lesson of this problem. **A stress test is only as good as its generator.** With values in `-5 .. 5` it can never reach a sum past `2^31` or `2^53`. So a complete test plan has 2 parts: random small tests against a brute for the logic, and a handful of hand-made maximum tests for the sizes.

### Optimal

Now the correct division. In C++ and Java, `s / n` truncates. For `n > 0` we know exactly when that differs from the floor: when the true quotient is not an integer (`s % n != 0`) and it is negative (`s < 0`), truncation went **up**, so we step down by 1. The ceiling is the mirror image: when `s % n != 0` and `s > 0`, truncation went **down**, so we step up by 1.

```
q = s / n               (truncated)
floor = q - 1  if s % n != 0 and s < 0,   else q
ceil  = q + 1  if s % n != 0 and s > 0,   else q
```

Let's check it on the 3 hard cases:

- `s = -7, n = 2`: `q = -3`, `s % n = -1 ≠ 0`, `s < 0`, so floor = -4. `s > 0` is false, so ceil = -3. Correct.
- `s = -12, n = 4`: `q = -3`, `s % n = 0`, so floor = ceil = -3. Correct.
- `s = 23, n = 7`: `q = 3`, `s % n = 2 ≠ 0`, `s > 0`, so floor = 3, ceil = 4. Correct.

**Why is it correct?** For `n > 0`, C++ and Java define `s / n` as the true quotient with its fractional part dropped, towards 0. If `n` divides `s`, the quotient is an integer and `q` is both the floor and the ceiling. If not, the true quotient lies strictly between 2 integers, and `q` is the one closer to 0: the ceiling when `s < 0`, the floor when `s > 0`. The other one is 1 away, on the side away from 0. That is exactly what the 2 corrections do.

It helps to know the rule behind C++ and Java `/` and `%`, because the corrections lean on it. Since C++11 (and always in Java), the 2 operators are tied by 1 identity: `s == (s / n) * n + s % n`, with `s / n` truncated towards 0. So `s % n` takes the **sign of `s`**: `-7 % 2` is -1, not 1. That is why the test `s % n != 0` is the right "not divisible" check for both signs, while a test like `s % n > 0` would silently miss every negative case. Python is different: its `%` takes the sign of `n`, so `-7 % 2` is 1 there, matching its flooring `//`.

The same rule explains a popular ceiling formula, `(s + n - 1) / n`. For `s ≥ 0` it adds "almost 1 more `n`" so that truncation lands on the ceiling. For `s = -7, n = 2` it computes `(-7 + 1) / 2 = -6 / 2 = -3`, and the true ceiling of -3.5 is -3, so it looks right. But for `s = -8, n = 2` it gives `-7 / 2 = -3`, while the true ceiling of -4 is -4. The formula was built on the assumption that `/` rounds down, and for negative `s` it does not.

In Python it is even simpler: `//` already floors for every sign, and `-((-s) // n)` gives the ceiling, because `⌈x⌉ = -⌊-x⌋`. Java has `Math.floorDiv`, which does the same as Python's `//`.

**C++: 2 small functions, `long long` everywhere.**

```cpp
long long floorDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s < 0) q--;
    return q;
}

long long ceilDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s > 0) q++;
    return q;
}
```

The names `floorDiv` and `ceilDiv` do not clash with anything in `std`. Do not call them `floor` and `ceil`: those already exist in `<cmath>` and work on `double`.

**Java: `Math.floorDiv` with `long`.**

```java
long s = 0;
for (int i = 0; i < n; i++) s += a[i];
long lo = Math.floorDiv(s, (long) n);
long hi = -Math.floorDiv(-s, (long) n);
System.out.println(lo + " " + hi);
```

`-s` is safe here: `|s| ≤ 2 · 10^17`, far from the edge of `long`.

## Writing The Solution

Sanity checks first:

- Are the values read as 64-bit (`long long`, `long`, `%lld`, `BigInt` in JavaScript)?
- Is the sum 64-bit, and is there no `double` anywhere?
- Does the floor step down by 1 only when `s % n != 0` **and** `s < 0`?
- Does the ceiling step up by 1 only when `s % n != 0` **and** `s > 0`?
- Did you test `-7 / 2` and `-12 / 4` by hand, not only the samples?

[[code-tabs]]

All 5 programs add in exact integers and then round with integer operations only. JavaScript needs `BigInt`, because its normal numbers are doubles and lose exactness past `2^53`, which this sum can pass; `BigInt` division also truncates towards 0, so it uses the same 2 corrections as C++. The Java reference uses `Math.floorDiv` for the floor and the mirror trick for the ceiling.

## Testing / Reflection

Let's run the code on Example 1 and watch the sum grow, then the 2 divisions.

[[visual:mean-dry-run]]

The sum goes 12, 7, 14, 14, 11, 20, 23. Then `23 // 7 = 3`, and `-(-23 // 7) = -(-4) = 4`. So `3 4` is printed.

**Time complexity:** O(n) for the sum, then O(1) for the 2 divisions.

**Space complexity:** O(n) to hold the values as read; the sum alone needs O(1).

Interesting observations:

- **Truncation is not floor.** For negative numbers, C++ and Java `/` gives the ceiling.
- **Every fix needs the divisibility check.** `s % n != 0` decides whether there is anything to round at all.
- **`⌈x⌉ = -⌊-x⌋`.** 1 correct floor gives you a correct ceiling for free.
- **Floats fail quietly, near the top.** With `n ≤ 2 · 10^5`, the float version is right for every mean below about `4 · 10^10`, and wrong just below `10^12`.
- **Random small tests cannot see size bugs.** Add maximum tests by hand.

How we tested it:

- The brute, an exact `Fraction`, checked every small test.
- Negative sums that `n` does not divide catch the school idiom.
- Negative sums that `n` divides catch the "minus 1" patch.
- 55000 values near `10^12`, with a mean just below or above an integer, catch the float version.
- Single values of `10^12` and sums past `2^31` catch an `int` sum.
- `n = 2 · 10^5` with small values checks the speed and the reading.

Common mistakes:

- Using C++/Java `/` as the floor for negative sums.
- Subtracting 1 for every negative sum, even when `n` divides it.
- Computing the mean in `double`.
- Keeping the sum, or even reading the values, in an `int`.
- Writing the ceiling as `(s + n - 1) / n`, which also only works for `s ≥ 0`.

Related problems in this chapter: `coin-greedy-counterexample` (a stress loop that finds a wrong search limit), `compare-two-outputs` (the compare step itself), and `seeded-generator-stats` (a seeded generator, where 32-bit products are the trap).

Interview follow-ups:

- **What if `n` can be negative too?** Then the sign of the quotient depends on both signs. The cleanest fix is to make the divisor positive first: replace `s, n` by `-s, -n`.
- **What if you need the mean rounded to the nearest integer, halves away from 0?** That is `floor((2s + n) / (2n))` for `s ≥ 0`, mirrored for `s < 0`, again in integers.
- **What if the values do not fit in 64 bits even summed?** Use 128-bit (`__int128` in GCC), `BigInteger` in Java, or keep the sum as a quotient and remainder by `n` while adding.
- **How would you print the exact mean as a decimal with 2 places?** Work in integers: `100 · s`, then floor-divide by `n`, then place the point; never `printf("%.2f")` on a double for money.

**Revision card:** sum in 64 bits; `q = s / n`; floor `q - 1` if `s % n != 0 && s < 0`; ceil `q + 1` if `s % n != 0 && s > 0`; Python `s // n`, `-(-s // n)`; Java `Math.floorDiv`; no `double`.

**Small random tests catch the sign bugs and a few hand-made giants catch the size bugs; a good stress plan always has both, because a 1-line formula can hide both kinds.**
