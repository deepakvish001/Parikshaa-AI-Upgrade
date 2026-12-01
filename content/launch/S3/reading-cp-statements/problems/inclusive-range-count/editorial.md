## Problem

**Given `k`, `a`, `b` and `q` ranges `[l, r]` (both ends included, up to 10^18), print for each range how many numbers in it are multiples of `k`, and how many are divisible by neither `a` nor `b`.**

```
Input:
3 3 2 3
1 10
3 9
7 7

Output:
3 3
3 2
0 1
```

In `1..10` the multiples of 3 are 3, 6 and 9, and the numbers divisible by neither 2 nor 3 are 1, 5 and 7. In `3..9` the multiples of 3 are again 3, 6 and 9, because 3 itself is in the range, and the kept numbers are 5 and 7. In `7..7` there is 1 number, 7: not a multiple of 3, and kept.

## Understand The Problem

**Reading the statement.** The maths here is school maths: division with a remainder. Almost every wrong answer on problems like this comes from 4 phrases read too fast, so let's read them first.

In our own words: a lottery press in Kolkata prints tickets with the numbers `l, l + 1, ..., r`. Tickets whose number is a multiple of `k` get a gold seal. Tickets whose number is divisible by `a` or by `b` are thrown away; the rest are kept for sale. For each print run we count the sealed tickets and the kept tickets.

The phrases:

- **"from `l` to `r`, both ends included".** This is what "inclusive" means. The range `3..9` has 7 numbers: 3, 4, 5, 6, 7, 8 and 9. Its size is `r - l + 1`, not `r - l`. And if `l` is a multiple of `k`, ticket `l` gets a seal.
- **"divisible by neither `a` nor `b`".** Neither ... nor means: not divisible by `a`, **and** not divisible by `b`. It does not mean "not divisible by both at once". With `a = 2` and `b = 3`, the number 4 is divisible by 2, so it is thrown away, even though it is not divisible by 3.
- **"`1 ≤ l ≤ r ≤ 10^18`".** A range can hold 10^18 numbers. We cannot look at them 1 by 1. Every value also needs a 64-bit integer: `long long` in C++, `long` in Java. A 32-bit `int` holds only up to 2147483647.
- **"`1 ≤ k, a, b ≤ 10^18`".** The 3 divisors are 64-bit too. This line hides the hardest trap of the problem, the least common multiple of `a` and `b`, which we meet below.

**Why statements spell this out.** In everyday English, "between 3 and 9" is unclear: some people include 3 and 9, some do not. Programmers have their own habit, the half-open range: Python's `range(3, 9)` stops at 8, and a C++ loop `for (i = l; i < r; i++)` never reaches `r`. A contest statement removes the doubt with words like "inclusive", "both ends included", or a formula like `l ≤ x ≤ r`. When you see such a word, write the size of the range next to it, `r - l + 1`, before you go on.

Now the budget. `q` is up to 10^5, and each range can have 10^18 numbers. Walking a range is hopeless: at 10^9 simple steps per second, 10^18 steps take more than 30 years. So each range must cost a few divisions, `O(1)`, no matter how long it is.

Questions about the output:

- What do we print? `q` lines, each with 2 numbers: sealed, then kept.
- Can a count be 0? Yes. Can it be 10^18? Yes, for `k = 1` and the range `1..10^18`. So the counts are 64-bit too.

> **Note:** "Inclusive", "neither ... nor" and the size of every limit are all reading. Before any formula, write down: how many numbers does the range `[l, r]` hold? Then check your answer on the range `[7, 7]`. It must be 1.

## Coming Up With The Solution

We work small examples by hand, each picked for 1 trap.

**Example 1:** sample 1, `k = 3`, `a = 2`, `b = 3`, the ranges `1..10`, `3..9` and `7..7`.

**Why this example?** The range `3..9` starts on a multiple of 3. The multiples are 3, 6 and 9: 3 of them. A quick formula, "multiples up to 9, minus multiples up to 3", gives `3 - 1 = 2`. It throws away the 3 at the start. The range `7..7` has exactly 1 number, which checks that our size is `r - l + 1`. For the kept count, in `1..10` the numbers divisible by 2 are 2, 4, 6, 8, 10 (5 numbers), by 3 are 3, 6, 9 (3 numbers), and by both is only 6. So `10 - (5 + 3 - 1) = 3` numbers are kept: 1, 5 and 7.

