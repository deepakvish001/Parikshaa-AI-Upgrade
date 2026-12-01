## Problem

**Given the needs `a[1..n]` of `n` shops and `t` bags, find the smallest whole bag size `p` such that `ceil(a[1] / p) + ... + ceil(a[n] / p) ≤ t`, and print it with that bag count. If no size works, print `-1`.**

```
Input:
4 9
13 5 20 8

Output:
7 8
```

With 7-kilo bags the shops get `ceil(13/7) = 2`, `ceil(5/7) = 1`, `ceil(20/7) = 3` and `ceil(8/7) = 2` bags: 8 in all, and 9 are in stock. With 6-kilo bags they get 3, 1, 4 and 2, which is 10: too many. So the answer is size 7, using 8 bags.

## Understand The Problem

Let's not jump to code. First, let's see **what 1 bag size costs**.

For a fixed size `p`, a shop that needs `x` kilos fills `x / p` whole bags, and if anything is left over, 1 more bag that is only partly full. So it gets `ceil(x / p)` bags. Bags are never shared, so the shops simply add up:

```
bags(p) = ceil(a[1] / p) + ceil(a[2] / p) + ... + ceil(a[n] / p)
```

Size `p` is **enough** when `bags(p) ≤ t`. In integer code, `ceil(x / p)` is `(x + p - 1) / p`. For 13 kilos and `p = 7`: `(13 + 6) / 7 = 19 / 7 = 2`. Correct.

Now the question that makes this problem different from a plain search: **can it happen that no size is enough?** Think about the biggest bag possible. However big `p` is, every shop still needs at least 1 bag, because every shop needs at least 1 kilo. So `bags(p) ≥ n` for every `p`. If `t < n`, nothing works, and the answer is `-1`. If `t ≥ n`, the size `p = max(a)` gives every shop exactly 1 bag, so `bags = n ≤ t`: an answer exists.

So the problem splits into 2 parts:

- **`t < n`:** print `-1`, no search at all.
- **`t ≥ n`:** search the smallest enough size between 1 and `max(a)`, and print it with its bag count.

The shape of the solution, before we know it:

```
if t < n: print -1
else: for a size p: bags(p) = sum of ceil(a[i] / p) -> compare with t -> find the smallest p that passes -> print p and bags(p)
```

### Questions about the input

- How many shops? **From 1 to 5 · 10^4.**
- How much does a shop need? **From 1 to 10^12 kilos.** That is beyond a 32-bit `int` (about 2.1 · 10^9). Read the needs into `long long` in C++ and `long` in Java.
- How many bags? **From 1 to 10^18.** Also 64-bit.
- How big can `bags(p)` get? **At `p = 1` it is the total of all needs, up to 5 · 10^4 · 10^12 = 5 · 10^16.** That fits easily in 64 bits (the limit is about 9.2 · 10^18), but in nothing smaller.

### Questions about the output

- When is it `-1`? **Exactly when `t < n`.**
- What do we print otherwise? **2 numbers: `p`, then `bags(p)`.** The count is for the size we print, not for some other size we tried.
- Can several outputs be right? **No.** The smallest size is unique, and its count is fixed.

