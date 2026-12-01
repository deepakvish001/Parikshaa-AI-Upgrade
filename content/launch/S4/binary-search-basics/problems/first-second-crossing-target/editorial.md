## Problem

**A train covers `f(t) = a · t · t + b · t` centimetres in `t` whole seconds (`1 ≤ a, b ≤ 10^9`). For each of `q` posts at distance `T ≤ 10^18`, print the smallest whole `t ≥ 0` with `f(t) ≥ T`.**

```
Input:
2 3 3
0
5
20

Output:
0
1
3
```

Here `f(t) = 2t^2 + 3t`, so the train is at 0, 5, 14, 27, ... centimetres after 0, 1, 2, 3, ... seconds. The post at 0 is reached at `t = 0`. The post at 5 is reached exactly at `t = 1`. The post at 20 is passed between second 2 (14) and second 3 (27), so the first whole second at or past it is 3.

## Understand The Problem

Let's not jump to code. Let's first see what kind of search this is, and where it can go wrong.

We have a formula, not an array. For every whole second `t` it tells us where the train is. For every post we want **the first second at which the train is at the post or beyond it**. 3 words in the statement decide the details:

- **"smallest"**: we want the first such `t`, not any.
- **"≥"**: reaching the post exactly counts. If `f(1) = 5` and the post is at 5, the answer is 1, not 2.
- **"`t ≥ 0`"**: second 0 is allowed. A post at `T = 0` is reached before the train moves.

The big hidden danger is the size of the numbers. The answer can be as large as `10^9` (with `a = b = 1` and `T = 10^18`). If we ever evaluate `f(t)` for `t` near `10^9` with `a = 10^9`, then `a · t · t` is about `10^27`. A signed 64-bit integer stops at about `9.2 · 10^18`. **So we cannot simply compute `f(t)` and compare it with `T`.** We need a check that never builds a number that big.

The shape of the solution, before we know it:

```
for every post T: search t in a safe range -> check "f(t) >= T" without overflow -> print the first good t
```

> **Note:** When a formula has a product of 2 or 3 inputs, write down its largest possible value before coding. Here it is `10^9 · 10^9 · 10^9 = 10^27`. That 1 line tells you whether 64 bits are enough, and here they are not.

### Questions about the input

- How big are `a` and `b`? **From 1 to `10^9`.** Both are positive, so the train never stops or goes back.
- How many posts? **From 1 to `4 · 10^4`.**
- How far is a post? **From 0 to `10^18`.** `T` needs 64 bits.

### Questions about the output

- Is there always an answer? **Yes.** `f(10^9) ≥ 10^18 + 10^9 > T`, so every post is reached by `t = 10^9`.
- How big can the answer be? **Up to `10^9`.**
- Can 2 answers be right? **No.** The smallest `t` is unique.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `a = 2, b = 3`, posts `0, 5, 20` → `0, 1, 3`.

**Why this example?** It has a post at 0 (the answer is 0, before the train moves), a post the train reaches exactly on a whole second (5 at `t = 1`), and a post the train passes between 2 seconds (20, between 14 and 27). Those are the 3 kinds of posts.

**Example 2:** `a = b = 10^9`, posts `10^18, 1, 2 · 10^9` → `31623, 1, 1`.

**Why this example?** The largest `a` and `b`. Here `f(t)` grows fast, so even `10^18` is reached after 31623 seconds. But a careless search tries `t` around `5 · 10^8` first, and `10^9 · (5 · 10^8)^2` overflows. The post at `2 · 10^9 = f(1)` checks the exact hit again.

**Example 3:** `a = b = 1`, posts `2, 3, 7, 10^18` → `1, 2, 3, 10^9`.

**Why this example?** The slowest train. `f(t) = t^2 + t`, so the answer for `10^18` is the largest possible, `10^9`, because `f(10^9 - 1) = 10^18 - 10^9` is just short.

Let's start from `t = 0` for the post at 20 in Example 1 and walk second by second:

- `t = 0`: `f = 0 < 20`.
- `t = 1`: `f = 2 + 3 = 5 < 20`.
- `t = 2`: `f = 8 + 6 = 14 < 20`.
- `t = 3`: `f = 18 + 9 = 27 ≥ 20`. Stop. The answer is 3.

That is the brute force in words. Look at the column of results: short, short, short, reached, and every later second is also reached. **The answers are a block of "short" followed by a block of "reached".** We want the first "reached".

Observations:

