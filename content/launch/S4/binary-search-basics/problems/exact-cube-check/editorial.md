## Problem

**Given `q` numbers `x` with `|x| ≤ 10^18`, some negative, print for each its integer cube root `r` (so that `r · r · r = x`), or `NO` if `x` is not a perfect cube.**

```
Input:
3
8
-8
7

Output:
2
-2
NO
```

8 is `2 · 2 · 2`, so the answer is 2. -8 is `(-2) · (-2) · (-2)`, so the answer is -2. 7 is between `1^3 = 1` and `2^3 = 8`, and no whole number cubed gives 7, so NO.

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
read x -> s = |x| -> search r with r^3 == s -> found: print r with the sign of x; not found: NO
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

**Example 1:** `8, -8, 7` → `2, -2, NO`.

**Why this example?** A positive cube, its negative mirror and a non-cube right next to the positive one. It checks the sign rule and the NO case with tiny numbers.

**Example 2:** `10^18, -10^18, 10^18 - 1, 3375` → `1000000, -1000000, NO, 15`.

**Why this example?** The largest roots, both signs, and the non-cube just below the top. 3375 is `15^3`, a small cube that a floating-point shortcut gets wrong, as we will see.

**Example 3:** `0, 1, -1, -9` → `0, 1, -1, NO`.

**Why this example?** The 3 numbers that are their own cube roots, and a negative non-cube. 0 is the easiest value to forget.

Let's start from 0 for `s = 9` (the size of `x = -9` from Example 3) and try each `r`:

- `r = 0`: `0^3 = 0 < 9`.
- `r = 1`: `1 < 9`.
- `r = 2`: `8 < 9`.
- `r = 3`: `27 > 9`. Stop: every later cube is bigger still.

No cube was equal to 9, and once a cube passes 9 none can come back to it, so 9 is not a cube. For `s = 8` the same walk stops at `r = 2` with `8 = 8`, a cube. That is the brute force in words: **walk up until the cube is equal to `s` (a cube) or bigger than `s` (not a cube).**

Observations:

- **`r^3` grows as `r` grows** (for `r ≥ 0`). So "is `r^3 ≥ s`?" is false for small `r` and true from some point on. A monotone question, which is all binary search needs.
- **The cubes `0, 1, 8, 27, ...` are a sorted list.** "Is `s` a cube?" is "is `s` in that list?", and the index where it sits is the root. So 1 search answers both "is it a cube?" and "what is the root?".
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

Look at the cubes in order: `0, 1, 8, 27, 64, ...`. They form a **sorted list** indexed by `r`, a list we never have to build: the value at index `r` is `r · r · r`. "Is `s` a cube?" is then exactly the question of the lesson's search: "is `s` in this sorted list, and at which index?" So we run the chapter's one template unchanged, with `mid^3` in place of `a[mid]`:

```
s = |x|
lo = 0, hi = min(s, 10^6)          // if a root exists, it is in [lo, hi]
answer = NO
while lo <= hi:
    mid = lo + (hi - lo) / 2
    cube = mid * mid * mid
    if cube == s: answer = (x < 0 ? -mid : mid); stop    // found
    if cube < s: lo = mid + 1                             // the root can only be right of mid
    else:        hi = mid - 1                             // the root can only be left of mid
```

The **invariant** is the lesson's: *if `s` has an integer cube root, it is between `lo` and `hi`*. Is it true at the start? A root of `s` is at most `s` (for `s ≥ 1`, `r ≤ r^3`, and the root of 0 is 0), and it is at most `10^6`, since `(10^6)^3 = 10^18 ≥ s`. So `[0, min(s, 10^6)]` holds it. Each move keeps the invariant: when `mid^3 < s`, every `r ≤ mid` has a cube that is too small, so the root is right of `mid`; when `mid^3 > s`, it is left of `mid`. Each round drops `mid` itself, so the range shrinks by at least 1. If the loop ends with an empty range, `lo = hi + 1`, and the invariant says there is no root: print NO.

Since `mid ≤ 10^6`, `mid · mid · mid ≤ 10^18`, which fits in a signed 64-bit integer. **The bound on `hi` is our overflow-safe compare.**

Let's walk Example 1.

For `x = 8`, `s = 8`, range `[0, 8]`:

- `mid = 4`. `64 > 8`: `hi = 3`.
- `mid = 1`. `1 < 8`: `lo = 2`.
- `mid = 2`. `8 == 8`: found. `x` is positive, so print 2.

