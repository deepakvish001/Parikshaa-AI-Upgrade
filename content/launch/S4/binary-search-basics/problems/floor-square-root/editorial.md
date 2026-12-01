## Problem

**Given `q` numbers `x`, each up to `10^18`, print for each the largest `r` with `r · r ≤ x`: the side of the biggest full square of diyas.**

```
Input:
3
10
0
4

Output:
3
0
2
```

With 10 diyas, a 3 by 3 square uses 9 and fits, but a 4 by 4 square needs 16, which is too many. So the side is 3. With 0 diyas the side is 0. With 4 diyas a 2 by 2 square uses all of them.

## Understand The Problem

Let's not jump to code. Let's first be clear what is asked and why it is harder than it looks.

The task is the **integer square root**, rounded down: the largest whole number `r` whose square is not more than `x`. In maths it is written `⌊√x⌋`. Most languages have a `sqrt` function, so the first thought is "just call `sqrt`". Hold that thought; we will come back to it, because it is exactly where this problem bites.

The details that decide the output:

- **`x` can be 0.** Then `r = 0`, since `0 · 0 = 0`.
- **`x` can be a perfect square,** like 4 or 25. Then `r · r = x` exactly, and `r` itself is the answer, not `r - 1`.
- **`x` can be just below a perfect square,** like 24. Then the answer is 1 less than the square root of the next square: 4, not 5.
- **`x` can be huge, up to `10^18`.** That needs a 64-bit integer, and it is where floating point stops being exact.
- **We print `r`, not `r · r`.** The side of the square, not the diyas used.

The shape of the solution, before we know it:

```
read x -> find the largest r with r * r <= x -> print r
```

> **Note:** When a number in the input can reach `10^18`, ask 2 questions before anything else. Does every value I compute fit in 64 bits? And does any step pass through a `double`, which holds only about 15 to 16 exact digits?

### Questions about the input

- How many lanes? **From 1 to `4 · 10^4`.**
- How big is `x`? **From 0 to `10^18`.** It does not fit in a 32-bit `int`; use `long long` or `long`.
- Can `x` be negative? **No.** A lane cannot get fewer than 0 diyas.

### Questions about the output

- Is there always an answer? **Yes.** `r = 0` always fits, so the largest `r` exists.
- How big can `r` be? **At most `10^9`,** because `10^9 · 10^9 = 10^18`. So `r` itself fits in a 32-bit `int`, but `r · r` does not.
- Can 2 answers be right? **No.** The largest `r` is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `x = 10, 0, 4` → `3, 0, 2`.

**Why this example?** A normal non-square (10), the smallest possible input (0) and a perfect square (4). Each one tests a different end of the answer: in between 2 squares, at 0, and exactly on a square.

**Example 2:** `x = 10^18` and `10^18 - 1` → `10^9` and `999999999`.

**Why this example?** It is the largest input and the one just below it. Their answers differ by 1, but as `double` values the 2 inputs are the same number. This example exists to catch floating point.

**Example 3:** `x = 1, 2, 3, 24, 25` → `1, 1, 1, 4, 5`.

**Why this example?** Many inputs share an answer (1, 2 and 3 all give 1), and 24 and 25 sit on the 2 sides of a perfect square. A solution that rounds up instead of down prints 2 for the 2 and 3, and 5 for the 24.

Let's start from 0 for `x = 10` and simply try each side:

- `r = 0`: `0 · 0 = 0 ≤ 10`, fits.
- `r = 1`: `1 ≤ 10`, fits.
- `r = 2`: `4 ≤ 10`, fits.
- `r = 3`: `9 ≤ 10`, fits.
- `r = 4`: `16 > 10`, too big. Stop.

The last `r` that fit is 3. That is the brute force in words. Look at the column of results: fits, fits, fits, fits, too big, and every bigger `r` is also too big, because squares only grow. **The answers are a block of "fits" followed by a block of "too big".** We want the edge between them.

Observations:

- **`r · r` grows as `r` grows.** So "does `r` fit?" is true for every `r` up to the answer and false after it. This is a **monotone** question, and that is all binary search needs. There is no array here; we search over the numbers `r` themselves.
- **The answer is at most `10^9`,** and for `x ≥ 1` it is also at most `x` (since `r ≤ r · r ≤ x` for `r ≥ 1`). So we never need to try an `r` above `min(x, 10^9)`.
- **`r · r` can be huge.** If we ever try an `r` near `x = 10^18`, its square overflows 64 bits. Keeping the range small is not only faster, it is what keeps the arithmetic correct.

### Brute force

Count up from 0:

```
r = 0
while (r + 1) * (r + 1) <= x:
    r = r + 1
print r
```

It is correct: it stops at the first `r + 1` that is too big, so `r` is the last one that fits. But for `x = 10^18` it loops `10^9` times, about 1 second of C++ for 1 lane. With `4 · 10^4` lanes that is `4 · 10^13` steps. Far too slow.

Our `brute.py` is not this loop. It uses Python's `math.isqrt`, which computes the exact integer square root of any whole number. It is an independent checker for the tests, written in 1 line, and it never touches floating point.

> **Note:** A brute force does not have to be a loop. Any simple, surely correct method works as a checker, even a library call, as long as it does not share the idea you are testing.

### Optimal

We want the **last** `r` that fits, that is, the largest `r` with `r · r ≤ x`. "Find the last `true` of a monotone question" is the chapter's one template in its last-true form: when `mid` fits, remember it and look right for a bigger one; when it does not, look left.

```
lo = 0, hi = min(x, 10^9), r = 0     // the answer is in [lo, hi]; r = 0 always fits
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if mid * mid <= x:               // mid fits
        r = mid                      // remember it
        lo = mid + 1                 // a bigger side can only be right of mid
    else:
        hi = mid - 1                 // mid is too big, and so is everything right of it
// now r = the largest side that fits
```

The range `[lo, hi]` is **closed**, and the **invariant** before every round is: every `r` left of `lo` fits (`r · r ≤ x`), every `r` right of `hi` is too big (`r · r > x`), and `r` holds the largest fitting side seen so far. At the start nothing is left of 0, and nothing right of `hi = min(x, 10^9)` can be the answer: for `x ≥ 1` a side above `x` has a square above `x`, and a side above `10^9` has a square above `10^18 ≥ x`. Each round drops `mid` itself, so the range shrinks by at least 1, and the loop ends when `lo = hi + 1`. Then every side is either known to fit or known to be too big, and `r` is the last that fits. `r` starts at 0, which is right because `0 · 0 ≤ x` always.

How big can `mid · mid` get? `mid` is never above `hi ≤ 10^9`, so `mid · mid ≤ 10^18`. That fits in a signed 64-bit integer, whose limit is about `9.2 · 10^18`. **This bound is the overflow-safe compare.** We did not need anything clever; we only refused to try an `r` that could not be the answer anyway.

Let's walk Example 1 for `x = 10`. The range is `[0, 10]`.

- `mid = 0 + (10 - 0) / 2 = 5`. `25 > 10`, too big: `hi = 4`.
- `mid = 0 + (4 - 0) / 2 = 2`. `4 ≤ 10`, fits: `r = 2`, `lo = 3`.
- `mid = 3 + (4 - 3) / 2 = 3`. `9 ≤ 10`, fits: `r = 3`, `lo = 4`.
- `mid = 4 + (4 - 4) / 2 = 4`. `16 > 10`, too big: `hi = 3`.
- `lo = 4 > hi = 3`, the range is empty. The answer is `r = 3`.

For `x = 0`, the range is `[0, 0]`. `mid = 0`, `0 ≤ 0` fits, `r = 0`, `lo = 1`. The answer is 0.

For `x = 4`, the range is `[0, 4]`. `mid = 2`, `4 ≤ 4` fits, `r = 2`, `lo = 3`. `mid = 3`, `9 > 4`, `hi = 2`. The answer is `r = 2`. Note the `≤` in "fits": on a perfect square, `mid · mid == x` counts as fitting, so the square itself is kept.