- **`f` only grows.** Since `a, b ≥ 1`, `f(t + 1) - f(t) = a · (2t + 1) + b > 0`. The train moves forward every second. So "is `f(t) ≥ T`?" is false, then true, and stays true. That is the monotone question binary search needs.
- **The answer is at most `min(T, 10^9)`.** `f(T) = a · T · T + b · T ≥ T` for any `T ≥ 0`, and `f(10^9) > 10^18 ≥ T`. Both bounds are already "reached", so either can be `hi`.
- **`b · t` is safe, `a · t · t` is not.** With `t ≤ 10^9`, `b · t ≤ 10^18` and `t · t ≤ 10^18` both fit in 64 bits. Only the product with `a` can overflow.

### Brute force

Walk up 1 second at a time:

```
t = 0
while a * t * t + b * t < T:
    t = t + 1
print t
```

It is correct by construction: it returns the first `t` that reaches `T`. But the answer can be `10^9`, so 1 post can take `10^9` steps, and there are up to `4 · 10^4` posts. That is `4 · 10^13` steps. Far too slow. (It also overflows in C++ or Java near the end, but it never gets that far in time.)

Our `brute.py` is a different checker. It solves `a t^2 + b t = T` with the quadratic formula, using exact integer square roots (`math.isqrt`), takes the whole number next to the real root as a guess, and then moves the guess up or down with exact integer checks until it is the first good second. Independent of the binary search, and exact.

> **Note:** The quadratic formula with `double` is tempting here: `t = ceil((-b + sqrt(b^2 + 4aT)) / (2a))`. But `b^2 + 4aT` can be about `4 · 10^27`, and a `double` keeps only about 16 digits, so the result can be off by 1. If you use a formula, correct it with integer checks, as `brute.py` does.

### Optimal

Binary search the first `t` with `f(t) ≥ T`, with the chapter's one template in its first-true form: when `mid` is good, remember it and look left for an earlier one; when it is short, look right.

```
lo = 0, hi = min(T, 10^9)        // the answer is in [lo, hi]
ans = hi                          // hi surely reaches T, so it is a safe start
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if reaches(mid):              // mid is good
        ans = mid                 // remember it
        hi = mid - 1              // an earlier good second can only be left of mid
    else:
        lo = mid + 1              // mid is short, and so is everything left of it
print ans
```

The range `[lo, hi]` is **closed**, and the **invariant** is: every `t` left of `lo` is short of `T`, every `t` right of `hi` reaches `T`, and `ans` is the first of those right ones. It holds at the start: nothing is left of 0, and `ans = hi` is good, as shown above. Each round keeps it and drops `mid` itself, so the range shrinks by at least 1 and the loop ends when `lo = hi + 1`. Then every second is known to be short or good, and `ans` is the first good one.

> **Note:** Elsewhere you may meet a half-open form of the same search: `while (lo < hi)` with `hi = mid`, and the answer is `lo`. It finds the same second. This course keeps 1 template, the closed one with a remembered `ans`, so that `lo <= hi`, `mid - 1` and `mid + 1` stay the same in every problem.

Now the heart of the problem: `reaches(t)`, that is, `a · t · t + b · t ≥ T`, **without overflow**. We break it into 2 steps.

1. Compute `bt = b · t`. It is at most `10^9 · 10^9 = 10^18`, so it fits. If `bt ≥ T`, the train has already reached the post on the `b · t` part alone (and `a · t · t ≥ 0` only adds), so return true.
2. Otherwise `need = T - bt` is between 1 and `10^18`. We must decide whether `a · (t · t) ≥ need`. Do not multiply by `a`. Divide instead: for whole numbers, `a · X ≥ need` is true exactly when `X ≥ ⌈need / a⌉`. And `⌈need / a⌉` is `(need + a - 1) / a` in integer division. `t · t ≤ 10^18` fits, `need + a - 1 ≤ 10^18 + 10^9` fits. So return `t · t ≥ (need + a - 1) / a`.

Every number in this check stays below about `1.000000001 · 10^18`. Nothing overflows.

Why is `a · X ≥ need` the same as `X ≥ ⌈need / a⌉`? If `X ≥ ⌈need / a⌉`, then `a · X ≥ a · ⌈need / a⌉ ≥ need`. If `X < ⌈need / a⌉`, then `X ≤ ⌈need / a⌉ - 1 < need / a`, so `a · X < need`. Both directions hold, so the 2 tests always agree.