**Example 2:** sample 2, `k = 7`, `a = 1000000007`, `b = 999999999999999989`, the ranges `1..10^18` and `999999999999999989..10^18`.

**Why this example?** It tests 64-bit arithmetic and the least common multiple. These `a` and `b` share no factor, so `lcm(a, b) = a · b`, about 10^27. That is far more than 10^18, so no number in our ranges is divisible by both. In `1..10^18` there are `10^18 / 1000000007 = 999999993` multiples of `a` and 1 multiple of `b`, so the kept count is `10^18 - 999999993 - 1 = 999999999000000006`. A program that computes the lcm in 64 bits without care gets a wrapped, wrong lcm, and its answer is off by 14. We will see exactly why.

**Example 3:** sample 3, `k = a = b = 1`, the range `1..10^18`.

**Why this example?** Every number is a multiple of 1, so 10^18 tickets are sealed and 0 are kept. It checks that the counts themselves can be 10^18 and that `a = b` causes no double counting.

Edge cases, before any code:

- `l = r`: a range of 1 number.
- `l` is itself a multiple of `k`, of `a` or of `b`.
- `k > r`: no multiples at all.
- `a = 1` or `b = 1`: nothing is kept.
- `a = b`, or `a` divides `b`: the lcm is just the bigger 1.
- `a` and `b` both large: the lcm is above 10^18, or even above 2^63.

### Brute force

Walk through every number from `l` to `r` and test it directly.

```
for each range l r:
    sealed = 0, kept = 0
    for x = l .. r:
        if x % k == 0: sealed += 1
        if x % a != 0 and x % b != 0: kept += 1
    print sealed, kept
```

It is the statement word for word, so it is clearly correct on small ranges. We use it as the checker for our stress test, on ranges of at most a few dozen numbers. On a range of 10^18 numbers it never finishes.

### Optimal

**Step 1: multiples of `d` up to `x`.** The multiples of `d` in `1..x` are `d, 2d, 3d, ..., md`, where `md ≤ x < (m + 1)d`. That `m` is exactly `x / d` in integer division (rounding down). So there are `x / d` of them. For `x = 0` the count is 0, which is right too.

**Step 2: multiples of `d` in `l..r`.** Take the multiples up to `r` and remove the ones up to `l - 1`:

```
between(l, r, d) = r / d - (l - 1) / d
```

The ones we remove are exactly those **before** `l`, so `l` itself is kept in the count. This `l - 1` is how "inclusive" turns into code. On `3..9` with `d = 3`: `9 / 3 - 2 / 3 = 3 - 0 = 3`. Correct.

**Step 3: the kept tickets.** A ticket is thrown away if it is divisible by `a` or by `b`. If we add the multiples of `a` and the multiples of `b`, every number divisible by both is counted twice. So we subtract it once:

```
thrown = between(l, r, a) + between(l, r, b) - between(l, r, lcm(a, b))
kept   = (r - l + 1) - thrown
```

Why `lcm(a, b)`? A number is divisible by both `a` and `b` exactly when it is divisible by their least common multiple. That is the definition of the lcm: the common multiples of `a` and `b` are exactly the multiples of `lcm(a, b)`. And `lcm(a, b) = a / gcd(a, b) · b`.

**Step 4: the lcm in 64 bits.** Here is the trap of the 4th phrase. With `a` and `b` up to 10^18, the lcm can be about 10^36. A signed 64-bit integer holds only up to about 9.2 · 10^18. So we must not compute the lcm blindly. But we do not need its exact value when it is big: if `lcm > 10^18`, then no number up to `r ≤ 10^18` is its multiple, and `between` gives 0. So we cap it:

```
g = gcd(a, b)
if a / g > LIMIT / b:  lcm = LIMIT + 1     # LIMIT = 10^18; the true lcm is bigger anyway
else:                  lcm = a / g * b     # fits, at most 10^18
```