For `x = -8`, `s = 8`, and the same 3 steps find 2. `x` is negative, so print -2. We did not need a second search.

For `x = 7`, `s = 7`, range `[0, 7]`:

- `mid = 3`. `27 > 7`: `hi = 2`.
- `mid = 1`. `1 < 7`: `lo = 2`.
- `mid = 2`. `8 > 7`: `hi = 1`.
- `lo = 2 > hi = 1`: the range is empty. Print NO.

For `s = 10^18` the range is `[0, 10^6]`, about 2^20 numbers, so the search takes about 20 steps. 20 steps per call, `4 · 10^4` calls: under 10^6 steps in total.

Let's also run the search on `3375` from Example 2, the cube that trips up floating point. `s = 3375`, and since `3375 ≤ 10^6`, the range is `[0, 3375]`:

- `mid = 1687`. Its cube is about `4.8 · 10^9 > 3375`: `hi = 1686`.
- `mid = 843`, then `421`, then `210`, then `104`, then `51`, then `25`. Each cube is still bigger than 3375 (`25^3 = 15625`), so `hi` keeps falling: `hi = 24`.
- `mid = 12`. `12^3 = 1728 < 3375`: `lo = 13`.
- `mid = 18`. `5832 > 3375`: `hi = 17`.
- `mid = 15`. `15^3 = 3375`: found. Print 15.

Every number in this walk is an exact integer. There is no `14.999...` anywhere, so nothing can be cut down by a cast. Also note that the range started at 3375 and not at `10^6`: for small `s` the bound `min(s, 10^6)` is just `s`, and the search still took only 10 steps.

There is another correct way to handle the sign. Cubing is monotone on **all** integers, negative ones too: `-3 < -2` and `-27 < -8`. So you could search `r` directly in `[-10^6, 10^6]` for `r^3 == x`, with no `|x|` at all. That works, and `mid = lo + (hi - lo) / 2` is still safe, because `hi - lo` is never negative. We prefer `|x|` because it keeps every number in the search non-negative, which makes the hand runs and the overflow argument simpler. Either way, the point is the same: **a formula that only grows is a sorted list you never build, and the template searches it.**

> **Note:** Elsewhere you may meet a half-open variant: find the first `r` with `r^3 ≥ s` using `while (lo < hi)` and `hi = mid`, then check whether that `r` cubes to `s`. It gives the same answers. This course keeps 1 template, the closed one with `lo <= hi`, `mid + 1` and `mid - 1`, so here we use its plain 3-way form.

**Why is it correct?** The cubes `r^3` for `r = 0, 1, 2, ...` strictly increase, so they are a sorted list without repeats, and the template finds a value in a sorted list exactly when it is there. If `s` is found at `mid`, then `mid^3 = s` and `mid` is the root. If the range runs empty, the invariant says no `r` in `[0, min(s, 10^6)]` cubes to `s`, and no root can lie outside that range, so `s` is not a cube. The sign is right because `(-r)^3 = -(r^3)`.

Now the tempting wrong turns.

The first is to forget negatives: search directly on `x` from 0 upwards. For `x = -8` the range `[0, -8]` is empty from the start, so it prints NO. **But this gives the wrong answer!** -8 is a cube. Example 1 catches it at once. The lesson: read the range of the input, and when it includes negatives, ask what they mean for the answer.

The second is `cbrt`. Many languages have it, and `(long long)cbrt((double)x)` looks perfect. It is not. A floating-point cube root is rarely exact: for `3375 = 15^3` it can return `14.999999999999998`, and the cast to an integer cuts it down to 14. Then `14^3 = 2744 ≠ 3375`, and the program prints NO for a real cube. On our machine this happens for about 14% of all cubes up to `(10^6)^3`, and for big `x` the `double` cannot even hold `x` exactly. Rounding with `llround` instead of cutting helps for small numbers, but near `10^18` the input itself is already rounded. The lesson is the same as for square roots: **an exact integer answer needs an exact integer method.**

> **Note:** If you ever do use a floating-point guess, treat it as a guess. Correct it with integer checks: move down while `r^3 > s`, move up while `(r + 1)^3 ≤ s`. Then the floating point can only cost time, never correctness.

The third is the range. `hi = s` is a true upper bound, since a root is never bigger than the number. But for `s = 10^18` the first `mid` is `5 · 10^17`, and its cube is about `1.25 · 10^53`. In Java the `long` wraps around silently and the comparison becomes nonsense; in C++ signed overflow is undefined behaviour. The fix is `hi = min(s, 10^6)`.