> **Note:** In C++ you can also write `(__int128)a * t * t + (__int128)b * t >= T`. A 128-bit integer holds up to about `1.7 · 10^38`, so `10^27` fits easily. It is shorter, but Java has no `__int128`; there you would need `Math.multiplyHigh` or `BigInteger`. The division trick works in every language with 64-bit integers.

Let's walk Example 1 with `f(t) = 2t^2 + 3t`.

Post at `T = 0`: `hi = min(0, 10^9) = 0`, so the range is `[0, 0]`. `mid = 0`, `f(0) = 0 ≥ 0`, reached: `ans = 0`, `hi = -1`. Print 0.

Post at `T = 5`, range `[0, 5]`:

- `mid = 2`. `f(2) = 14 ≥ 5`, reached: `ans = 2`, `hi = 1`.
- `mid = 0`. `f(0) = 0 < 5`, short: `lo = 1`.
- `mid = 1`. `f(1) = 5 ≥ 5`, reached exactly: `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`, the range is empty. Print `ans = 1`.

Post at `T = 20`, range `[0, 20]`:

- `mid = 10`. `f(10) = 230 ≥ 20`: `ans = 10`, `hi = 9`.
- `mid = 4`. `f(4) = 44 ≥ 20`: `ans = 4`, `hi = 3`.
- `mid = 1`. `f(1) = 5 < 20`: `lo = 2`.
- `mid = 2`. `f(2) = 14 < 20`: `lo = 3`.
- `mid = 3`. `f(3) = 27 ≥ 20`: `ans = 3`, `hi = 2`.
- The range is empty. Print `ans = 3`.

Now the check by hand for 1 step of Example 2, to see the overflow-safe path. `a = b = 10^9`, `T = 10^18`, and say `mid = 31622`. `bt = 10^9 · 31622 = 31622 · 10^9`, less than `T`. `need = 10^18 - 31622 · 10^9 = 999968378 · 10^9`. `⌈need / a⌉ = 999968378`. `t · t = 31622^2 = 999950884`, which is less, so not reached: `lo = 31623`. At `mid = 31623`, `t · t = 1000014129 ≥ 999968377`, so reached. The answer is 31623, and every number we touched fits easily in 64 bits.

**Why is it correct?** `f` is strictly increasing on whole seconds, so `f(t) ≥ T` is false for `t` below the answer and true from it on. The template keeps the invariant and ends with `ans` at the first true. The check is exactly `f(t) ≥ T`, by the 2-step argument above. So the printed `t` is the smallest whole second with `f(t) ≥ T`.

Now the tempting wrong turns.

The first is to compute `f(mid)` directly in a `long`. On Example 1 everything is small, and it passes. **But this gives the wrong answer!** On Example 2, the first `mid` is `5 · 10^8`, and `10^9 · (5 · 10^8)^2 = 2.5 · 10^26`. Java's `long` wraps around without any error, the "distance" comes out as some unrelated, maybe negative, number, and the search walks in the wrong direction. In C++ it is undefined behaviour. The lesson: **a binary search only works if its check is right for every `mid` it might try, not just for the answer.** The bad `mid` values are tried first, while the range is still wide.

The second is `>` instead of `≥`. "The first second when the train is past the post" sounds natural, so a learner writes `f(t) > T`. On the post at 5 in Example 1 it answers 2, but the train is exactly at 5 after 1 second. The statement says reaching counts. Read the comparison word in the statement twice.

The third is starting the clock at 1. It feels natural that "the first second" is second 1. But `t = 0` is allowed, and a post at `T = 0` is reached at `t = 0`. A search with `lo = 1` prints 1 there.

**C++: the search, and an overflow-safe check.**

```cpp
bool reaches(long long a, long long b, long long t, long long T) {
    long long bt = b * t;
    if (bt >= T) return true;
    long long need = T - bt;
    return t * t >= (need + a - 1) / a;
}

long long lo = 0, hi = std::min(T, LIMIT), ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java: the same.**

```java
static boolean reaches(long a, long b, long t, long T) {
    long bt = b * t;
    if (bt >= T) return true;
    long need = T - bt;
    return t * t >= (need + a - 1) / a;
}

long lo = 0, hi = Math.min(T, LIMIT), ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`LIMIT` is `10^9` in both. Every variable is 64-bit, including `a` and `b`, so `b * t` is computed in 64 bits even though `b` itself would fit in an `int`.

## Writing The Solution

If the search and the check are clear, this part is short. Sanity checks first:

