## Problem

**Given `q` questions `l r` with `1 ≤ l ≤ r ≤ 10^18`, print for each one how many numbers `x` from `l` to `r` have an odd number of divisors (the lockers that end up open).**

```
Input:
3
1 10
4 9
10 15

Output:
3
2
0
```

Locker `x` is toggled once for each divisor of `x`, so it ends open when that count is odd. From 1 to 10 the open lockers are 1, 4 and 9. From 4 to 9 they are 4 and 9. From 10 to 15 none is open.

## Understand The Problem

Let's not jump to code. First let's find out which lockers stay open, because the story hides a very simple rule.

Every locker starts closed. In round `d`, every multiple of `d` is toggled. So locker `x` is toggled in round 1, in round `d` for every other divisor `d` of `x`, and last in round `x`. After an even number of toggles it is closed again, after an odd number it is open. So **open means "odd number of divisors"**.

The details that decide the output:

- **Both ends are included:** `l ≤ x ≤ r`.
- **The numbers go up to 10^18.** We cannot visit the lockers one by one, and we cannot even visit their square roots one by one fast enough.
- **An answer can be 0,** when no open locker lies in the range.
- **Each question is separate.** There are up to 10^4 of them.

The shape of the solution, before we know it:

```
find the rule for "odd number of divisors" -> count such x up to r -> subtract those below l -> print
```

> **Note:** "Count the x in [l, r] with some property" is almost always "count up to r, minus count up to l - 1". Once you have a formula `f(n)` = how many `x ≤ n` have the property, every range is 1 subtraction. Watch the `- 1`: it is what keeps `l` itself inside the range.

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How large are `l` and `r`? **From 1 to 10^18.** They need a 64-bit type; 10^18 is below the largest `long long`, about 9.22 · 10^18.
- Can `l = r`? **Yes.** Then the answer is 1 or 0.
- Can `l = 1`? **Yes,** and locker 1 (1 divisor) is open.

### Questions about the output

- How large can an answer be? **Up to 10^9,** for the range 1 to 10^18.
- Can it be 0? **Yes.**
- Can several outputs be right? **No.** Each answer is a count.

Short questions, but they tell us the numbers are too big to walk, and that the answer is small: a sign that a formula is waiting.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `1 10`, `4 9`, `10 15` → `3`, `2`, `0`.

**Why this example?** It is small enough to list every divisor. The second question has an open locker at both ends, and the third has none.

**Example 2:** `1 1000000000000`, `999999999999 1000000000000` → `1000000`, `1`.

**Why this example?** It is far too big to walk locker by locker, but the answer is easy to state once you know the rule: 10^6 open lockers up to 10^12. The second question checks a range of 2 numbers where only the top end is open.

**Example 3:** `16 16`, `17 24`, `25 36` → `1`, `0`, `2`.

**Why this example?** A range of 1 number that is open, a gap between 2 open lockers (16 and 25), and a range whose both ends are open. Each one is a place where an off-by-one hides.

Let's start from index 0 on Example 1 and count the divisors of the lockers 1 to 10:

- 1: {1}, **1** divisor, open.
- 2: {1, 2}, 2, closed. 3: {1, 3}, 2, closed.
- 4: {1, 2, 4}, **3**, open.
- 5: 2, closed. 6: {1, 2, 3, 6}, 4, closed. 7: 2, closed. 8: {1, 2, 4, 8}, 4, closed.
- 9: {1, 3, 9}, **3**, open.
- 10: {1, 2, 5, 10}, 4, closed.

The open ones are 1, 4 and 9: the squares 1^2, 2^2, 3^2. That is not a coincidence.

Let's test the guess on 2 bigger lockers, 1 square and 1 not. For 36, write the divisors in pairs that multiply to 36: (1, 36), (2, 18), (3, 12), (4, 9), and then 6 alone, because `6 · 6 = 36`. That is 4 pairs and 1 single, 9 divisors, odd: locker 36 is open. For 48: (1, 48), (2, 24), (3, 16), (4, 12), (6, 8). 5 pairs, 10 divisors, even: locker 48 is closed. The pairs stop at the square root, about 6.93 for 48, and a single appears only when the square root is a whole number.

