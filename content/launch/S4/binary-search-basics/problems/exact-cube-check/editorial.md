## Problem

**Given `q` numbers `x` with `|x| ≤ 10^18`, some negative, print for each its integer cube root `r` (so that `r · r · r = x`), or `NO` if `x` is not a perfect cube.**

```
Input:
3
8
-8
9

Output:
2
-2
NO
```

8 is `2 · 2 · 2`, so the answer is 2. -8 is `(-2) · (-2) · (-2)`, so the answer is -2. 9 is between `2^3 = 8` and `3^3 = 27`, and no whole number cubed gives 9, so NO.

## Understand The Problem

Let's not jump to code. Let's first see what makes this different from a square root.

A cube root is the number `r` with `r · r · r = x`. 2 things are new compared with square roots:

- **The answer must be exact.** We do not round. Either `x` is a perfect cube and we print its root, or it is not and we print NO.
- **Negative numbers have cube roots.** A square is never negative, but a cube keeps the sign: `(-2)^3 = -8`. So every negative cube has a negative root, and the sign of the root is always the sign of `x`.

This second point gives us a simple plan: **find the root of `|x|`, then put the sign of `x` back.** Since `(-r)^3 = -(r^3)`, `x` is a cube exactly when `|x|` is a cube, and the roots differ only in sign.

The details that decide the output:

- **`x = 0` is a cube:** `0 · 0 · 0 = 0`, so print 0.
- **`x = 1` and `x = -1` are cubes** of 1 and -1.
- **We print the word `NO`** in capital letters for a non-cube, not -1 or 0.
- **`x` can be as big as `10^18` in size,** so it needs 64 bits, and its root can be up to `10^6`.

The shape of the solution, before we know it:

```
read x -> s = |x| -> find r with r^3 >= s, the smallest -> if r^3 == s: print r with the sign of x, else NO
```

> **Note:** When a problem has negative and positive cases that are mirror images, solve the positive case once and map the negative one onto it. 1 search with a sign at the end is easier to get right than 2 searches.

### Questions about the input

- How many calls? **From 1 to `4 · 10^4`.**
- How big is `x`? **From `-10^18` to `10^18`.** Use `long long` or `long`.
- Is `|x|` safe? **Yes.** `-10^18` is far from the bottom of a 64-bit integer (about `-9.2 · 10^18`), so `-x` does not overflow.

### Questions about the output

- How big can a root be? **At most `10^6` in size,** since `(10^6)^3 = 10^18`.
- Can 2 answers be right? **No.** A cube has exactly 1 integer root.
- What do we print for a non-cube? **`NO`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `8, -8, 9` → `2, -2, NO`.

**Why this example?** A positive cube, its negative mirror and a non-cube right next to the positive one. It checks the sign rule and the NO case with tiny numbers.

**Example 2:** `10^18, -10^18, 10^18 - 1, 3375` → `1000000, -1000000, NO, 15`.

**Why this example?** The largest roots, both signs, and the non-cube just below the top. 3375 is `15^3`, a small cube that a floating-point shortcut gets wrong, as we will see.

**Example 3:** `0, 1, -1, -9` → `0, 1, -1, NO`.

**Why this example?** The 3 numbers that are their own cube roots, and a negative non-cube. 0 is the easiest value to forget.

Let's start from 0 for `s = 9` (the size of `x = 9`) and try each `r`:

- `r = 0`: `0^3 = 0 < 9`.
- `r = 1`: `1 < 9`.
- `r = 2`: `8 < 9`.
- `r = 3`: `27 ≥ 9`. Stop.

The first `r` whose cube reaches 9 is 3, but `27 ≠ 9`, so 9 is not a cube. For `s = 8` the same walk stops at `r = 2` with `8 = 8`, a cube. That is the brute force in words: **walk up to the first `r` with `r^3 ≥ s`, then check whether it is equal.**

Observations:

- **`r^3` grows as `r` grows** (for `r ≥ 0`). So "is `r^3 ≥ s`?" is false for small `r` and true from some point on. A monotone question, which is all binary search needs.
- **If `s` is a cube, its root is the first `r` with `r^3 ≥ s`.** If not, that first `r` overshoots, and its cube is strictly bigger than `s`. So 1 search plus 1 comparison answers both "is it a cube?" and "what is the root?".
- **The root is at most `10^6`,** and for `s ≥ 1` at most `s`. So we only search `r` in `[0, min(s, 10^6)]`.
- **Cubing is dangerous.** `(5 · 10^5)^3` is already `1.25 · 10^17`, and a number near `10^9` cubed is `10^27`, far past 64 bits. The range keeps us safe.

### Brute force

Walk up from 0:

```
s = |x|
r = 0
while r * r * r < s:
    r = r + 1
if r * r * r == s: print r with the sign of x
else: print NO
```

It is correct, and the loop always stops, because `r^3` reaches `s` by `r = 10^6`. But for `|x|` near `10^18` it takes up to `10^6` steps, and with `4 · 10^4` calls that is `4 · 10^10` steps. Much too slow.

Our `brute.py` is a different simple method: it takes a floating-point guess `round(s ** (1/3))` and then **corrects it with exact integer steps** (down while the cube is too big, up while the next cube still fits). The guess is only a starting point; the integer steps make the answer exact. It is a good independent checker.

### Optimal

We search for the first `r` with `r^3 ≥ s`, with the chapter's one template:

```
s = |x|
lo = 0, hi = min(s, 10^6)          // hi^3 >= s already
while lo < hi:
    mid = lo + (hi - lo) / 2
    if mid * mid * mid >= s: hi = mid       // mid is big enough, the answer is mid or before it
    else:                    lo = mid + 1   // mid is too small
r = lo
if r * r * r == s: answer = (x < 0 ? -r : r)
else: answer = NO
```

The **invariant**: every `r` below `lo` has `r^3 < s`, and every `r` from `hi` on has `r^3 ≥ s`. Is `hi` really big enough at the start? If `s ≤ 10^6`, then `hi = s`, and `s^3 ≥ s` for every `s ≥ 0`. If `s > 10^6`, then `hi = 10^6`, and `(10^6)^3 = 10^18 ≥ s`. Yes in both cases. When the loop ends, `lo` is the first `r` with `r^3 ≥ s`.

Since `mid ≤ 10^6`, `mid · mid · mid ≤ 10^18`, which fits in a signed 64-bit integer. **The bound on `hi` is our overflow-safe compare.**

Let's walk Example 1.

For `x = 8`, `s = 8`, range `[0, 8]`:

- `mid = 4`. `64 ≥ 8`: `hi = 4`.
- `mid = 2`. `8 ≥ 8`: `hi = 2`.
- `mid = 1`. `1 < 8`: `lo = 2`.
- `lo == hi == 2`. `2^3 = 8 = s`, a cube. `x` is positive, so print 2.

For `x = -8`, `s = 8`, and the same 3 steps give `r = 2`. `x` is negative, so print -2. We did not need a second search.

For `x = 9`, `s = 9`, range `[0, 9]`:

- `mid = 4`. `64 ≥ 9`: `hi = 4`.
- `mid = 2`. `8 < 9`: `lo = 3`.
- `mid = 3`. `27 ≥ 9`: `hi = 3`.
- `r = 3`, but `27 ≠ 9`. Print NO.

For `s = 10^18` the range is `[0, 10^6]`, about 2^20 numbers, so the search takes about 20 steps. 20 steps per call, `4 · 10^4` calls: under 10^6 steps in total.

Let's also run the search on `3375` from Example 2, the cube that trips up floating point. `s = 3375`, and since `3375 ≤ 10^6`, the range is `[0, 3375]`:

- `mid = 1687`. Its cube is about `4.8 · 10^9 ≥ 3375`: `hi = 1687`.
- `mid = 843`, then `421`, then `210`, then `105`, then `52`, then `26`. Each cube is still at least 3375 (`26^3 = 17576`), so `hi` keeps falling: `hi = 26`.
- `mid = 13`. `13^3 = 2197 < 3375`: `lo = 14`.
- `mid = 20`. `8000 ≥ 3375`: `hi = 20`. Then `mid = 17` (`4913`, `hi = 17`), `mid = 15` (`3375 ≥ 3375`, `hi = 15`), `mid = 14` (`2744 < 3375`, `lo = 15`).
- `r = 15`, and `15^3 = 3375`. Print 15.