For `x = 10^18`, the range starts as `[0, 10^9]`, about 2^30 numbers. Halving it takes about 30 steps. 30 steps per lane, `4 · 10^4` lanes: about `1.2 · 10^6` steps in total.

**Why is it correct?** The question "is `r · r > x`?" is false for every `r` up to `⌊√x⌋` and true for every `r` after it. The template keeps the invariant at every step, shrinks the range every step, and ends with `r` at the last side that fits, which is `⌊√x⌋`.

> **Note:** Elsewhere you may meet a half-open form: search the first too-big side with `hi = min(x, 10^9) + 1`, `while (lo < hi)` and `hi = mid`, then print `lo - 1`. It gives the same answer. This course keeps 1 template, the closed one with a remembered answer, so that `lo <= hi`, `mid - 1` and `mid + 1` never change from problem to problem.

Now the tempting wrong turns.

The first, and the reason this problem exists, is `sqrt` on a `double`. `(long long)sqrt((double)x)` passes every small test. **But this gives the wrong answer!** A `double` stores 53 bits of a number, about 15 to 16 decimal digits. `10^18 - 1` has 18 digits. Converting it to `double` rounds it to the nearest value the `double` can hold, which is `10^18` itself. The square root of that is exactly `10^9`, and the program prints `1000000000` for `x = 999999999999999999`, though `10^9 · 10^9 = 10^18` is more than `x`. The same happens for every `x = r · r - 1` once `x` passes about `9 · 10^15`. The lesson: **`double` is not exact above 2^53. When an answer must be an exact integer, compute it with integers.**

> **Note:** Some programmers fix `sqrt` with a correction loop: take `r = sqrt(x)`, then `while r * r > x: r--` and `while (r + 1) * (r + 1) <= x: r++`. That works, and it is a fine trick to know. But the binary search is exact by itself, and it is the same idea you will reuse for cube roots and other monotone formulas, where there is no library function.

The second wrong turn is the range. `hi = x` is a correct bound in maths, since the answer is never above `x`. But the first `mid` is then about `5 · 10^17`, and `mid * mid` is about `2.5 · 10^35`. In Java a `long` silently wraps around, the product becomes some unrelated number, maybe negative, and the search walks the wrong way. In C++ signed overflow is undefined behaviour, which is worse. The fix is the bound `min(x, 10^9)`, or a compare that never multiplies, like `mid > x / mid` (for `mid ≥ 1`).

The third is rounding the wrong way: searching for the first `r` with `r · r ≥ x` and printing it. On 4 it prints 2, on 25 it prints 5, and it looks right. On 10 it prints 4, and a 4 by 4 square needs 16 diyas, which the lane does not have. That is the ceiling of the square root, not the floor. Check a non-square every time.

**C++: the search, in `long long`.**

