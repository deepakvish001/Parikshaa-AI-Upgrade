## Problem

**Given `n` crates with `a[1..n]` mangoes and `h` hours (`h ≥ n`), find the smallest whole speed `s` such that Golu peels every crate within `h` hours. In 1 hour he works on 1 crate only and peels at most `s` mangoes from it, so a crate of `x` mangoes takes `ceil(x / s)` hours.**

```
Input:
4 7
9 4 12 7

Output:
6
```

At speed 6 the crates take `ceil(9/6) = 2`, `ceil(4/6) = 1`, `ceil(12/6) = 2` and `ceil(7/6) = 2` hours. That is 7 hours, exactly the time we have. At speed 5 they take 2, 1, 3 and 2 hours, which is 8. So 5 is too slow and 6 is the answer.

## Understand The Problem

Let's not jump to code. Let's first make sure we can answer a smaller question by hand: **for 1 given speed, how many hours does Golu need?**

Take 1 crate of `x` mangoes and speed `s`. Every full hour removes `s` mangoes. The last hour may remove fewer, but it still costs a whole hour, because Golu never starts a second crate in the same hour. So the hours for this crate are `x / s` rounded **up**: `ceil(x / s)`. For 9 mangoes at speed 4 that is 3 hours: 4, 4, then 1. For 8 mangoes at speed 4 it is exactly 2 hours, no leftover.

The crates do not share hours, so the total time at speed `s` is simply

```
hours(s) = ceil(a[1] / s) + ceil(a[2] / s) + ... + ceil(a[n] / s)
```

and speed `s` is good when `hours(s) ≤ h`.

In integer code, `ceil(x / s)` is written `(x + s - 1) / s`. Check it on our numbers: `(9 + 4 - 1) / 4 = 12 / 4 = 3`, and `(8 + 4 - 1) / 4 = 11 / 4 = 2`. Both are right. Never use floating point here: `ceil(9.0 / 4)` works, but with numbers near 10^9 a `double` can round the wrong way, and it is slower.

Now the details that decide the output:

- **We want the smallest speed that works.** Larger speeds also work; they are not the answer.
- **The speed is a whole number,** at least 1.
- **`h ≥ n` is promised.** That is what makes an answer always exist: at speed `max(a)`, every crate takes exactly 1 hour, so the total is `n ≤ h`.

The shape of the solution, before we know it:

```
for a speed s: hours(s) = sum of ceil(a[i] / s) -> compare with h -> find the smallest s that passes
```

### Questions about the input

- How many crates? **From 1 to 5 · 10^4.**
- How big is a crate? **From 1 to 10^9 mangoes.**
- How many hours? **From `n` to 10^9.**
- How big can `hours(s)` get? **At speed 1 it is the total number of mangoes, up to 5 · 10^4 · 10^9 = 5 · 10^13.** That does not fit in a 32-bit `int`. Use `long long` in C++ and `long` in Java, or stop adding as soon as the total passes `h`.

### Questions about the output

