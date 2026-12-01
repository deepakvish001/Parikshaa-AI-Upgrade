## Problem

**A square tile set of size k uses k · k tiles. For each customer with a budget of `n` tiles, print how many sizes k = 1, 2, 3, … fit, that is, how many k have k · k ≤ n.**

```
Input:
4
1
10
16
24

Output:
1
3
4
4
```

With 10 tiles, sizes 1, 2 and 3 fit, because they need 1, 4 and 9 tiles. Size 4 needs 16 tiles, which is too many. With exactly 16 tiles size 4 fits as well. With 24 tiles size 5 needs 25, one tile too many, so the answer stays 4.

## Understand The Problem

Let's not jump to a solution. Let's read the limits first, because in this problem they decide everything.

> **Note:** In an interview, the 2 questions to ask here are "how big is n?" and "how many queries?". n up to 10^18 rules out anything that walks through the sizes. It also warns you about types: 10^18 needs 64 bits.

Break the statement into parts:

- **A set of size k uses k · k tiles.** So the sizes that fit are 1, 2, 3, … up to some largest size r.
- **k · k ≤ n.** If size k fits, every smaller size fits too. So the answer is simply the largest size r that fits.
- **The answer is r.** The sizes 1 to r are exactly r sizes. In maths, r is the square root of n, rounded down, written ⌊√n⌋.
- **Many customers.** There are `t` customers, and each gets one line of output.

So the whole problem is: compute ⌊√n⌋ exactly, many times.

```
square_sizes(n) -> the largest r with r * r <= n
```

### Questions about the input

- How many customers? **From 1 to 10^5.**
- How big is n? **From 1 to 10^18.** That is far above a 32-bit `int`, which stops at about 2.1 · 10^9. It fits in a 64-bit `long long` in C++ or `long` in Java, which go up to about 9.2 · 10^18.
- Is n always at least 1? **Yes.** So size 1 always fits and the answer is never 0.

### Questions about the output

- How big can the answer get? For n = 10^18 the answer is exactly 10^9, because 10^9 · 10^9 = 10^18. That fits in an `int`. But the checks r · r ≤ n need 64 bits.
- Is there one answer per customer? **Yes**, one number per line.
- How much output is that? Up to 10^5 lines of up to 10 digits each, about 1 MB. Building it in one string and printing once keeps it fast.

## Coming Up With The Solution

Let's try a few budgets by hand.

**Example 1:** `n = 10` → 3, since 3 · 3 = 9 ≤ 10 and 4 · 4 = 16 > 10.

**Why this example?** It is small and is not a perfect square. The answer is the size just below the next square.

**Example 2:** `n = 16` → 4.

**Why this example?** 16 is a perfect square. The test is `≤`, not `<`, so size 4 fits. Using `<` would print 3 here.

**Example 3:** `n = 24` → 4.

**Why this example?** It is 1 less than the square 25. The answer must not jump early. Numbers of the form k · k − 1 are where most bugs hide, as we will see.

**Example 4:** `n = 10^18` → 10^9.

**Why this example?** It is the largest n, and it is a perfect square. It tells us how big the numbers in the checks get.

**Example 5:** `n = 10^18 − 1` → 999999999.

**Why this example?** It is 1 less than a huge perfect square. This one example breaks 2 of the most common solutions below. Keep it in mind.

Observations:

- The answer only changes at perfect squares: it is 3 for n = 9 to 15, then 4 for n = 16 to 24, and so on.
- So the answer is the largest r with r · r ≤ n. That is ⌊√n⌋.
- Why does every smaller size fit when size k fits? If j < k, then j · j < k · k ≤ n. Multiplying smaller positive numbers gives a smaller product. So the sizes that fit always form a block 1, 2, …, r with no gaps, and counting them is the same as finding r.
- The hard part is not the idea. The hard part is computing ⌊√n⌋ **exactly** for n up to 10^18, fast.

### Brute force

The plain way is to try the sizes one by one:

```
for each customer n:
    k = 0
    while (k + 1) * (k + 1) <= n:
        k = k + 1
    print k
```

It is clearly correct. Now count the steps, as this chapter teaches. The loop runs once for every size that fits, so ⌊√n⌋ times. For n = 10^18 that is 10^9 steps for **one** customer. At about 10^8 simple steps per second, that alone is around 10 seconds. With 10^5 such customers it is 10^14 steps, more than a day.

Look at the table from the lesson. Its last row says: "n up to 10^18 → O(log n) or O(1), a formula, halving". That row is our case. Anything that grows like n or √n is far too slow.

> **Note:** A loop up to √n feels fast because √n is much smaller than n. But √(10^18) is still 10^9. Always put the real number into your step count.

### Better: binary search

The answer r is the largest number in 0 to 10^9 + 1 with r · r ≤ n. The check "k · k ≤ n" is true for small k and false for big k, with one switch point. That is exactly the shape binary search needs.

```
lo = 0, hi = 10^9 + 1
while lo < hi:
    mid = (lo + hi + 1) / 2
    if mid * mid <= n: lo = mid
    else: hi = mid - 1
answer = lo
```