```cpp
long long lo = 0, hi = std::min(x, LIMIT), r = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (mid * mid <= x) { r = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

`LIMIT` is `1000000000LL`. We write `std::min` with both sides `long long`, because `min(x, 1000000000)` with an `int` literal does not compile in C++.

**Java: the same with `long`.**

```java
long lo = 0, hi = Math.min(x, LIMIT), r = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (mid * mid <= x) { r = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

Here `LIMIT` is `1000000000L`. Read `x` with `in.nextLong()`; `nextInt()` would throw on anything above `2^31 - 1`.

## Writing The Solution

If the search is clear, this part is short. Sanity checks first:

- Is `x` read into a 64-bit type?
- Does `hi` start at `min(x, 10^9)`, never at `x`?
- Is `mid` 64-bit, so `mid * mid` is computed in 64 bits?
- Does "fits" use `≤` (`mid * mid <= x`), so that perfect squares keep their root?
- Is the loop `while (lo <= hi)`, with `lo = mid + 1` after remembering `r = mid`, and `hi = mid - 1` otherwise?
- Do we print the remembered `r`, not `lo`?
- Does `x = 0` give 0?
- No `sqrt`, no `pow`, no `double` anywhere?

[[code-tabs]]

All 5 programs run the same search for every lane. C++, Java and C use 64-bit integers, and their `mid * mid` never passes `10^18`. JavaScript numbers are exact only up to `2^53`, so the JavaScript program reads `x` as a `BigInt` and does the whole search in `BigInt`. Python's integers are exact at any size. Java reads with the `In` reader and prints through a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch each range shrink.

[[visual:diya-square-dry-run]]

For 10 the search tries 5, 2, 3 and 4; the last side that fit was 3, so 1 diya goes to the gate. For 0 it tries only 0. For 4 it tries 2 and 3; the last side that fit was 2, and no diya is left over.

**Time complexity:** O(q · log M), where `M = min(x, 10^9)`, so at most about 30 steps per lane. For `4 · 10^4` lanes that is about `1.2 · 10^6` steps, against up to `4 · 10^13` for counting up.

**Space complexity:** O(1) besides the output. Each lane uses a few variables.

Interesting observations:

- **Binary search does not need an array.** It needs a question that is false, then true, as a number grows. Here the number is the side `r`.
- **The range is part of correctness.** A tight `hi` makes the search shorter and keeps `mid * mid` inside 64 bits.
- **`double` has about 15 to 16 exact digits.** `10^18` has 19. Anything that must be exact at that size must stay in integers.
- **Floor, not ceiling.** "Last side that fits" gives the floor; "first side big enough" gives the ceiling. Say which one you want before you write the condition.
- **Perfect squares and their neighbours are the test cases.** `r · r - 1`, `r · r`, `r · r + 1`.

How we tested it:

- Python's exact `math.isqrt` checked every small test.
- Tests with `x = r · r - 1` for big `r` (between `10^8` and `10^9`) make `sqrt` on a `double` print 1 too much.
- Tests with values near `10^18` make `hi = x` overflow `mid * mid`.
- Tests with perfect squares and their neighbours check `≤` against `<` and floor against ceiling.
- `x = 0`, `x = 1` and the largest `x = 10^18` check both ends.
- `x = 2^31 - 1` and `2^32` check that `x` is not read into a 32-bit `int`.

Common mistakes:

- Using `sqrt` on a `double` for values above about `9 · 10^15`.
- Starting with `hi = x` or `hi = x + 1` and overflowing `mid * mid`.
- Reading `x` with `nextInt()` or into an `int`.
- Printing `lo` after the loop instead of the remembered `r`; `lo` ends 1 past it, at the first too-big side.
- Using `>=` and getting the ceiling square root.
- Writing `mid = (lo + hi) / 2`, which is fine here but overflows when `lo` and `hi` themselves are near the top of the type; the template form `lo + (hi - lo) / 2` never does.

Related problems in this chapter: `exact-cube-check` (the same search for cubes, with negative numbers too), `first-second-crossing-target` (the same "first true" search over time, where the formula itself needs an overflow-safe check), and `best-bid-under-budget` (the same floor idea over a sorted array instead of over numbers).

Interview follow-ups:

- **How would you check whether `x` is a perfect square?** Compute `r` this way and test `r * r == x`. No floating point needed.
- **What about the ceiling square root?** It is `r` if `r · r == x`, else `r + 1`. Or search for the first `r` with `r · r ≥ x`.
- **Can you avoid the `min(x, 10^9)` bound?** Yes: compare `mid > x / mid` instead of `mid * mid > x` (for `mid ≥ 1`). Integer division never overflows. Be careful that it means the same thing: `mid * mid > x` is equal to `mid > x / mid` with rounding down.
- **What if `x` can be up to `10^36`?** Use 128-bit integers (`__int128` in C++, `BigInteger` in Java), or Python. The search is the same, about 60 steps.
- **Is there something faster than 30 steps?** Newton's method on integers converges in a handful of steps. It is what `math.isqrt` uses inside. For this problem 30 steps per lane is already far below the limit.

**Revision card:** last `r` with `r · r ≤ x` in `[0, min(x, 10^9)]` (fits: `r = mid`, `lo = mid + 1`; else `hi = mid - 1`); `mid = lo + (hi - lo) / 2`; 64-bit, no `double`; about 30 steps per `x`.

**When the answer is an exact integer, search for it with integers: a monotone question, a tight range, and a compare that cannot overflow beat any floating-point shortcut.**
