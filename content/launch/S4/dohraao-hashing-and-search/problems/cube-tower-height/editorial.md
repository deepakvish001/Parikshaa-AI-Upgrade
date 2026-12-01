## Problem

**For each of `q` numbers `N` (up to `10^18`), find the largest `k` with `1^3 + 2^3 + ... + k^3 ≤ N`.**

```
Input:
2
8
36

Output:
1
3
```

1 cube needs 1 block. 2 cubes need `1 + 8 = 9` blocks, which is more than 8, so for `N = 8` the answer is 1. 3 cubes need `1 + 8 + 27 = 36` blocks, exactly 36, and 4 cubes need `36 + 64 = 100`, so for `N = 36` the answer is 3.

## Understand The Problem

Let's not jump to code. Let's first name the numbers we are working with.

Write `S(k) = 1^3 + 2^3 + ... + k^3` for the number of blocks a tower of `k` cubes needs. The first few values are:

```
k:     1   2   3    4    5    6    7     8     9    10
S(k):  1   9  36  100  225  441  784  1296  2025  3025
```

For each order we want the **largest `k` with `S(k) ≤ N`**. Adding a cube always adds blocks, so `S(1) < S(2) < S(3) < ...`. The towers that fit are `k = 1, 2, ...` up to the answer, and every taller tower does not fit.

The numbers can be huge. `N` goes up to `10^18`, which does not fit in a 32-bit `int` (about `2.1 · 10^9`) but does fit in a 64-bit `long long` or `long` (about `9.2 · 10^18`). How large can `k` be? We will see that the answer for `N = 10^18` is 44720, so `k` itself is small. The danger is in the **intermediate numbers** we compute on the way.

The shape of the program:

```
read q -> for each N: find the largest k with S(k) <= N -> print k
```

> **Note:** When the input can be near `10^18`, look at every multiplication in your plan and ask: "can this product pass `9.2 · 10^18`?" The input fitting in 64 bits does not mean your formulas do.

### Questions about the input

- How many orders? **From 1 to `4 · 10^4`.** Each one is answered on its own.
- How big is `N`? **From 1 to `10^18`.** Read it into a 64-bit type.
- Is `N` always reachable exactly? **No.** Most `N` lie between 2 values of `S`.

### Questions about the output

- Is there always an answer? **Yes.** `N ≥ 1 = S(1)`, so at least 1 cube fits.
- How large can the answer be? **44720,** for `N` from `S(44720) = 999923121477633600` up to `10^18`.
- What if `N` is exactly `S(k)`? **Then `k` fits.** The condition is `≤`, not `<`.

## Coming Up With The Solution

This is a checkpoint problem, so the statement does not say which tool to use. Let's list the clues.

- **"the largest `k` such that ... at most `N`"**: we want the **last** value for which a yes/no test is true.
- **A tower of `k` cubes fits, so every shorter tower fits too**: the test "does `k` fit?" is **true, true, ..., true, false, false, ...** as `k` grows. A test that switches only once is exactly what **binary search on the answer** needs.
- **"as large as `10^18`"**: 64-bit numbers, and a warning to check every product for overflow.
- **`q` up to `4 · 10^4` orders**: each order must be fast, so we cannot walk `k` up one by one for each order, as we will count.
- There is also a known formula: **`S(k) = (k(k + 1) / 2)^2`**, the square of `1 + 2 + ... + k`. Check it: `S(3) = 36 = 6^2` and `1 + 2 + 3 = 6`. This gives `S(k)` in O(1) instead of a loop.

So the clues point to: **binary search for the last `k` that fits, with an O(1), overflow-safe test of `S(k) ≤ N`**. Let's work out some cases by hand first.

**Example 1:** `N = 8` → 1 and `N = 36` → 3.

**Why this example?** 8 is just below `S(2) = 9`, and 36 is exactly `S(3)`. It checks both sides of the `≤`.

**Example 2:** `N = 1, 9, 35, 10^18` → `1, 2, 2, 44720`.

**Why this example?** It has the smallest `N`, an exact value, a value 1 below an exact value, and the largest `N`. The last one forces 64-bit numbers and a search range that reaches 44720.