Why is the test right? Write `x = a / g`. If `x > LIMIT / b` (integer division), then `x ≥ LIMIT / b + 1`, and `x · b > LIMIT`. If `x ≤ LIMIT / b`, then `x · b ≤ LIMIT`, so the product fits. The test itself only divides, so it never overflows. And `LIMIT + 1` is about 10^18, far below 2^63. With `lcm = LIMIT + 1`, `between` gives `r / lcm - (l - 1) / lcm = 0 - 0 = 0`, which is the true count.

On sample 1: `g = 1`, `lcm = 6`. For `3..9`: `between` for 2 is `4 - 1 = 3` (4, 6, 8), for 3 is `3 - 0 = 3`, for 6 is `1 - 0 = 1`. Thrown `3 + 3 - 1 = 5`, kept `7 - 5 = 2`: the numbers 5 and 7.

**Wrong turn 1: `r / k - l / k`.** It looks symmetric and tidy. **But this gives the wrong answer!** It counts the multiples in `l + 1..r`, so it loses `l` whenever `l` is a multiple. On sample 1 the range `3..9` gives `9 / 3 - 3 / 3 = 2` sealed instead of 3. On sample 3 it gives `10^18 - 1` sealed, because `l = 1` is a multiple of 1. The same mistake in the kept count shifts it the other way.

**Wrong turn 2: the lcm without a cap.** A careful programmer already writes `a / g * b` instead of `a * b / g`, to divide first. That avoids 1 overflow, but not this 1: the lcm itself can be past 2^63. In Java, `long` arithmetic wraps around without any error. For `a = 1000000007` and `b = 999999999999999989` the true lcm is about 10^27, and the wrapped value is 69101161555513779, below 10^18. Then `10^18 / 69101161555513779 = 14` numbers seem divisible by both, and the kept count of sample 2 comes out 14 too high: `999999999000000020`. In C++, signed overflow is even worse: it is undefined behaviour, so the compiler may do anything.

**Wrong turn 3: `a * b / g`.** This version overflows even when the lcm is small. With `a = b = 10^18`, the lcm is 10^18, but `a * b` is 10^36. Always divide first, then test before you multiply.

**Wrong turn 4: walk the range.** It is the brute force, and it runs out of time on any long range.

**Wrong turn 5: misreading "neither ... nor".** If you count "not divisible by both", you compute `size - between(lcm)`. On `1..10` with 2 and 3 that gives `10 - 1 = 9` instead of 3.

**What the verdicts would say.** The lost start gets WA on test 1, sample 1, because its range `3..9` begins on a multiple. The uncapped lcm passes sample 1 and gets WA on sample 2. The walk passes sample 1 and gets TLE on sample 2, which already has a range of 10^18 numbers. Each verdict points back to 1 phrase of the statement.

> **Note:** Overflow does not crash. In C++ and Java a 64-bit product that is too big simply becomes some other number, and the program goes on with it. The only defence is to check before you multiply.

**C++ details.** Use `long long` for every value and `1000000000000000000LL` for the limit. `__gcd(a, b)` or `std::gcd` from `<numeric>` (C++17) gives the gcd. Read with `cin` after `ios::sync_with_stdio(false)`.

**Java details.** Use `long` and `Long.parseLong`. Java has no built-in `long` gcd in `Math`, so write the 4-line Euclid loop. `Math.multiplyExact(x, b)` would throw an exception on overflow, which is another way to detect it, but the division test is simpler.

**Python and JavaScript.** Python integers never overflow, so `a * b // g` is safe there; we keep the cap only so the 3 versions read alike. JavaScript numbers lose precision past 2^53 (about 9 · 10^15), so every value must be a `BigInt`: `10n ** 18n`, and integer division with `/` on BigInts rounds toward 0, which for positive numbers is the same as rounding down.

## Writing The Solution

A checklist from the statement, before typing:

- Is every value, and every count, 64-bit?
- Does `between` use `l - 1`, so that `l` is included?
- Is the size `r - l + 1`?
- Is the lcm computed as `a / g * b` only after the test `a / g > LIMIT / b`?
- Does each range print 2 numbers on 1 line, sealed first?