**C++: 1 search on `|x|`, the sign at the end.**

```cpp
long long s = x < 0 ? -x : x;
long long lo = 0, hi = std::min(s, LIMIT);
string ans = "NO";
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long cube = mid * mid * mid;
    if (cube == s) { ans = to_string(x < 0 ? -mid : mid); break; }
    if (cube < s) lo = mid + 1;
    else hi = mid - 1;
}
```

`LIMIT` is `1000000LL`, so both sides of `std::min` are `long long`.

**Java: the same.**

```java
long s = x < 0 ? -x : x;
long lo = 0, hi = Math.min(s, LIMIT);
String ans = "NO";
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long cube = mid * mid * mid;
    if (cube == s) { ans = Long.toString(x < 0 ? -mid : mid); break; }
    if (cube < s) lo = mid + 1;
    else hi = mid - 1;
}
```

Here `LIMIT` is `1000000L`. `x` is read with `in.nextLong()`.

## Writing The Solution

If the search and the sign trick are clear, this part is short. Sanity checks first:

- Is `x` 64-bit, and is `s = |x|` computed without overflow?
- Does `hi` start at `min(s, 10^6)`, so that `mid^3` stays at most `10^18`?
- Is the loop `while (lo <= hi)`, and is the compare 3-way: `== s` found, `< s` gives `lo = mid + 1`, `> s` gives `hi = mid - 1`?
- Does an empty range (`lo > hi`) end with NO?
- Is the sign of `x` put back on the root?
- Does `x = 0` print 0, not NO?
- Is the word exactly `NO`?

[[code-tabs]]

All 5 programs run the same search on `|x|`. C++, Java and C use 64-bit integers, and their `mid * mid * mid` never passes `10^18`. JavaScript reads `x` as a `BigInt`, since a plain number cannot hold values above `2^53` exactly. Python's integers are exact at any size. Java reads with the `In` reader and prints through a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 searches.

[[visual:cube-round-dry-run]]

For 8 the search tries 4, 1 and 2 and finds 2, whose cube is 8. For -8 it runs the very same steps on `s = 8`, and only the printed sign changes. For 7 it tries 3, 1 and 2, no cube equals 7, and the range runs empty, so NO.

**Time complexity:** O(q · log M) with `M = min(|x|, 10^6)`, so about 20 steps per call. For `4 · 10^4` calls that is under 10^6 steps, against `4 · 10^10` for walking up.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Symmetry halves the work.** `(-r)^3 = -(r^3)`, so 1 search on `|x|` handles both signs.
- **A growing formula is a sorted list.** The plain search template answers "is it exact?" and "what is it?" together. The same idea checks perfect squares and perfect powers.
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
- Using `<` and `>` but forgetting the `==` case, so the search never stops on a found root and prints NO for every cube.
- Printing `NO` for 0.
- Reading `x` into a 32-bit `int`.

Related problems in this chapter: `floor-square-root` (the same template for squares, in its last-true form, rounded down instead of checked), `first-second-crossing-target` (a search over time on a formula whose value can overflow), and `roll-number-lookup` (the same "find, then check equality" idea on a sorted array).

Interview follow-ups:

- **How would you print the cube root rounded down for a non-cube?** When the range runs empty, `hi` has stopped at the largest `r` with `r^3 < s`, and `lo = hi + 1`. For `x ≥ 0` the answer is `hi`. For negative `x` be careful: rounding down a negative root means moving away from 0, so the answer is `-lo`.
- **What about `k`-th roots for any `k`?** The same search, with `mid^k` computed by repeated multiplication that stops early once the product passes `s`. That early stop is the overflow-safe check.
- **What if `|x|` can be up to `10^36`?** Use 128-bit integers or `BigInteger`, and search up to `10^12`.
- **How do you test a whole array of numbers for being cubes faster?** If the numbers are small, precompute all cubes up to the limit in a hash set. For big numbers, the per-number search is the right tool.
- **Can you check a cube without any multiplication overflow at all?** Yes: compare `mid` with `s / mid / mid` using integer division, for `mid ≥ 1`. It is slower to read, which is why we prefer the tight bound.

**Revision card:** `s = |x|`; search template on `r` in `[0, min(s, 10^6)]` with the 3-way compare of `mid^3` and `s`; found: print `mid` with the sign of `x`; empty range: NO; about 20 steps; 64-bit, no `cbrt`.

**Exact questions need exact tools: fold the sign away, search a range that cannot overflow, and let the 3-way compare decide.**
