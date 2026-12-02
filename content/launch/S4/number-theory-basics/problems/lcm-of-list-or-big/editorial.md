## Problem

**Given `n` blink periods `a[1..n]`, each up to 10^9, print their least common multiple, the first moment after 0 when every string of lights blinks together. If that number is above 10^18, print `BIG` instead.**

```
Input:
6
4 6 10 15 7 9

Output:
1260
```

String 1 blinks at 4, 8, 12, ... seconds, string 2 at 6, 12, 18, ..., and so on. The first time that is a multiple of 4, 6, 10, 15, 7 and 9 at once is 1260 = 2^2 · 3^2 · 5 · 7. It is not above 10^18, so we print it.

## Understand The Problem

Let's not jump to code. First let's be sure what number we want, and why the limit 10^18 is there.

All the strings blink at time 0. String `i` blinks again at every multiple of `a[i]`. A moment `t > 0` when **all** of them blink is a number that every `a[i]` divides: a **common multiple**. The first such moment is the **least common multiple**, `lcm(a[1], ..., a[n])`.

The important details:

- **The lcm can be huge.** 10 different primes near 10^9 already give a product near 10^90. No built-in integer type holds that, so the statement caps it: **above 10^18 we print the word `BIG`**.
- **Exactly 10^18 is not BIG.** The rule is "above 10^18". (We will see that the lcm can never be exactly 10^18 here, but the code should still use `>` the right way.)
- **The output is a number or a word.** Print the lcm as a plain integer, or the 3 letters `BIG`.
- **Repeats and 1s are allowed.** A period of 1 blinks every second, and it changes nothing. 2 strings with the same period change nothing either.

The shape of the solution, before we know it:

```
read a[1..n] -> cur = 1 -> for each a[i]: cur = lcm(cur, a[i]), stop if it passes 10^18 -> print cur or BIG
```

> **Note:** When a statement says "print X, or a word if X is too large", the limit is a hint about types. Here 10^18 is just below the largest `long long`, about 9.22 · 10^18. So every number we print fits in 64 bits, but a product of 2 such numbers does not. The whole problem is about never forming that product.

### Questions about the input

- How many periods? **From 1 to 10^5.**
- How big is a period? **From 1 to 10^9.** It fits in an `int`, but the lcm does not.
- Can a period be 1? **Yes.** `lcm(x, 1) = x`.
- Can periods repeat? **Yes.** `lcm(x, x) = x`.
- Are the periods sorted? **No.** The order does not change the lcm, but it changes when we notice BIG.

### Questions about the output

- Is there always an answer? **Yes,** a number up to 10^18 or `BIG`.
- How large is the largest number we print? **Up to 10^18,** so the running lcm must be 64-bit.
- Can several outputs be right? **No.** The lcm is a fixed number.

Short questions, but each one matters: the 64-bit type, the stop rule and the exact comparison with 10^18.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `4 6 10 15 7 9` → `1260`.

**Why this example?** The periods share factors with each other (4 and 6 share 2, 10 and 15 share 5), so the lcm is much smaller than the product 226800. It shows that the gcd is doing real work.

**Example 2:** `1000000000 999999999 7` → `BIG`.

**Why this example?** 10^9 and 10^9 - 1 share no factor, so their lcm is their product, 999999999000000000, still below 10^18. Then 7 divides neither, so the lcm becomes 7 times larger, about 7 · 10^18. That is above the limit, but it still fits in a `long long`. Many lists pass 10^18 at the very last number.

**Example 3:** `333667 81081 36963037 81081` → `999999999999999999`.

**Why this example?** The first 3 periods are coprime and multiply to exactly 10^18 - 1, the largest number below the limit. The 4th period repeats 81081, so the lcm stays. A program that multiplies `999999999999999999 · 81081` before dividing by the gcd goes past 2^63 at that moment, even though the answer fits.

Let's start from index 0 on Example 1 and keep a running lcm `cur`, starting at 1:

- `a[0] = 4`: `gcd(1, 4) = 1`, so `cur = 1 · 4 = 4`.
- `a[1] = 6`: `gcd(4, 6) = 2`. 4 already covers one factor 2 of 6, so only `6 / 2 = 3` is new: `cur = 4 · 3 = 12`.
- `a[2] = 10`: `gcd(12, 10) = 2`, new part `10 / 2 = 5`: `cur = 60`.
- `a[3] = 15`: `gcd(60, 15) = 15`, new part `15 / 15 = 1`: `cur` stays 60.
- `a[4] = 7`: `gcd(60, 7) = 1`, new part 7: `cur = 420`.
- `a[5] = 9`: `gcd(420, 9) = 3`, new part `9 / 3 = 3`: `cur = 1260`.

We print 1260, the same as the factor view `2^2 · 3^2 · 5 · 7`.

Observations:

- **The lcm of a list can be built 1 number at a time:** `lcm(a, b, c) = lcm(lcm(a, b), c)`. A common multiple of all 3 is a common multiple of `lcm(a, b)` and `c`, and the other way round.
- **`lcm(x, y) = x / gcd(x, y) · y`.** In prime factors, the gcd takes the smaller power of each prime and the lcm takes the larger one, so `gcd · lcm = x · y`.
- **The lcm never shrinks.** `lcm(cur, x)` is a multiple of `cur`, so it is at least `cur`. Once it passes 10^18, the answer is `BIG` whatever comes next.
- **The new factor is `step = x / gcd(cur, x)`.** It is at most `x ≤ 10^9`, and `cur` becomes `cur · step`.

### Brute force

The most literal idea follows the story: walk through the blink times of the slowest string, `m, 2m, 3m, ...` with `m = max(a)`, and stop at the first one that every period divides.

```
m = max(a)
for t = m, 2m, 3m, ...:
    if t > 10^18: print BIG, stop
    if every a[i] divides t: print t, stop
```

This is clearly correct: the lcm is a multiple of `m`, and we try every multiple of `m` in order. But count the work. In Example 2 the lcm passes 10^18, so the loop runs until `t` passes 10^18: about `10^18 / 10^9 = 10^9` values of `t`. Each one checks up to 10^5 periods. That is up to **10^14 operations**. Even Example 3, whose answer fits, walks the multiples of its largest period 36963037 up to 10^18 - 1: about 2.7 · 10^10 values of `t`. Hopeless.

A second brute force uses big integers: compute the exact lcm with `lcm(cur, x)` in Python (or `BigInteger` in Java) and compare at the end. It is correct, and it is our `brute.py`. But the exact lcm of 10^5 numbers can have hundreds of thousands of digits, so each step costs time in proportion to that length. With many coprime periods this grows to about 10^10 digit operations. It also hides the real lesson: in C++ and Java you must decide, at every step, whether the next number still fits.

> **Note:** A brute force that relies on Python's big integers is a fine checker for small tests, but it is not the solution for C++ or Java. When the statement caps the answer at 10^18, it is asking you to stop early and to check each multiplication before you do it.

### Optimal

Keep `cur`, the lcm of the periods read so far, and keep it at most 10^18. For each new period `x`:

1. `g = gcd(cur, x)`. This takes O(log x) steps of Euclid's algorithm.
2. `step = x / g`. This is exact, because `g` divides `x`, and `step ≤ 10^9`.
3. The new lcm is `cur · step`. **Before multiplying, check that it does not pass 10^18.**
4. If it would pass, the answer is `BIG`. Stop.
5. Otherwise `cur = cur · step`.

The check in step 3 must not compute `cur · step` itself, because `cur` can be close to 10^18 and `step` close to 10^9, and the product would be near 10^27. So we turn it around with an integer division:

```
cur · step > LIMIT   exactly when   cur > LIMIT / step   (integer division, all values positive)
```

Why is that exact? Let `q = LIMIT / step`, rounded down, so `q · step ≤ LIMIT < (q + 1) · step`. If `cur ≤ q`, then `cur · step ≤ q · step ≤ LIMIT`. If `cur ≥ q + 1`, then `cur · step ≥ (q + 1) · step > LIMIT`. So `cur > q` is the same test as `cur · step > LIMIT`, and it uses only numbers up to 10^18.

Let's walk Example 3 with this check. `LIMIT = 10^18`.