We put the 1-line `between` in its own helper. Then the kept count reads exactly like the inclusion and exclusion formula, and there is 1 place where "inclusive" is handled, instead of 4.

[[code-tabs]]

The C++ code reads `q`, `k`, `a`, `b`, computes the capped lcm once, and then answers every range with 4 calls to `between`. The Java code is the same with `long` and its own `gcd`. The Python code has the same shape; Python's big integers would not need the cap, but it is kept so that the dry run shows the same values as C++ and Java.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:range-count-dry-run]]

`k = 3`, `a = 2`, `b = 3`, so `g = 1` and the lcm is 6. Range `1..10`: `10 / 3 - 0 / 3 = 3` sealed; thrown `5 + 3 - 1 = 7`, kept `10 - 7 = 3`. Range `3..9`: `9 / 3 - 2 / 3 = 3` sealed; thrown `3 + 3 - 1 = 5`, kept `7 - 5 = 2`. Range `7..7`: `7 / 3 - 6 / 3 = 2 - 2 = 0` sealed; thrown `0 + 0 - 0 = 0`, kept 1. The output is `3 3`, `3 2`, `0 1`.

First, run the 3 samples. Sample 1 catches the lost start, sample 2 the wrapped lcm, sample 3 counts of 10^18. Then a few edge cases by hand:

- `k = 5`, range `5..5`: `5 / 5 - 4 / 5 = 1`. The single number is a multiple.
- `a = 3`, `b = 9`, range `1..30`: the lcm is 9. Thrown `10 + 3 - 3 = 10`, kept 20. Without the lcm we would subtract nothing and get 17.
- `k = 100`, range `1..50`: `50 / 100 - 0 = 0`.

Then the stress test: the brute force against our solution on many tests with short ranges. Our generator also makes ranges far up near 10^18 that are still short, so the brute force can check large values too.

```
for i in $(seq 1 300); do
  echo "$i 12 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

To build a test where the wrapped lcm hurts, we searched for pairs `a`, `b` whose lcm, taken modulo 2^64, lands on a small positive number. Random big pairs rarely do that: the wrapped value is spread over the whole 64-bit range, and only about 1 pair in 20 lands at or below 10^18. A test of random pairs can let the bug pass, so we built the bad cases on purpose.

For the long ranges, where the brute force cannot help, we compared our C++ answers with a separate Python program that uses the uncapped lcm `a * b // g` with big integers. They agreed on every test, including the ones built so that a 64-bit lcm wraps.

**Time complexity:** O(log(min(a, b))) once for the gcd, then O(1) per range: O(q + log) in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **"Inclusive" lives in `l - 1`.** Count up to `r`, remove up to `l - 1`. The same shape works for prefix sums and for any "how many in `[l, r]`" question.
- **Inclusion and exclusion.** "Divisible by `a` or `b`" is `A + B - both`, and "both" means "a multiple of the lcm".
- **A big value you only compare can be capped.** We never need the exact lcm when it is past 10^18, only the fact that it is too big.

Common mistakes:

- `r / k - l / k`: loses the start.
- `r - l` as the size of the range.
- `a * b / g`, or `a / g * b` with no test: overflow.
- `int` anywhere: 10^18 does not fit.
- Reading "neither ... nor" as "not both".

Related problems in this chapter: `big-product-modulo` (another problem where a product passes 64 bits) and `impossible-gives-minus-one` (reading the exact output rule).

Interview follow-ups:

- **3 divisors `a`, `b`, `c`?** Inclusion and exclusion with 7 terms: add the 3 single counts, subtract the 3 pairwise lcm counts, add the triple lcm count. Cap every lcm the same way.
- **Divisible by exactly 1 of `a` and `b`?** `A + B - 2 · both`: the numbers divisible by both were counted in `A` and in `B`, and must go from each.
- **The `j`-th kept number from `l`?** Kept numbers repeat with period `lcm(a, b)`, so count whole periods first, then search the last partial period; or binary search on `r` with our `O(1)` count.

**For any "how many in `[l, r]`" question, count up to `r` and remove up to `l − 1`, and check every product against the limit before you multiply.**