Every number in this walk is an exact integer. There is no `14.999...` anywhere, so nothing can be cut down by a cast. Also note that the range started at 3375 and not at `10^6`: for small `s` the bound `min(s, 10^6)` is just `s`, and the search is still only about 12 steps.

There is another correct way to handle the sign. Cubing is monotone on **all** integers, negative ones too: `-3 < -2` and `-27 < -8`. So you could search `r` directly in `[-10^6, 10^6]` for the first `r` with `r^3 ≥ x`, with no `|x|` at all. That works, and `mid = lo + (hi - lo) / 2` is still safe, because `hi - lo` is never negative. We prefer `|x|` because it keeps every number in the search non-negative, which makes the hand runs and the overflow argument simpler. Either way, the point is the same: **find a question that is false, then true, and search for the switch.**

**Why is it correct?** "Is `r^3 ≥ s`?" is false, then true, as `r` grows from 0. The template ends at the first true, which is the integer cube root of `s` rounded up. If `s` is a cube, that is exactly its root, and `r^3 == s`. If `s` is not a cube, then `(r - 1)^3 < s < r^3`, no whole number cubes to `s`, and `r^3 ≠ s`. The sign is right because `(-r)^3 = -(r^3)`.

Now the tempting wrong turns.

The first is to forget negatives: search directly on `x` from 0 upwards. For `x = -8` the range is empty, the search returns 0, and `0 ≠ -8`, so it prints NO. **But this gives the wrong answer!** -8 is a cube. Example 1 catches it at once. The lesson: read the range of the input, and when it includes negatives, ask what they mean for the answer.

The second is `cbrt`. Many languages have it, and `(long long)cbrt((double)x)` looks perfect. It is not. A floating-point cube root is rarely exact: for `3375 = 15^3` it can return `14.999999999999998`, and the cast to an integer cuts it down to 14. Then `14^3 = 2744 ≠ 3375`, and the program prints NO for a real cube. On our machine this happens for about 14% of all cubes up to `(10^6)^3`, and for big `x` the `double` cannot even hold `x` exactly. Rounding with `llround` instead of cutting helps for small numbers, but near `10^18` the input itself is already rounded. The lesson is the same as for square roots: **an exact integer answer needs an exact integer method.**

> **Note:** If you ever do use a floating-point guess, treat it as a guess. Correct it with integer checks: move down while `r^3 > s`, move up while `(r + 1)^3 ≤ s`. Then the floating point can only cost time, never correctness.

The third is the range. `hi = s` is a true upper bound, since a root is never bigger than the number. But for `s = 10^18` the first `mid` is `5 · 10^17`, and its cube is about `1.25 · 10^53`. In Java the `long` wraps around silently and the comparison becomes nonsense; in C++ signed overflow is undefined behaviour. The fix is `hi = min(s, 10^6)`.

**C++: 1 search on `|x|`, the sign at the end.**

```cpp
long long s = x < 0 ? -x : x;
long long lo = 0, hi = std::min(s, LIMIT);
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (mid * mid * mid >= s) hi = mid;
    else lo = mid + 1;
}
long long r = lo;
string ans;
if (r * r * r == s) ans = to_string(x < 0 ? -r : r);
else ans = "NO";
```

`LIMIT` is `1000000LL`, so both sides of `std::min` are `long long`.

**Java: the same.**

```java
long s = x < 0 ? -x : x;
long lo = 0, hi = Math.min(s, LIMIT);
while (lo < hi) {
    long mid = lo + (hi - lo) / 2;
    if (mid * mid * mid >= s) hi = mid;
    else lo = mid + 1;
}
long r = lo;
String ans;
if (r * r * r == s) ans = Long.toString(x < 0 ? -r : r);
else ans = "NO";
```

Here `LIMIT` is `1000000L`. `x` is read with `in.nextLong()`.

## Writing The Solution

If the search and the sign trick are clear, this part is short. Sanity checks first:

- Is `x` 64-bit, and is `s = |x|` computed without overflow?
- Does `hi` start at `min(s, 10^6)`, so that `mid^3` stays at most `10^18`?
- Is the condition `mid^3 >= s` (the first `r` big enough), with `hi = mid` and `lo = mid + 1`?
- After the loop, is the cube compared with `==`?
- Is the sign of `x` put back on the root?
- Does `x = 0` print 0, not NO?
- Is the word exactly `NO`?