- Is there always an answer? **Yes,** `max(a)` always works because `h ≥ n`.
- Can the answer be 1? **Yes,** when `h` is at least the total number of mangoes.
- Can several outputs be right? **No.** We print the smallest working speed, and there is only 1 smallest.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 4, h = 7`, crates `9 4 12 7` → `6`.

**Why this example?** The answer is in the middle of the range 1 to 12, and the speed just below it, 5, fails by only 1 hour. It shows that the rounding up really matters: at speed 6, the crate of 7 still costs 2 hours.

**Example 2:** `n = 3, h = 3`, crates `5 3 8` → `8`.

**Why this example?** Here `h = n`, so every crate must be done in 1 hour. The answer is the biggest crate itself. A search that never tries `max(a)` gets this wrong.

**Example 3:** `n = 2, h = 10^9`, crates `10^9` and `10^9 - 1` → `2`.

**Why this example?** The numbers are huge. At speed 1 Golu needs 1999999999 hours, almost 2 · 10^9. With more crates of this size the count would pass the `int` limit. It also shows that the answer can be tiny even when the crates are big.

Let's start from speed 1 on Example 1 and count the hours of each speed by hand:

| speed `s` | hours per crate | `hours(s)` | fits in 7? |
|---|---|---|---|
| 1 | 9, 4, 12, 7 | 32 | no |
| 2 | 5, 2, 6, 4 | 17 | no |
| 3 | 3, 2, 4, 3 | 12 | no |
| 4 | 3, 1, 3, 2 | 9 | no |
| 5 | 2, 1, 3, 2 | 8 | no |
| 6 | 2, 1, 2, 2 | 7 | **yes** |
| 7 | 2, 1, 2, 1 | 6 | yes |
| 12 | 1, 1, 1, 1 | 4 | yes |

Look at the last column: **no, no, no, no, no, yes, yes, ..., yes**. Once a speed works, every faster speed works too. That pattern is the whole key to this problem.

Observations:

- **`hours(s)` never goes up when `s` goes up.** Each term `ceil(a[i] / s)` can only stay the same or get smaller.
- **So the "yes" answers form 1 block at the end.** The smallest working speed is the first "yes".
- **The search range is small to describe:** from 1 to `max(a)`. Speeds above `max(a)` give the same hours as `max(a)`: every crate still takes 1 hour.
- **Checking 1 speed costs `n` steps.** We cannot avoid looking at every crate for a speed.

### Brute force

The plain way tries the speeds in order:

```
s = 1
while hours(s) > h:
    s = s + 1
print s
```

It is clearly correct: it stops at the first speed that works, and that is the smallest. It always stops, at `max(a)` at the latest.

How slow is it? The answer can be as large as `max(a) = 10^9` (Example 2 with bigger crates). Every speed costs `n` additions, so the worst case is `10^9 · 5 · 10^4 = 5 · 10^13` additions. Even at 10^9 simple steps per second that is about 14 hours. Our `brute.py` is this program, and we only run it on small tests.

### Optimal

We are asking "what is the smallest speed?". Let's ask an easier question instead: **"Can Golu finish in `h` hours at speed `s`?"** This is the **decision question**. For 1 speed we answer it with 1 pass over the crates: add up `ceil(a[i] / s)` and compare with `h`.

Now the important part. **Why is the answer monotone?** Suppose speed `s` works. Take speed `s + 1`. For every crate, peeling more per hour cannot need more hours: `ceil(x / (s + 1)) ≤ ceil(x / s)`. Add this up over all crates and `hours(s + 1) ≤ hours(s) ≤ h`. So `s + 1` works too. In plain words: **if a slow Golu is on time, a faster Golu is also on time.** And the other way round: if `s` fails, every slower speed fails too.

So as `s` goes from 1 to `max(a)`, the answers look like `false, false, ..., false, true, true, ..., true`. We want the **first true**. That is exactly what binary search finds, without trying every speed.

**Choosing `lo` and `hi`.** `lo = 1`, because a speed below 1 makes no sense, and 1 may well be the answer. `hi = max(a)`, because at that speed every crate takes 1 hour, so the hours are `n ≤ h`: we know `hi` works. We start `ans = hi` for the same reason. We do not need a bigger `hi`: every speed above `max(a)` gives the same `n` hours, so it is never the smallest.

Let's use the chapter's template, the closed range `lo..hi`:

```
lo = 1, hi = max(a), ans = max(a)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if hours(mid) <= h:      // mid works: remember it, look for a smaller one
        ans = mid
        hi = mid - 1
    else:                    // mid is too slow: the answer is bigger
        lo = mid + 1