- `x = 333667`: `g = 1`, `step = 333667`. `LIMIT / 333667` is about 3 · 10^12, and `cur = 1` is smaller, so `cur = 333667`.
- `x = 81081`: `g = 1`, `step = 81081`. `cur = 333667 ≤ LIMIT / 81081`, so `cur = 27054054027`.
- `x = 36963037`: `g = 1`, `step = 36963037`. `LIMIT / 36963037 = 27054054027` exactly, rounded down, and `cur` is equal to it, not larger. So it fits: `cur = 999999999999999999`.
- `x = 81081`: `g = gcd(999999999999999999, 81081) = 81081`, `step = 1`. `cur ≤ LIMIT / 1`, so `cur` stays.

We print `999999999999999999`. The check at the third number is the closest call the limits allow: `cur` sits exactly on `LIMIT / step`, and the strict `>` lets it pass, as it should.

**Why is it correct?** By the observation `lcm(a, b, c) = lcm(lcm(a, b), c)`, after reading `i` periods `cur` is their exact lcm, as long as we have not stopped. Each step computes `lcm(cur, x) = cur · step` exactly. The check stops us exactly when this value is above 10^18, and since the lcm never shrinks, the final lcm is above 10^18 too. So we print `BIG` exactly when the true lcm is above 10^18, and the true lcm otherwise.

Now the tempting wrong turns.

The first is the school formula `lcm = cur * x / g`, multiplying first. It looks the same as `cur / g * x`, and on Example 1 it gives 1260. **But this gives the wrong answer!** On Example 3, at the last step `cur · x = 999999999999999999 · 81081`, about 8.1 · 10^22, far past 2^63. In Java the `long` wraps around silently, and in C++ signed overflow is undefined behaviour. The program then divides a garbage number by `g`. The lesson: **divide before you multiply**. `x / g` is exact and small, so `cur * (x / g)` is the only product we need, and we check it before we form it.

The second wrong turn is to check the wrong product: `if (cur * x > LIMIT) BIG`, before dividing by `g`. In Python that product never overflows, so the check looks safe. But on Example 3, at the last step `cur · x` is about 8.1 · 10^22 while the lcm stays at 10^18 - 1. The check prints `BIG` too early. The quantity to compare is the new lcm, `cur · step`, not `cur · x`.

The third is the formula `lcm = product / gcd` for the whole list. It is true for 2 numbers only. For `4, 6, 10` the product is 240 and the gcd of all 3 is 2, so it gives 120, but the lcm is 60. The factor view shows why: the lcm takes the **largest** power of each prime, which is not the product divided by a single gcd.

There is also another exact way to do the check. In C++ you can compute `(__int128)cur * step` and compare it with `LIMIT`; in Java `Math.multiplyHigh(cur, step) != 0` (or catching `Math.multiplyExact`) says the product left 64 bits. The division check works in every language, including C, so we use it.

**C++: the running lcm with the division check.**

```cpp
const long long LIMIT = 1000000000000000000LL;
long long cur = 1;
bool big = false;
for (int i = 0; i < n; i++) {
    long long g = std::gcd(cur, a[i]);
    long long step = a[i] / g;
    if (cur > LIMIT / step) { big = true; break; }
    cur = cur * step;
}
if (big) cout << "BIG\n"; else cout << cur << "\n";
```

`std::gcd` is in `<numeric>` since C++17. We do not write our own function called `gcd`, because with `using namespace std;` it can clash with `std::gcd`.

**Java: the same with `long` and a small Euclid.**

```java
final long LIMIT = 1000000000000000000L;
long cur = 1;
boolean big = false;
for (int i = 0; i < n; i++) {
    long g = gcdOf(cur, a[i]);
    long step = a[i] / g;
    if (cur > LIMIT / step) { big = true; break; }
    cur = cur * step;
}
System.out.println(big ? "BIG" : String.valueOf(cur));
```

Here `gcdOf` is the loop `while (b != 0) { long t = a % b; a = b; b = t; } return a;`. Note `1000000000000000000L` with the `L`: without it, Java reads an `int` literal and refuses to compile.

## Writing The Solution

If the check is clear, this part is short. Sanity checks first:

- Is `cur` a 64-bit type, starting at 1, not 0?
- Is `step = x / gcd(cur, x)` computed before any multiplication?
- Is the test `cur > LIMIT / step`, with a strict `>`?
- After `BIG`, do we stop multiplying (and, in C, keep reading the rest of the input)?
- Does the output print the word `BIG` exactly, in capitals?