In JavaScript, a normal number is exact only up to 2^53, about 9 · 10^15. Our values reach 10^18, so the JavaScript solution uses `BigInt`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 4, t = 9`, needs `13 5 20 8` → `7 8`.

**Why this example?** The answer is in the middle of the range 1 to 20, and the count at the answer, 8, is below `t`. That shows we print the real count for the size, not `t`. It also has a shop, the one with 5 kilos, whose need is smaller than the bag.

**Example 2:** `n = 3, t = 2`, needs `4 4 4` → `-1`.

**Why this example?** 3 shops and 2 bags: even 1 huge bag per shop needs 3. This is the case where binary search must not even start, because there is no "yes" anywhere in the range.

**Example 3:** `n = 2, t = 10^12`, needs `999999999999` and `10^12` → `2 1000000000000`.

**Why this example?** The needs and `t` are 64-bit numbers, and the count at size 1, 1999999999999, is far beyond an `int`. A program that reads them into `int` crashes or reads garbage.

Let's start from size 1 on Example 1 and count the bags by hand:

| size `p` | bags per shop | `bags(p)` | at most 9? |
|---|---|---|---|
| 1 | 13, 5, 20, 8 | 46 | no |
| 3 | 5, 2, 7, 3 | 17 | no |
| 5 | 3, 1, 4, 2 | 10 | no |
| 6 | 3, 1, 4, 2 | 10 | no |
| 7 | 2, 1, 3, 2 | 8 | **yes** |
| 10 | 2, 1, 2, 1 | 6 | yes |
| 20 | 1, 1, 1, 1 | 4 | yes |

The last column reads **no, ..., no, yes, ..., yes**. Notice also that sizes 5 and 6 give the same count, 10. The count does not drop at every step; it only never rises.

Observations:

- **`bags(p)` never goes up when `p` goes up.** Each shop's `ceil(x / p)` can only stay or shrink.
- **`bags(p)` is never below `n`.** That is where the `-1` case comes from.
- **The range is 1 to `max(a)`.** Above `max(a)` every shop already has 1 bag, so a bigger size changes nothing.
- **Checking 1 size costs `n` steps.**

### Brute force

The plain way, after the `-1` test, tries sizes in order:

```
if t < n: print -1
p = 1
while bags(p) > t:
    p = p + 1
print p, bags(p)
```

It is clearly correct, and it stops at `max(a)` at the latest. But `max(a)` can be 10^12. With `n = 5 · 10^4` shops per size, the worst case is `10^12 · 5 · 10^4 = 5 · 10^16` steps, years of computing. Our `brute.py` runs only on small tests.

### Optimal

Turn the question into a **decision question**: **"Are `t` bags enough if every bag holds `p` kilos?"** It is 1 pass: add up `(a[i] + p - 1) / p` and compare with `t`.

**Why is it monotone?** Say size `p` is enough. With size `p + 1`, every shop's last bag holds a little more, and no shop can need more bags than before: `ceil(x / (p + 1)) ≤ ceil(x / p)`. Adding over all shops, `bags(p + 1) ≤ bags(p) ≤ t`. So `p + 1` is enough too. In plain words: **if small bags are enough, bigger bags are enough too.** So, for `p` from 1 to `max(a)`, the answers are `false, ..., false, true, ..., true`, and we want the **first true**.

**Choosing `lo` and `hi`.** After the `-1` test we know `t ≥ n`. `lo = 1`, the smallest possible bag; it may be the answer when `t` is large. `hi = max(a)`, because with that size each shop gets exactly 1 bag, `bags = n ≤ t`, so `hi` is enough; it may be the answer when `t = n`. We start `ans = hi`.

Why must the `-1` test come **before** the search? Because the search assumes that `hi` works. If `t < n`, nothing in the range works, the loop never stores a new `ans`, and it would end with `ans = max(a)`, a size that is not enough. A search can only find the first "yes" if there is a "yes".

With the chapter's template:

```
if t < n: print -1, stop
lo = 1, hi = max(a), ans = max(a)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if bags(mid) <= t:      // mid is enough: remember it, try smaller bags
        ans = mid
        hi = mid - 1
    else:                   // mid is too small: the answer is bigger
        lo = mid + 1