Observations:

- **Divisors come in pairs.** If `d` divides `x`, so does `x / d`. For 12: (1, 12), (2, 6), (3, 4). Each pair adds 2 to the count.
- **A divisor is its own partner only when `d = x / d`,** that is `x = d^2`. For 9: (1, 9) and then 3 alone, because `9 / 3 = 3`.
- **So `x` has an odd number of divisors exactly when `x` is a perfect square.** For a non-square every divisor has a different partner, and the count is even. For a square, exactly 1 divisor, its square root, has no different partner, and the count is odd.
- **The squares up to `n` are `1^2, 2^2, ..., s^2`, where `s` is the largest integer with `s^2 ≤ n`.** So there are `s = floor(sqrt(n))` of them. We call this `isqrt(n)`, with `isqrt(0) = 0`.

So the answer to `l r` is:

```
answer = isqrt(r) - isqrt(l - 1)
```

Check Example 1: `isqrt(10) - isqrt(0) = 3 - 0 = 3`. `isqrt(9) - isqrt(3) = 3 - 1 = 2`. `isqrt(15) - isqrt(9) = 3 - 3 = 0`. All 3 match.

### Brute force

The literal brute force follows the story: for each `x` from `l` to `r`, count its divisors (pairs up to sqrt(`x`)) and check if the count is odd. Even 1 question with `r = 10^18` has up to 10^18 lockers, each needing up to 10^9 steps. It cannot finish in any amount of time we have.

Knowing that the open lockers are squares, a better brute force walks the square roots:

```
c = 0
for s = 1, 2, 3, ... while s * s <= r:
    if s * s >= l: c = c + 1
print c
```

This is exact and simple, and it is our `brute.py`. But for `r = 10^18` it runs `s` up to 10^9: **10^9 steps for 1 question**, and there are up to 10^4 questions, about 10^13 steps in all. In Java that is many seconds even for 1 question.

> **Note:** A brute force that walks the answers is as slow as the answer is large. Here the answer can be 10^9. When the answer is that big but the input is a single pair of numbers, look for a formula, not a loop.

### Optimal

The formula `isqrt(r) - isqrt(l - 1)` costs 2 square roots per question. The only real work is computing `isqrt(n)` **exactly** for `n` up to 10^18.

The obvious line in C++ or Java is `(long long) sqrt((double) n)`. It is wrong near 10^18, for 2 reasons.

1. **A `double` cannot hold every integer above 2^53.** A `double` has 53 bits of precision, so above about 9 · 10^15 the gaps between doubles are larger than 1. Near 10^18 they are 128 apart: 10^18 lies between 2^59 and 2^60, and a 53-bit number there can only move in steps of 2^(59 - 52) = 2^7 = 128. The number 999999999999999999 = 10^18 - 1 is turned into the nearest double, which is exactly 10^18. Its square root is then exactly 10^9. But the true `isqrt(10^18 - 1)` is 999999999, because `1000000000^2 = 10^18` is too big.
2. **The square root itself is rounded.** Take `n = 999999998000000000`, which is `999999999^2 - 1`. This one happens to be an exact double. Its true square root is about 999999998.9999999995, and the nearest double to that is 999999999.0. Truncating gives 999999999, but the answer is 999999998.

So the floating-point root is a good **guess**, off by at most 1 here, and we correct it with exact integer arithmetic:

```
s = (long long) sqrt((double) n)       // a guess
while (s * s > n) s--;                  // too big: step down
while ((s + 1) * (s + 1) <= n) s++;     // too small: step up
```