[[code-tabs]]

All 5 programs run the same search on `|x|`. C++, Java and C use 64-bit integers, and their `mid * mid * mid` never passes `10^18`. JavaScript reads `x` as a `BigInt`, since a plain number cannot hold values above `2^53` exactly. Python's integers are exact at any size. Java reads with the `In` reader and prints through a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 searches.

[[visual:cube-round-dry-run]]

For 8 the search tries 4, 2 and 1 and ends at 2, whose cube is 8. For -8 it runs the very same steps on `s = 8`, and only the printed sign changes. For 9 it tries 4, 2 and 3 and ends at 3, but `27 ≠ 9`, so NO.

**Time complexity:** O(q · log M) with `M = min(|x|, 10^6)`, so about 20 steps per call. For `4 · 10^4` calls that is under 10^6 steps, against `4 · 10^10` for walking up.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Symmetry halves the work.** `(-r)^3 = -(r^3)`, so 1 search on `|x|` handles both signs.
- **"First `r` big enough, then check equality"** answers "is it exact?" and "what is it?" together. The same pattern checks perfect squares, perfect powers, and "is `x` in this sorted list?".
- **A tight range is an overflow guard.** `10^6` is the most a root can be, and it is also what keeps `mid^3` inside 64 bits.
- **`cbrt` and a cast are 2 roundings.** The library rounds once, the cast cuts again, and an exact cube can fall to the integer below.
- **0 is a cube.** The search with `hi = 0` does no steps at all, and `0^3 == 0` gives the answer.

How we tested it:

- The float-guess-plus-integer-correction brute force checked every small test.
- Negative cubes, starting with -8 in the samples, catch a search that ignores the sign.
- Cubes like `15^3 = 3375` and many random cubes catch `(long long)cbrt(x)`.
- Values near `10^18`, cubes and non-cubes, catch `hi = |x|` and its overflowing `mid^3`.
- Cubes and their neighbours `r^3 - 1` and `r^3 + 1` check the equality test.
- `x = 0, 1, -1` and both `±10^18` check the ends.

Common mistakes:

- Printing NO for every negative `x`.
- Trusting `cbrt` or `pow(x, 1.0 / 3)`; `pow` with a negative base and a fractional exponent even gives `NaN`.
- Starting with `hi = |x|` and overflowing `mid * mid * mid`.
- Forgetting the equality check and printing the rounded-up root for a non-cube.
- Printing `NO` for 0.
- Reading `x` into a 32-bit `int`.

Related problems in this chapter: `floor-square-root` (the same "first too big" search for squares, rounded down instead of checked), `first-second-crossing-target` (a search over time on a formula whose value can overflow), and `roll-number-lookup` (the same "find, then check equality" idea on a sorted array).

Interview follow-ups:

- **How would you print the cube root rounded down for a non-cube?** For `x ≥ 0` it is `r - 1` when `r^3 > s`, else `r`. For negative `x` be careful: rounding down a negative root means moving away from 0, so the answer is `-r`.
- **What about `k`-th roots for any `k`?** The same search, with `mid^k` computed by repeated multiplication that stops early once the product passes `s`. That early stop is the overflow-safe check.
- **What if `|x|` can be up to `10^36`?** Use 128-bit integers or `BigInteger`, and search up to `10^12`.
- **How do you test a whole array of numbers for being cubes faster?** If the numbers are small, precompute all cubes up to the limit in a hash set. For big numbers, the per-number search is the right tool.
- **Can you check a cube without any multiplication overflow at all?** Yes: compare `mid` with `s / mid / mid` using integer division, for `mid ≥ 1`. It is slower to read, which is why we prefer the tight bound.

**Revision card:** `s = |x|`; first `r` in `[0, min(s, 10^6)]` with `r^3 ≥ s`; cube iff `r^3 == s`; print `r` with the sign of `x`, else NO; about 20 steps; 64-bit, no `cbrt`.

**Exact questions need exact tools: fold the sign away, search a range that cannot overflow, and let 1 equality check decide.**