Let's trace it on Example 3, n = 24, with a smaller start range of 0 to 10 so it fits on the page:

```
lo  hi   mid   mid * mid   fits?   new range
 0  10    5       25        no      0..4
 0   4    2        4        yes     2..4
 2   4    3        9        yes     3..4
 3   4    4       16        yes     4..4
answer 4
```

Why `(lo + hi + 1) / 2` and not `(lo + hi) / 2`? When lo = 3 and hi = 4, the plain middle is 3. If 3 fits, we set lo = 3 again, and the loop never ends. Rounding the middle up makes every step move.

Each step halves the range, so it takes about log2(10^9) ≈ 30 steps. For 10^5 customers that is 3 · 10^6 steps in all. That passes easily.

Is `mid * mid` safe? mid is at most 10^9 + 1, so mid · mid is at most about 10^18 + 2 · 10^9 + 1. That is below 9.2 · 10^18, so `long long` and `long` are enough. In `int` it would overflow at once.

This method has no floating point numbers at all, which makes it very safe. Our brute check uses it to verify every test.

### Optimal

Most languages have a square root function. In 1 step, `sqrt(n)` gives about √n, and we round it down. So why not just print `(long long)sqrt((double)n)`?

Try Example 5, n = 10^18 − 1. The function `sqrt` takes a `double`. A `double` stores 53 bits of a number, about 16 exact decimal digits. Our n has 18 digits. Near 10^18 a `double` can only hold multiples of 128. So the value 999999999999999999 is rounded to the nearest such multiple, which is exactly 10^18. Then `sqrt(10^18)` is exactly 10^9, and the code prints 1000000000. **But this gives the wrong answer!** The right answer is 999999999, because 10^9 · 10^9 = 10^18 > 10^18 − 1.

Which values break the bare `sqrt`? For small n it is right, and that is why it passes every sample you try by hand. The trouble is numbers just below a big perfect square, k · k − 1. Their true square root is about k − 1 / (2k), a tiny bit below k. Once k passes 2^26 ≈ 6.7 · 10^7, the gap between neighbouring `double` values near k is more than twice that tiny bit, so rounding to the nearest `double` gives exactly k. Above 2^53 ≈ 9 · 10^15 it gets worse, because n itself is rounded before `sqrt` sees it, as in Example 5. We checked every k from 6 · 10^7 to about 9.5 · 10^7: the bare version is wrong on k · k − 1 for every k above 2^26. With k from 10^8 to 10^9, as in our tests, it was wrong on all 100,000 random values we tried. So this is not a rare corner case. It is the normal case for big n.

The problem is not a bug in `sqrt`. A `double` simply can't tell these numbers apart. Every number of the form k · k − 1 with k above 2^26 is at risk, and the tests have tens of thousands of them.

> **Note:** A `double` is exact for whole numbers only up to 2^53, about 9 · 10^15. Above that, it silently rounds. Whenever a value can pass 2^53, keep it in an integer type for anything that must be exact.

The fix is simple and very fast: **use the `double` square root as a guess, then correct it with exact integer checks.**

```
r = (long long) sqrt((double) n)
while r * r > n:            r = r - 1
while (r + 1) * (r + 1) <= n:  r = r + 1
```

The first loop lowers r while it is too big. The second loop raises r while the next size still fits. When both loops stop, r · r ≤ n and (r + 1) · (r + 1) > n. That is exactly the definition of ⌊√n⌋. So the answer is correct **whatever the guess was**: the loops would fix any guess. The guess only decides how many fix steps are needed.

How far off can the guess be? Near 10^18, rounding moves n by at most 64, half of the gap of 128. Moving n by 64 moves √n by about 64 / (2 · 10^9), which is about 3 · 10^−8. The `sqrt` itself is also correct to the last bit. So the guess is never off by more than 1, and the loops run at most 1 or 2 times. Each customer costs O(1).

Let's run it on the tricky values:

```
n = 999999999999999999:   guess r = 1000000000
                          r * r = 10^18 > n      -> r = 999999999
                          (r + 1)^2 = 10^18 > n  -> stop.  answer 999999999
n = 999999998000000000:   guess r = 999999999
                          r * r = 999999998000000001 > n  -> r = 999999998
                          answer 999999998
n = 1000000000000000000:  guess r = 1000000000
                          r * r = n, not > n; (r + 1)^2 > n  -> answer 1000000000
```

Is the fix itself safe from overflow? The guess is at most 10^9, and r + 1 is at most 10^9 + 1. So (r + 1) · (r + 1) is at most about 10^18 + 2 · 10^9 + 1, which fits in a signed 64-bit type. Keep r as `long long` in C++ and `long` in Java, so the products are 64-bit. If r were an `int`, then `r * r` would be computed in `int` and overflow.

**The second trap: reading n.** The square root can be perfect and still print a wrong answer if n was damaged while reading. In Java, `StreamTokenizer` is a popular fast reader, but it turns every number into a `double`. So it reads 999999999999999999 as 10^18, the same rounding as before, and the fixed code then answers 10^9 for the wrong n. `Scanner.nextLong()` is exact but slow. The reference reads the digits by hand into a `long`, which is both exact and fast. In C++, `cin >> n` into a `long long` is exact. In JavaScript, `Number` has the same 53 bits as a `double`, so the reference uses `BigInt` for n and for the checks.