print ans, bags(ans)
```

Let's walk Example 1 from the start. `t = 9 ≥ n = 4`, so we search with `lo = 1, hi = 20`:

- `mid = 1 + (20 - 1) / 2 = 10`. Bags 2 + 1 + 2 + 1 = 6 ≤ 9. Enough: `ans = 10`, `hi = 9`.
- `mid = 1 + (9 - 1) / 2 = 5`. Bags 3 + 1 + 4 + 2 = 10 > 9. Too small: `lo = 6`.
- `mid = 6 + (9 - 6) / 2 = 7`. Bags 2 + 1 + 3 + 2 = 8 ≤ 9. Enough: `ans = 7`, `hi = 6`.
- `mid = 6`. Bags 3 + 1 + 4 + 2 = 10 > 9. Too small: `lo = 7`.
- `lo = 7 > hi = 6`: stop. `bags(7) = 8`, so we print `7 8`.

For a range of 10^12 sizes the loop runs about 40 times, since 2^40 is about 10^12.

**Why is it correct?** Sizes below `lo` are known to be too small, sizes above `hi` are known to be enough, and `ans` is the smallest enough size seen. At the end `lo = hi + 1`, so the first enough size is `lo`, which is the last `ans` we stored. Then 1 more pass gives its count.

Let's also follow Example 3, because its numbers are big. Here `t = 10^12 ≥ n = 2`, so we search `lo = 1`, `hi = 10^12`. The first `mid` is about 5 · 10^11, and the bags are 2 + 1 = 3, far below `t`. So `hi` drops to just below `mid`, and the same happens again and again: each check needs only a handful of bags, and the range halves towards the small sizes. After about 40 halvings the range reaches the bottom. At `mid = 2` the bags are 500000000000 + 500000000000 = 10^12, exactly `t`: enough. At `mid = 1` they are 1999999999999: too many. So the answer is 2, with 10^12 bags. Notice that the count we print is a 13-digit number. If the count were kept in an `int`, it would be wrong even when the size is right.

This also shows why the count is computed again at the end. During the search we only kept `ans`, the size. The count at `ans` is 1 more pass, which costs `n` steps, nothing next to the 40 checks of the search.

Now the tempting wrong turns.

The first one is forgetting the `-1`. The statement mentions it at the very end, and the search "always finds something". On Example 2 the search tries sizes 1 to 4, none is enough, and the program prints `4 3`, as if 4-kilo bags worked with 3 bags. **But this gives the wrong answer!** Only 2 bags are in stock. The lesson: **before you binary search for the first "yes", prove there is a "yes"**, and handle the case where there is none.

The second wrong turn is rounding down. `x / p` gives 13 kilos in 7-kilo bags as 1 bag, and the missing 6 kilos vanish. Counts come out too small, and too small a size looks enough. The leftover always costs a whole bag.

The third wrong turn is the type of the count. In Java it is easy to read the needs with `nextLong()`, feel safe, and then write `int bags = 0`. At small sizes the count can be 10^13 or more. An `int` wraps around to some value below 2^31, and if `t` is bigger than that, the size "is enough". Use `long`, and stop adding as soon as the count passes `t`: then the count never grows far beyond `t + 10^12`, and a hopeless size is rejected early.

> **Note:** Binary search for the first "yes" silently assumes that the last value in the range is a "yes". Here that is only true when `t ≥ n`. Every time you set `ans = hi` before the loop, ask yourself: **do I know `hi` works?** If the answer is "not always", that is your `-1` case.

**C++: the `-1` test, the capped count, and the search.**

```cpp
long long bagsAt(const vector<long long>& a, long long p, long long t) {
    long long total = 0;
    for (long long x : a) {
        total += (x + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

if (t < n) {
    cout << -1 << "\n";
    return 0;
}
long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (bagsAt(a, mid, t) <= t) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << " " << bagsAt(a, ans, t) << "\n";
```

**Java: the same with `long`.**

```java
static long bagsAt(long[] a, long p, long t) {
    long total = 0;
    for (long x : a) {
        total += (x + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

if (t < n) {
    System.out.println(-1);
    return;
}
long lo = 1, hi = top;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (bagsAt(a, mid, t) <= t) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans + " " + bagsAt(a, ans, t));
```

At the answer the count is at most `t`, so the early stop never cuts the final count short: `bagsAt(a, ans, t)` is the exact number of bags. `x + p - 1` is below 2 · 10^12, and `total` stops at most 10^12 above `t ≤ 10^18`, so it stays far below the 64-bit limit of about 9.2 · 10^18.

## Writing The Solution

Sanity checks first:

- Are `t` and every `a[i]` read as 64-bit numbers?
- Is the `-1` test `t < n`, done before the search?
- Is the count `(x + p - 1) / p`, in 64 bits, stopping once it passes `t`?
- Is the range `lo = 1`, `hi = max(a)`, with `ans = hi`?
- Do you print `ans` and `bags(ans)`, the count for the printed size?

[[code-tabs]]

All 5 programs handle `t < n` first, then binary search the first enough size in `1..max(a)` with a 64-bit, early-stopping count, and print the size with its exact count. JavaScript uses `BigInt` for every value, because 10^18 is beyond 2^53. Java reads with the `In` reader and `nextLong()`.

## Testing / Reflection

Let's run the code on Example 1 and watch the sizes narrow down.

[[visual:rice-bag-dry-run]]

Size 10 is enough, 5 is not, 7 is enough, 6 is not. The range closes on 7, and 1 more count gives 8 bags.

**Time complexity:** O(n · log(max(a))): **log(range) × the cost of 1 check**. The range is up to 10^12, so about 40 checks, each 1 pass of `n ≤ 5 · 10^4` shops: about 2 · 10^6 steps. The `-1` test is O(1).

**Space complexity:** O(n) for the needs.

Interesting observations:

- **A lower bound on the count gives the `-1` case.** Whatever the size, the count is at least `n`.
- **`hi` must be a "yes".** The first-true template needs a known "yes" at the top. The `-1` test is what guarantees it.
- **Flat stretches are fine.** Sizes 5 and 6 give the same count; the search only needs "never rises", not "always drops".
- **Print what the question asks.** The count at the answer, not `t`, not the count at the last `mid`.
- **64 bits from the first read.** `t`, the needs and the count all pass 2^31.

How we tested it:

- The brute force checked every small test, including the `-1` cases.
- Tests with `t < n`, from `t = 1` to `t = n - 1`, catch a missing `-1`.
- Tests where rounding down accepts a smaller size catch `x / p`.
- Tests with `t` above 2^31 and counts far above it catch an `int` count.
- Generated tests set `t` exactly to the count of some size, and 1 below it, so the answer sits on a boundary.
- Tests with `t = n` make the answer `max(a)`; tests with huge `t` make it 1, with a count up to 5 · 10^16.

Common mistakes:

- Forgetting the `-1` case, or testing `t <= n` instead of `t < n` (with `t = n` the answer exists: `max(a)`).
- Reading `a[i]` or `t` into an `int`.
- Rounding down.
- Printing `t`, or the count of the last `mid`, instead of the count at the answer.
- Using `double` for `ceil`: at 10^12 the rounding can go the wrong way.

Related problems in this chapter: `mango-eating-speed-for-guests` (the same rounded-up count, where `h ≥ n` is promised so there is always an answer), `tempo-capacity-in-d-days` (a greedy count where the lower bound is `max(w)`) and `chapter-split-for-k-readers` (minimise the largest block and print the split).

Interview follow-ups:

- **What if each shop could choose its own bag size?** Then the shops are independent, and the question changes completely; there is no single `p` to search.
- **What if we wanted the largest `p` such that at least `t` bags are used?** Then "yes" becomes "no" as `p` grows: it is a "last true" search, with `ans = mid; lo = mid + 1`.
- **What if there were `q` different values of `t`?** Each query is its own search, O(n · log(max a)) each. With many queries, sort the needs and use prefix counts to make each check faster.
- **What if bags could be shared between shops?** Then the count is just `ceil(sum / p)`, and the answer is `ceil(sum / t)`, no search needed.
- **How would you avoid 64-bit overflow in a language with only 32-bit integers?** Stop the count once it passes `t`, and compare with care; but the real fix is a wider type.

**Revision card:** `-1` exactly when `t < n`; decision question "are `t` bags of size `p` enough?"; `bags(p) = Σ (a[i] + p - 1) / p`; monotone because a bigger bag never needs more bags; `lo = 1`, `hi = max(a)` (a "yes" only because `t ≥ n`); first true; print `ans` and `bags(ans)`; 64-bit everywhere.

**A binary search for the first "yes" is only as good as the promise that a "yes" exists: find that promise, and when it fails, answer -1 before you search.**