**Example 3:** `N = 999923121477633600` → 44720 and `N = 999923121477633599` → 44719.

**Why this example?** The 2 values differ by 1 near `10^18`. A `double` keeps only about 16 significant digits, so it stores both as the same number. Any solution that uses floating-point square roots gives the same answer for both, and 1 of them is wrong.

Let's do Example 1 by hand with the simplest idea, from the first cube:

- `N = 8`: add `1^3 = 1`, total 1, fits. Next is `2^3 = 8`, total would be 9, more than 8. Stop: `k = 1`.
- `N = 36`: totals 1, 9, 36, all at most 36. Next is `4^3 = 64`, total would be 100. Stop: `k = 3`.

Observations:

- **`S(k)` grows very fast,** about like `k^4 / 4`. So the answer stays small: about `(4N)^(1/4)`, which is 44720 for `N = 10^18`.
- **The test "fits" is true up to the answer and false after it.** That is a monotone test.
- **`S(k)` is a perfect square, `t^2` with `t = k(k + 1) / 2`.** For `k = 44720`, `t` is 999961560, under `10^9`.

Where does the formula come from? Look at the table again: `S(1) = 1 = 1^2`, `S(2) = 9 = 3^2`, `S(3) = 36 = 6^2`, `S(4) = 100 = 10^2`. The numbers 1, 3, 6, 10 are `1`, `1 + 2`, `1 + 2 + 3`, `1 + 2 + 3 + 4`. A short proof by induction: if `S(k - 1) = T(k - 1)^2` with `T(k) = k(k + 1) / 2`, then `T(k)^2 - T(k - 1)^2 = (T(k) - T(k - 1)) · (T(k) + T(k - 1)) = k · k^2 = k^3`, because `T(k) - T(k - 1) = k` and `T(k) + T(k - 1) = k^2`. So adding the cube `k^3` turns `T(k - 1)^2` into `T(k)^2`. You do not need to prove it in a contest, but checking it on 3 or 4 rows of the table, as we just did, is a good habit before you trust any formula.

### Brute force

The plain way adds cubes until the next one does not fit.

```
for each N:
    k = 0, total = 0
    while total + (k + 1)^3 <= N:
        k = k + 1
        total = total + k^3
    print k
```

It is correct: it stops at the first cube that would not fit, so `k` is the last one that does. The numbers stay safe, since `total ≤ N ≤ 10^18` and the next cube is at most about `9 · 10^13`.

How slow is it? For `N = 10^18` it takes 44720 steps, and there can be `4 · 10^4` orders, so about **1.8 · 10^9 steps**. In C++ that can just pass or just fail, and in Python it is far too slow. It is our `brute.py`, run on the small tests.

### Optimal

We search for the **last `k` that fits**, with the closed template.

1. **The range.** The answer is at least 1, and at most `N`, because `k` cubes need at least `k` blocks. It is also below `2 · 10^6`, because `S(2 · 10^6)` is about `4 · 10^24`, far more than `10^18`. So `lo = 1` and `hi = min(N, 2 · 10^6)`.
2. **The loop.** While `lo <= hi`: take `mid = lo + (hi - lo) / 2`. If `mid` fits, save `ans = mid` and move `lo = mid + 1` to look for a taller tower. Otherwise move `hi = mid - 1`.
3. **The test.** `t = mid · (mid + 1) / 2`. We need `t · t ≤ N`. We test **`t ≤ N / t`** with integer division instead.

Why is `t ≤ N / t` the same as `t · t ≤ N`? For positive integers, `t · t ≤ N` means `t ≤ N / t` in real numbers, and since `t` is a whole number, that is the same as `t ≤ floor(N / t)`. In the other direction, `t ≤ floor(N / t)` gives `t · t ≤ t · floor(N / t) ≤ N`. So the 2 tests always agree, and the second one never forms a number larger than `N`.