**What about `sqrtl` or `isqrt`?** In C++ on most Linux judges, `sqrtl` works on an 80-bit `long double` with 64 bits for the number. That holds 10^18 − 1 exactly. But on some compilers a `long double` is just a `double`, so it is not safe to rely on. Keep the fix loops either way. Python has `math.isqrt(n)`, which is exact for any size. The Python reference uses the same guess and fix as C++ and Java, so the dry run below matches all 3.

## Writing The Solution

Sanity checks before the code:

- Is n read as a **64-bit integer**, never through a `double`? (`long long` in C++, a hand-written reader into `long` in Java, `BigInt` in JavaScript.)
- Is r a 64-bit variable, so that `r * r` and `(r + 1) * (r + 1)` do not overflow?
- Is the test `<=` in the raise loop, so that perfect squares count?
- Is the output built in one string and printed once? There can be 10^5 lines.

[[code-tabs]]

The C++ and Java code is the same line by line: a `double` guess, then 2 short `while` loops with 64-bit products. The input reader is the only real difference. In Python, integers never overflow, and `int(math.sqrt(n))` is the guess. In JavaScript, the guess comes from `Math.sqrt(Number(n))`, and the checks run on `BigInt` values.

> **Note:** "Guess with floating point, fix with integers" is a pattern you will use again: for cube roots, for logarithms, for any formula that a float gives you almost right.

## Testing / Reflection

Let's run the code on 4 customers: 10, 16, 999999999999999999 and 999999998000000000 tiles. Watch the guess and the fix.

[[visual:tiles-dry-run]]

For 10 and 16 the `double` is exact, so the guess is already right: 3 and 4. For the 2 big values the guess is 1 too high. In both cases r · r is more than n, the first loop lowers r once, and the answers are 999999999 and 999999998. The raise loop never runs on these values, but it stays in the code as a safety net.

**Time complexity:** O(1) per customer, O(t) in all. The loop over sizes was O(√n) per customer, up to 10^9 steps for one customer. Binary search was O(log n), about 30 steps.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The table pointed the way.** n up to 10^18 means O(log n) or O(1). Both binary search and the fixed square root fit.
- **A float can be fast and still wrong.** The `double` square root is 1 step, but for big n it is only a guess.
- **Reading is part of correctness.** The right formula on a wrongly read n is a wrong answer.

How we tested it:

- Binary search with exact Python integers checked every test, small and large.
- Tens of thousands of values k · k − 1, k · k and k · k + 1 with k between 10^8 and 10^9 catch the missing fix and the `double` reader.
- Values around 2^53 and 2^32 test where a `double` and an `int` stop being exact.
- A single huge n catches the loop over sizes, which needs 10^9 steps for it.

Common mistakes:

- Looping over sizes up to √n (too slow).
- Trusting `(long long)sqrt((double)n)` with no fix.
- Reading n through a `double`, for example with `StreamTokenizer` in Java or `Number` in JavaScript.
- Using `int` for r, so that `r * r` overflows.
- Using `<` instead of `≤`, which loses every perfect square.

Related problems in this chapter: `operations-to-seconds` (turning a step count into seconds, as we did for the loop) and `subset-target-small` (another problem where the limits name the method, but there they allow 2^n).

Interview follow-ups:

- **How many perfect squares lie between l and r?** Use the same function twice: the answer is ⌊√r⌋ − ⌊√(l − 1)⌋. For l = 10 and r = 50 that is 7 − 3 = 4, the squares 16, 25, 36 and 49.
- **What about cubes, k · k · k ≤ n?** Guess with `cbrt` and fix with 2 loops in the same way. For n up to 10^18 the answer is at most 10^6, and (r + 1)^3 stays within 64 bits.
- **What if n can reach 10^36?** Then r reaches 10^18 and r · r needs about 120 bits. Use `__int128` in C++, `BigInteger` in Java, or plain integers with `math.isqrt` in Python, and binary search instead of a `double` guess.
- **What if t were 10^7?** The O(1) method still costs about 10^7 short steps, which is fine. But then the input itself is about 200 MB, so reading it fast becomes the real limit. That is why the judge keeps t at 10^5.
- **What is the largest square that fits?** It is simply r · r. For n = 24 that is 16. The tiles left over after the biggest set are n − r · r, here 8.
- **Which numbers from 1 to n have an odd number of divisors?** Exactly the perfect squares, because divisors come in pairs d and n / d, and only for a square do the 2 meet. So the count is again ⌊√n⌋.

**Revision card:** answer = ⌊√n⌋; guess r = (long long)sqrt((double)n), then lower r while r · r > n and raise it while (r + 1) · (r + 1) ≤ n; read n as a 64-bit integer; 10^18 − 1 is the test that breaks a bare `sqrt`.

**A float gives you a fast guess. Integers give you the exact answer. Use both, in that order.**