print ans
```

Let's walk Example 1 from the start, `lo = 1, hi = 12`:

- `mid = 1 + (12 - 1) / 2 = 6`. Hours 2 + 1 + 2 + 2 = 7, and 7 ≤ 7. Works: `ans = 6`, `hi = 5`.
- `mid = 1 + (5 - 1) / 2 = 3`. Hours 3 + 2 + 4 + 3 = 12 > 7. Too slow: `lo = 4`.
- `mid = 4 + (5 - 4) / 2 = 4`. Hours 3 + 1 + 3 + 2 = 9 > 7. Too slow: `lo = 5`.
- `mid = 5`. Hours 2 + 1 + 3 + 2 = 8 > 7. Too slow: `lo = 6`.
- Now `lo = 6 > hi = 5`, so the loop ends. We print `ans = 6`.

4 checks instead of 6. For a range of 10^9 speeds, binary search needs only about 30 checks, because each check halves the range.

**Why is it correct?** At every moment, every speed below `lo` is known to fail, every speed above `hi` is known to work, and `ans` is the smallest speed we have seen work. When the loop ends, `lo = hi + 1`, so there is no unknown speed left. The first working speed is `hi + 1 = lo`, and that is exactly the last speed we stored in `ans`. If no speed in the range had worked, `ans` would still be `max(a)`, which we know works.

Now the tempting wrong turns.

The first one is the rounding. It is natural to write the hours as `x / s`, plain integer division. On Example 1 at speed 5 that gives 1 + 0 + 2 + 1 = 4 hours, which looks fine. **But this gives the wrong answer!** The crate of 4 mangoes at speed 5 still needs a whole hour; it is not free. Rounding down makes slow speeds look fast, and the program prints a speed that is too small. The lesson: when a leftover still costs a full unit (an hour, a trip, a packet), round **up** with `(x + s - 1) / s`.

The second wrong turn is the type. In Java it feels fine to write `int hours = 0` and add. At speed 2 with 5 crates of 10^9, the true total is 2.5 · 10^9. An `int` cannot hold it; it wraps around to a negative number. Then `hours <= h` is true, and the program thinks speed 2 works. The fix is a `long` for the count, and, even better, stopping as soon as the count passes `h`. The early stop also saves time: a hopeless speed is rejected after a few crates.

The third wrong turn is the upper end. Someone thinks "at speed `max(a)` it surely works, so the answer must be smaller" and sets `hi = max(a) - 1`. On Example 2 the only working speed is 8, and the search never sees it. Always ask: **is `hi` a value that is allowed to be the answer?** Here it is.

> **Note:** Before you binary search on an answer, write down 3 things: the decision question, why "yes for `x`" means "yes for `x + 1`", and a `lo` and `hi` you can defend. If you cannot say why `hi` works, your range may be missing the answer.

**C++: the check returns the hours, in `long long`, and stops early.**

```cpp
long long hoursAt(const vector<long long>& a, long long s, long long h) {
    long long total = 0;
    for (long long x : a) {
        total += (x + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (hoursAt(a, mid, h) <= h) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << "\n";
```

**Java: the same with `long`.**

```java
static long hoursAt(long[] a, long s, long h) {
    long total = 0;
    for (long x : a) {
        total += (x + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

long lo = 1, hi = top;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (hoursAt(a, mid, h) <= h) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

Here `top` is `max(a)`, found while reading. `mid = lo + (hi - lo) / 2` never overflows, because `hi - lo` is at most 10^9. With `lo` and `hi` this small, `(lo + hi) / 2` would also be safe, but the template form is a habit that protects you when the range reaches 10^18.

## Writing The Solution

This is a blank-file problem: you write the whole program, including the input reading. Sanity checks first:

- Do you read `n`, `h` and the `n` crates, and find `max(a)`?
- Is the hours count in a 64-bit type, or does it stop as soon as it passes `h`?
- Do you round up with `(x + s - 1) / s`?
- Is the range `lo = 1`, `hi = max(a)`, and does `ans` start at a speed that works?
- On "works", do you store `ans = mid` and move `hi = mid - 1`; on "too slow", `lo = mid + 1`?
- Do you print `ans`, not `lo` or `mid` from some random moment?

[[code-tabs]]

All 5 programs read the crates, take `hi = max(a)`, and binary search the first speed whose hours fit in `h`. The check adds `ceil(a[i] / s)` in 64 bits and returns early once the total passes `h`. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so a total near 5 · 10^13 is safe there too. Java reads with the `In` reader (`BufferedReader` and `StringTokenizer`), which is much faster than `Scanner` for 5 · 10^4 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the range shrink.

[[visual:peeling-speed-dry-run]]

The search starts with speeds 1 to 12. Speed 6 works, so the answer is at most 6. Speeds 3, 4 and 5 fail, so it is at least 6. The range closes on 6.

**Time complexity:** O(n · log(max(a))). This is the general rule for this chapter: **log(range) × the cost of 1 check**. The range is `max(a) ≤ 10^9`, so about 30 halvings; each check is 1 pass over `n ≤ 5 · 10^4` crates. That is about 1.5 · 10^6 steps, against 5 · 10^13 for the brute force.

**Space complexity:** O(n) for the crates.

Interesting observations:

- **An "optimise" question became a "yes or no" question.** "Smallest speed" is hard; "does speed `s` work?" is a simple loop.
- **Monotone means a clean cut.** All the "no" speeds come before all the "yes" speeds, so the first "yes" can be found by halving.
- **The bounds come from the story.** `hi = max(a)` works because of the promise `h ≥ n`. Without that promise, there might be no answer at all.
- **Rounding up is the heart of the check.** A part-hour is a whole hour.
- **Big counts need 64 bits or an early stop.** The early stop is also a speed-up.

How we tested it:

- The brute force, trying every speed, checked every small test.
- Tests with `h = n` make the answer `max(a)` and catch `hi = max(a) - 1`.
- Tests where rounding down accepts a slow speed catch `x / s`.
- Tests with huge crates and small answers push the true hours past 2^31 and catch an `int` count.
- Generated tests set `h` to exactly the hours of some speed, and to 1 less, so the answer sits right on a boundary.
- Tests with `n = 5 · 10^4` and crates up to 10^9 check the speed of the binary search.

Common mistakes:

- Rounding the hours down.
- Counting the hours in a 32-bit `int`.
- Setting `hi` below `max(a)`, or `lo` at 0 (then `mid` can be 0 and you divide by zero).
- Printing `mid` after the loop instead of the stored `ans`.
- Writing `hi = mid` or `lo = mid` with `while (lo <= hi)`: the range stops shrinking and the loop never ends.

Related problems in this chapter: `tempo-capacity-in-d-days` (the check is a greedy that loads parcels day by day), `ration-packet-size` (the same rounded-up count, with a case where no answer exists) and `chapter-split-for-k-readers` (minimise the largest block, with the split printed).

Interview follow-ups:

- **What if `h < n` were allowed?** Then no speed works, because every crate needs at least 1 hour. Check `h < n` first and print -1.
- **What if Golu could move to the next crate in the same hour?** Then the hours are `ceil(total / s)`, a single division, and the answer is `ceil(total / h)`: no search at all.
- **What if there were 2 peelers?** The check changes (how to share the crates between them), but the search does not: a faster speed still never hurts.
- **Can you make the check faster?** Sort the crates and group equal values, or note that `ceil(x / s)` takes few different values. But with 30 checks of O(n), it is already fast enough.
- **What if the speed could be a fraction?** Binary search on real numbers for a fixed number of steps, say 100, and print with the asked precision.

**Revision card:** decision question "can speed `s` finish in `h` hours?"; `hours(s) = Σ (a[i] + s - 1) / s`; monotone because a faster speed never needs more hours; `lo = 1`, `hi = max(a)`; first true with `ans = mid; hi = mid - 1`; O(n · log(max a)); 64-bit count or early stop.

**When the answer is a number and "yes for `x`" means "yes for `x + 1`", stop searching for the number: binary search on it, and let a simple check do the work.**