Why not just compute `t · t`? Because `mid` can be up to `10^6` in the first steps. Then `t` is about `5 · 10^11`, and `t · t` is about `2.5 · 10^23`, almost 30000 times larger than the 64-bit limit. In Java the product wraps around to some meaningless value, often small or negative, and the test says "fits" for a tower that is far too tall. In C++ signed overflow is undefined behaviour. **But this gives the wrong answer!** It happens only on the large tests, which is why it is easy to miss. The lesson: **when a product might overflow, move 1 factor to the other side as a division.**

Let's walk the search for `N = 36`. `lo = 1`, `hi = 36`.

- `mid = 18`: `t = 171`, and `36 / 171 = 0`, so `171 ≤ 0` is false. `hi = 17`.
- `mid = 9`: `t = 45`, `36 / 45 = 0`, false. `hi = 8`.
- `mid = 4`: `t = 10`, `36 / 10 = 3`, false. `hi = 3`.
- `mid = 2`: `t = 3`, `36 / 3 = 12`, `3 ≤ 12` true. `ans = 2`, `lo = 3`.
- `mid = 3`: `t = 6`, `36 / 6 = 6`, `6 ≤ 6` true. `ans = 3`, `lo = 4`.
- `lo = 4 > hi = 3`: stop. The answer is 3.

**Why is it correct?** At every step, every `k < lo` that we have ruled out fits and `ans` is the largest of them found, and every `k > hi` does not fit. The test is monotone, so moving `lo` past a fitting `mid` and `hi` below a failing `mid` never throws away the answer. The loop ends with `lo = hi + 1`, and `ans` is the last `k` that fits.

Now the other wrong turns.

**The closed form with doubles.** Solve `(k(k + 1) / 2)^2 ≤ N` directly: `k(k + 1) / 2 ≤ sqrt(N)`, so `k = floor((sqrt(8 · sqrt(N) + 1) - 1) / 2)`. It is O(1) and passes most tests. But a `double` has 53 bits, about 16 digits. `999923121477633599` and `999923121477633600` become the same `double`, so the formula gives 44720 for both, and the first one should be 44719. If you want the formula, compute an exact integer square root and correct it with integer checks, `while (r · r > N) r--`, which is easy to get wrong. The binary search needs no floating point at all.

**Printing `lo` instead of `ans`.** When the loop stops, `lo` is the first `k` that does **not** fit, 1 more than the answer. That is the reason the template keeps a separate answer variable: you save `mid` the moment it is known to fit, and you never have to reason about where `lo` and `hi` end.

**A top that is too small.** "`S(k)` is about `k^4`, so `k ≤ N^(1/4) = 31623`." But `S(k)` is about `k^4 / 4`, so `k` reaches about `1.41 · N^(1/4) = 44720`. With `hi = 31623` every answer above 31623 is cut down. When you are not sure, choose a generous top like `2 · 10^6` and make sure the test stays safe there; the search costs only 1 more step each time you double the range.

> **Note:** A loose upper bound costs almost nothing in binary search: doubling the range adds 1 step. A tight bound that is too small breaks the answer. Prefer a safe, generous `hi`, and check that your test cannot overflow at that `hi`.

**C++: the closed search with a division test.**

```cpp
long long lo = 1, hi = min(n, 2000000LL), ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long t = mid * (mid + 1) / 2;
    if (t <= n / t) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
cout << ans << "\n";
```

`mid * (mid + 1)` is at most about `4 · 10^12`, safe in `long long`. `n / t` is safe because `t ≥ 1`.

**Java: the same with `long`.**

```java
long lo = 1, hi = Math.min(n, 2000000L), ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long t = mid * (mid + 1) / 2;
    if (t <= n / t) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
out.append(ans).append('\n');
```

Read `N` with `nextLong()`, and write `2000000L` with the `L`, so that `Math.min` compares 2 `long` values.

## Writing The Solution

Sanity checks before you submit:

- Is `N` read into a 64-bit type?
- Is the range `lo = 1`, `hi = min(N, 2 · 10^6)`, so the answer 44720 is inside it?
- Is the loop `while (lo <= hi)` with `mid = lo + (hi - lo) / 2`?
- Do you save `ans = mid` on a fit and print `ans`, not `lo`?
- Is the test `t <= N / t`, with no `t * t` anywhere?
- Is there no `double`, `sqrt` or `pow` in the program?
- With many orders, do you print through a buffer, not 1 flush per line?