[[code-tabs]]

All 5 programs keep the running lcm at most 10^18 and use the division check before each multiplication. C++ uses `std::gcd`; Java and C write a 4-line Euclid with another name. JavaScript numbers are exact only up to 2^53, about 9 · 10^15, which is less than 10^18, so the JavaScript program does all of this with `BigInt`. Java reads the input with the `In` reader, because 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the running lcm grow by only the new part of each period.

[[visual:lcm-dry-run]]

The steps are 4, 3, 5, 1, 7 and 3, so the running lcm goes 4, 12, 60, 60, 420, 1260. The step 1 at the period 15 is the gcd at work: 60 already contains 3 and 5.

**Time complexity:** O(n · log(max a)). Each period costs 1 gcd, and Euclid's algorithm takes O(log) steps, at most about 90 for numbers up to 10^18. For `n = 10^5` that is a few million operations, against up to 10^14 for walking the multiples.

**Space complexity:** O(n) to store the periods, or O(1) if we process them while reading.

Interesting observations:

- **lcm is built left to right:** `lcm(a, b, c) = lcm(lcm(a, b), c)`, the same as gcd.
- **The new part of a period is `x / gcd(cur, x)`.** Most periods add little or nothing once `cur` has their factors.
- **A cap on the answer is a cap on the work:** the lcm never shrinks, so once it passes 10^18 we can stop.
- **`a · b > L` is the same as `a > L / b`** for positive integers, with integer division. It is the standard way to test a product without forming it.
- **10^18 cannot be the lcm here:** it needs the factor 5^18, and no period up to 10^9 contains more than 5^12. The largest lcm below the limit in our tests is 10^18 - 1.

How we tested it:

- Every small test was checked against the Python big-integer brute force.
- Lists built from the divisors of a target number up to 10^18, with up to 10^5 periods, keep the running lcm near 10^18 while many periods share big factors with it. There `cur · x` passes 2^63 but the answer fits, which catches multiply-first and the check on `cur · x`.
- Lists that pass 10^18 only at the very last period, and lists of coprime primes, check the `BIG` rule.
- `10^18 - 1` as 3 coprime periods, and a list of 3 or more periods with common factors, catch `product / gcd`.
- Lists of all 1s, all equal periods, and a single period cover the small corners.

Common mistakes:

- `cur * x / g` instead of `cur / g * x` or `x / g * cur`.
- Testing `cur * x > LIMIT` instead of `cur > LIMIT / (x / g)`.
- Writing `LIMIT` as `1e18`, a `double`, and comparing in floating point.
- Starting `cur` at 0, which makes every lcm 0.
- `int` for `cur`.
- Using `product / gcd` for more than 2 numbers.

Related problems in this chapter: `gcd-after-removal` (gcd of everything except 1 number, with prefix and suffix gcd), `largest-common-step` (gcd of differences of numbers up to 10^18) and `sieve-primes-factorize-big` (the prime factors that this lcm is made of).

Interview follow-ups:

- **What if you need the lcm modulo 10^9 + 7, with no cap?** Then you cannot divide by the gcd after taking remainders. Factorize every period, keep the largest power of each prime, and multiply those powers modulo the prime. The next chapter covers the modular part.
- **What if there are many queries "lcm of `a[l..r]`, or BIG"?** lcm is associative, and BIG absorbs everything, so a sparse table or a segment tree of capped lcms answers each range in O(log) gcd steps.
- **How many moments up to `T` have all strings blinking?** `T / lcm`, rounded down, and 0 when the lcm is `BIG` and `T ≤ 10^18`.
- **What if strings start at different times?** Then you need `t ≡ s[i] (mod a[i])` for all `i`, which is the Chinese remainder theorem, a later topic.

**Revision card:** `cur = 1`; for each `x`: `g = gcd(cur, x)`, `step = x / g`; if `cur > 10^18 / step` print `BIG` and stop; else `cur = cur · step`. Divide before you multiply, test before you multiply. O(n log max a).

**An lcm that must fit in 64 bits is built 1 period at a time, and every multiplication is checked with a division before it happens.**