- Are `a`, `b`, `T` and `t` all 64-bit, so that `b * t` and `t * t` are 64-bit products?
- Does `hi` start at `min(T, 10^9)`, `ans` at `hi`, and `lo` at 0?
- Is the loop `while (lo <= hi)`, with `ans = mid; hi = mid - 1` on a good `mid` and `lo = mid + 1` otherwise?
- Does `reaches` return true as soon as `b * t ≥ T`?
- Is the ceiling written as `(need + a - 1) / a`, and is `t * t` compared with `≥`?
- Is the comparison in the search `≥ T` (reached), not `> T`?
- Does `T = 0` print 0?
- Is `a · t · t` never computed in 64 bits?

[[code-tabs]]

All 5 programs run the same search for every post. C++, Java and C use the 2-step check, so no value passes about `10^18`. Python's integers are exact at any size, so Python computes `f(mid)` directly. JavaScript uses `BigInt` for the same reason. Java reads with the `In` reader and prints through a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 searches.

[[visual:metro-post-dry-run]]

The post at 0 needs 1 step, at `t = 0`. The post at 5 tries 2, 0 and 1 and settles on 1, where the train is exactly at the post. The post at 20 tries 10, 4, 1, 2 and 3 and settles on 3.

**Time complexity:** O(q · log M) with `M = min(T, 10^9)`, so about 30 steps per post. For `4 · 10^4` posts that is about `1.2 · 10^6` steps, against up to `4 · 10^13` for walking second by second.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A monotone formula is as good as a sorted array.** Binary search needs only "false, then true". Here the "array" is `f(0), f(1), f(2), ...`, and we never build it.
- **The check must be safe for every `mid`, not only near the answer.** The first `mid` values are the most extreme ones.
- **Divide instead of multiply.** `a · X ≥ need` becomes `X ≥ ⌈need / a⌉`, and the overflow is gone. This trick works for any product that might overflow.
- **Early exit is a guard too.** Returning true once `b · t ≥ T` stops the check before the part that could grow.
- **"≥" and "t ≥ 0" are 2 separate off-by-one traps.** One moves the answer for exact hits, the other for `T = 0`.

How we tested it:

- The quadratic-formula-plus-integer-correction brute force checked every small test.
- Posts exactly at `f(t)` for whole `t`, and their neighbours `f(t) ± 1`, catch `>` instead of `≥`.
- Tests with `a = b = 10^9` and big `T` make a plain `long` check overflow on the first `mid` values.
- Posts at `T = 0` catch a search that starts at `t = 1`.
- `a = b = 1` with `T = 10^18` gives the largest answer, `10^9`, and checks the top of the range.
- Tests with a big `a` and a small `b`, and the other way round, check both parts of the formula.

Common mistakes:

- Computing `a * t * t + b * t` in 64 bits.
- Using `f(t) > T`.
- Starting at `t = 1`.
- Using `hi = T` without the `10^9` cap; then `t * t` itself can overflow for big `T`.
- Writing the ceiling as `need / a` (floor), which accepts some `t` that fall just short.
- Trusting the quadratic formula in `double` without an integer correction.

Related problems in this chapter: `floor-square-root` (the same search with `f(t) = t · t`, where the tight range alone keeps the check safe), `exact-cube-check` (the same with cubes), and `first-faulty-bulb-batch` (the same "first true" search, but over a string of G and B instead of a formula).

Interview follow-ups:

- **What if `a` can be 0?** Then `f(t) = b · t`, still increasing, and the answer is `⌈T / b⌉`. The search still works, but watch the division by `a` in the check; skip it when `a = 0`.
- **What if `b` can be negative?** Then the train first goes back, and `f` is not monotone at the start. You would find the turning point first (where `f` is smallest), then search only the increasing part after it.
- **What if each post has its own `a` and `b`?** Nothing changes: the search runs per post anyway.
- **What if the times need not be whole seconds?** Then search on real numbers for a fixed number of steps (say 100), or use the quadratic formula with care. This chapter keeps to whole numbers.
- **How would you do the check with `__int128` or `BigInteger`?** Compute the full `f(t)` in the wider type and compare. It is simpler to read, but slower, and not available everywhere.

**Revision card:** first `t` in `[0, min(T, 10^9)]` with `f(t) ≥ T` (good: `ans = mid`, `hi = mid - 1`; else `lo = mid + 1`); check `bt = b · t`, true if `bt ≥ T`, else `t · t ≥ (T - bt + a - 1) / a`; `≥`, start at 0; about 30 steps per post.

**A binary search is only as correct as its check: make the question monotone, choose a range that surely holds the answer, and make sure the check cannot overflow on any `mid` the search will ever try.**