[[code-tabs]]

All 5 programs run the same closed search for each order. C++, Java and C use 64-bit integers. Python's integers never overflow, but it uses the same division test so the code matches the others. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, so it uses `BigInt` for `N` and every value in the search. Java and C++ collect the answers and print them once.

## Testing / Reflection

Let's run the program on Example 1 and watch the search close in on the answer for each order.

[[visual:cube-tower-dry-run]]

For `N = 8`, the tries 4 and 2 are too many, and 1 fits: the answer is 1. For `N = 36`, the tries 18, 9 and 4 are too many, then 2 and 3 fit: the answer is 3.

**Time complexity:** O(q · log(2 · 10^6)), about 21 steps per order, so under `10^6` steps for `4 · 10^4` orders, against about `1.8 · 10^9` for the brute force.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **"The largest `k` such that ..." with a monotone test is binary search on the answer,** even when no array is in sight.
- **A formula for `S(k)` makes each test O(1).** Without it, each test would be a loop.
- **Overflow hides in the test, not in the input.** `N` fits in 64 bits; `t · t` does not.
- **Floating point is not exact near `10^18`.** Integers and a division test are.
- **The answer variable makes the template safe:** `ans` holds the last success, and `lo` is never printed.

How we tested it:

- The brute force, which adds cubes one by one, checked every small test.
- Values `S(k) - 1`, `S(k)` and `S(k) + 1`, for many `k` and especially near 44720, catch off-by-one errors and the `double` formula.
- Large `N` everywhere catch `t * t` overflow, since the first `mid` is near `10^6`.
- Values above `S(31624)` catch a search top of 31623.
- `N = 1`, `2` and `9` check the smallest answers.
- `4 · 10^4` orders with `N` near `10^18` check the speed.

Common mistakes:

- Forming `t * t` or `mid * mid * mid`.
- Using `sqrt`, `cbrt` or `pow` on doubles.
- Printing `lo` or `hi` instead of the saved answer.
- A search top that is too small, or the default `int` type for `N`.
- Writing `mid = (lo + hi) / 2`: here it is safe, since `lo + hi ≤ 4 · 10^6`, but `lo + (hi - lo) / 2` is safe always, so make it the habit.

Related problems in this chapter: `kth-free-locker` (the last position that satisfies a monotone test), `name-boards-from-letter-stock` (binary search on the answer with a counting check) and `least-frequent-badge` (a review of 1-pass counting).

Interview follow-ups:

- **What if `N` can be up to `10^36`?** The answer reaches about `1.4 · 10^9`, and `t` reaches about `10^18`, still in 64 bits, but `N` itself needs 128 bits or a big-integer type. The division test still works.
- **What if you must answer with the formula, in O(1)?** Compute `r = floor(sqrt(N))` exactly with an integer square root, then the largest `k` with `k(k + 1) / 2 ≤ r`, again with an exact integer root. Both need integer corrections after any floating-point guess.
- **What if the cubes were squares, `1^2 + ... + k^2`?** The same search with `S(k) = k(k + 1)(2k + 1) / 6`, tested by dividing step by step to avoid overflow.
- **What if `q` were `10^6`?** Precompute `S(1..44720)` once into an array and answer each order with a binary search over that sorted array, or sort the orders and walk them together.
- **What if Lakshmamma wanted the tower to use exactly `N` blocks?** Check whether `S(ans) == N`; that happens only when `N` is a perfect square of a triangular number.

**Revision card:** last `k` with `S(k) = (k(k + 1) / 2)^2 ≤ N`: closed binary search `lo = 1`, `hi = min(N, 2 · 10^6)`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, test `t <= N / t`, `ans = mid` on a fit; O(log) per order. No `t * t`, no `double`, print `ans`.

**When a yes/no test switches once, search for the switch; and when a product might not fit, divide instead of multiplying.**