After the 2 loops, `s^2 ≤ n < (s + 1)^2`, which is exactly the definition of `isqrt(n)`. The squares never overflow: `s` stays near 10^9, so `(s + 1)^2` is about 10^18, below 9.22 · 10^18.

Let's walk the corrections on `n = 10^18 - 1`. The guess is `s = 1000000000`. `s * s = 10^18 > n`, so `s` drops to 999999999. Now `s * s = 999999998000000001 ≤ n`. The second loop checks `(s + 1)^2 = 10^18 > n`, and stops. `isqrt(10^18 - 1) = 999999999`, correct.

And on Example 3, `16 16`: `isqrt(16) = 4` and `isqrt(15) = 3`, so the answer is `4 - 3 = 1`. `17 24`: `isqrt(24) = 4` and `isqrt(16) = 4`, so 0. `25 36`: `isqrt(36) = 6` and `isqrt(24) = 4`, so 2.

**Why is it correct?** By the pairing argument, the open lockers are exactly the perfect squares. The squares at most `r` are `1^2, ..., isqrt(r)^2`, and the squares at most `l - 1`, that is below `l`, are `1^2, ..., isqrt(l - 1)^2`. Their difference is the number of squares in `[l, r]`. The corrected `isqrt` satisfies `s^2 ≤ n < (s + 1)^2`, so it is exact for every `n` in the range.

Now the tempting wrong turns.

The first is the plain `(long long) sqrt((double) r)`. It passes every test with small numbers, and Examples 1 to 3 too. **But this gives the wrong answer!** For `1 999999999999999999` it prints 1000000000 instead of 999999999. The lesson: **a floating-point result is a guess for an integer question**. Either use an exact integer function (Python's `math.isqrt`) or fix the guess with integer comparisons.

The second is `isqrt(r) - isqrt(l)`. It reads naturally as "squares up to `r` minus squares up to `l`", and on `10 15` it gives 0, correct. But on `4 9` it gives `3 - 2 = 1`: the square 4, at `l` itself, was subtracted away. The count "up to `l`" includes `l`, and we must remove only the squares **below** `l`. Hence `l - 1`.

The third is to walk the roots for every question, the brute force above. On the examples it is instant. With `r = 10^18` it does 10^9 multiplications for 1 question and runs far past the limit.

There is also a way to avoid floating point completely: binary search for the largest `s` in `[0, 10^9]` with `s * s ≤ n`. It takes about 30 steps per root, all exact. That is a fine answer in an interview; the guess-and-correct version is shorter. If you write the binary search, keep the upper end at 10^9 + 1 (or compare with `mid <= n / mid`), so that `mid * mid` never passes 2^63 while the search is still far from the answer.

**C++: exact isqrt by guess and correction.**

```cpp
long long isqrtExact(long long x) {
    long long s = (long long)sqrtl((long double)x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}
// for each question:
long long ans = isqrtExact(r) - isqrtExact(l - 1);
```

`sqrtl` works in `long double`, which on most Linux judges has 64 bits of precision and is already exact here, but not on every compiler. The 2 loops make the result exact either way. We do not name the function `sqrt` or `isqrt` in C++, to stay clear of the standard names.

**Java: the same with `Math.sqrt` and `long`.**

```java
static long isqrtExact(long x) {
    long s = (long) Math.sqrt((double) x);
    while (s > 0 && s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    return s;
}
// for each question:
long ans = isqrtExact(r) - isqrtExact(l - 1);
```

Java's `double` is exactly the 53-bit type, so here the correction loops really do run near 10^18. `isqrtExact(0)` returns 0, which is what `l = 1` needs.

## Writing The Solution

If the formula and the exact root are clear, this part is short. Sanity checks first:

- Are `l` and `r` read as 64-bit integers?
- Is the answer `isqrt(r) - isqrt(l - 1)`, with the `- 1`?
- Does `isqrt` correct the floating-point guess in both directions?
- Does `isqrt(0)` give 0, for `l = 1`?
- Are the answers collected and printed at once?

[[code-tabs]]

All 5 programs compute 2 exact integer square roots per question. Python's `math.isqrt` is exact for any size, so it needs no correction. C++, Java and C take a floating-point guess and fix it with integer squares. JavaScript numbers are exact only up to 2^53, so the JavaScript program reads `l` and `r` as `BigInt`, takes the guess from a `Number`, and corrects it with `BigInt` squares.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 roots turn each range into a count.

[[visual:squares-count-dry-run]]

For `1 10` the roots are 3 and 0, so 3. For `4 9` they are 3 and 1, so 2. For `10 15` they are 3 and 3, so 0.

**Time complexity:** O(q). Each question needs 2 square roots and at most a couple of correction steps. For 10^4 questions that is a few tens of thousands of operations, against up to 10^13 for walking the roots.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Divisors pair up as `d` and `x / d`.** Only a square has an unpaired divisor, its root, so only squares have an odd divisor count.
- **Counting in a range is `f(r) - f(l - 1)`,** the same idea as prefix sums, here with a formula for `f`.
- **`double` is exact only up to 2^53.** Above that, both the input and the root can be off by 1.
- **Guess, then correct with integers,** is a pattern that works for square roots, cube roots and many other floor functions.
- **The answer is at most 10^9,** even though the range is up to 10^18. Open lockers are rare: only 1000 of the first 10^6 lockers are open, and the share keeps falling as the corridor grows.

How we tested it:

- Every small test was checked against the brute force that walks the roots.
- `10^18 - 1`, `999999999^2 - 1` and other `k^2 - 1` values near 10^18 catch the plain `double` square root.
- Ranges whose `l` is a perfect square catch `isqrt(l)` instead of `isqrt(l - 1)`.
- `l = 1`, `l = r`, ranges with no square, and the whole range 1 to 10^18 cover the edges.
- 10^4 questions with `r` near 10^18 make walking the roots far too slow.
- Squares around 2^31 and 2^32, like 46340^2 and 65536^2, check that every value is 64-bit.

Common mistakes:

- `(long long) sqrt((double) n)` with no correction.
- `isqrt(r) - isqrt(l)` instead of `isqrt(r) - isqrt(l - 1)`.
- Reading `l` and `r` into `int`, or into a JavaScript `Number`.
- Walking `s` up to `sqrt(r)` for every question.
- Correcting the guess in only 1 direction.

Related problems in this chapter: `divisor-count-and-sum` (the full divisor count of every `x` up to 10^6, where the squares are exactly the odd ones), `largest-common-step` (another problem on values up to 10^18 where 64-bit care matters) and `lcm-of-list-or-big` (checking a product against 10^18 without overflow).

Interview follow-ups:

- **How many `x` in `[l, r]` have an even number of divisors?** `(r - l + 1)` minus this answer.
- **How many `x` in `[l, r]` have an odd sum of divisors?** The sum of divisors is odd exactly for squares and twice squares, so it is `isqrt(r) - isqrt(l - 1)` plus the same count for `r / 2` and `(l - 1) / 2`.
- **What if every locker starts open instead?** Then the squares end closed and every other locker ends open, so the answer is `(r - l + 1) - (isqrt(r) - isqrt(l - 1))`. The rule for each locker does not change, only what we count.
- **How many perfect cubes are in `[l, r]`?** The same shape with an exact integer cube root, corrected the same way.
- **What if `r` can be up to 2^63 - 1?** Then `(s + 1) * (s + 1)` can pass 2^63; compare with `s + 1 <= x / (s + 1)` instead.

**Revision card:** odd number of divisors = perfect square; answer = `isqrt(r) - isqrt(l - 1)`; `isqrt` = floating-point guess, then `while (s * s > x) s--` and `while ((s + 1) * (s + 1) <= x) s++`; O(q).

**Pair up the divisors and the problem becomes counting squares; count up to `r` minus up to `l - 1`, and never trust a `double` with an integer near 10^18.**
