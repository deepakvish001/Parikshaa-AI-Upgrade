## Problem

**A train runs `n` sections of lengths `d[1..n]` km at 1 whole speed `s` km per hour. At every middle station it waits until the next whole hour before it leaves; after the last section it does not wait. Print the smallest `s` that brings the train to the last station within `H` hours (`H` has 2 decimals), or `-1` if no speed does.**

```
Input:
3 2.50
3 5 2

Output:
5
```

At speed 5 the train reaches station 2 at 0.6 hours and waits until hour 1. Section 2 takes exactly 1 hour, so it reaches station 3 at hour 2 and leaves at once. Section 3 takes 0.4 hours: it arrives at 2.4, within 2.5. At speed 4 it is 0.75 (wait until 1), then 2.25 (wait until 3), then 3.5: too late. So the answer is 5.

## Understand The Problem

Let's not jump to code. This problem has a clock with a strange rule, a deadline with decimals, and an answer that can be much larger than the input numbers. Each of those hides a trap, so let's take them one at a time.

- **The input:** `n` sections with lengths `d[i]`, and a deadline `H` written like `2.50`.
- **The speed:** 1 whole number `s` for the whole run. Section `i` takes `d[i] / s` hours, which is usually not a whole number.
- **The clock rule:** the train starts at hour 0. At stations 2 to `n` (the middle ones) it may leave only at a whole hour. If it arrives at 1.3 hours, it leaves at 2. If it arrives at exactly 2, it leaves at 2. **After the last section there is no wait.** This is important: the last section is different from all the others.
- **The output:** the smallest `s` whose arrival time is at most `H`. Arriving at exactly `H` counts as on time. If no `s` works, print `-1`.

Let's write the clock rule as a formula. Every section except the last starts on a whole hour and ends by waiting for a whole hour, so it costs a whole number of hours: `ceil(d[i] / s)`. The last section costs `d[n] / s` hours, a fraction. So the arrival time at speed `s` is

```
time(s) = ceil(d[1] / s) + ... + ceil(d[n-1] / s) + d[n] / s
```

Check it on the sample at speed 5: `ceil(3/5) + ceil(5/5) + 2/5 = 1 + 1 + 0.4 = 2.4`. At speed 4: `ceil(3/4) + ceil(5/4) + 2/4 = 1 + 2 + 0.5 = 3.5`. Both match the story.

> **Note:** In an interview, read the waiting rule aloud and ask about its edges: "Does the train wait after the last section? Does a train that arrives exactly on the hour wait 1 more hour?" Here the answers are no and no. Each "yes" would change the formula, and the code would still look fine.

The shape of the solution, before we know it:

```
read n, H and d[1..n] -> find the smallest s with time(s) <= H -> print s or -1
```

### Questions about the input

- How many sections? **From 1 to 10^5.** With `n = 1` there is no middle station and no waiting.
- How long is a section? **From 1 to 10^6 km.** Never 0, so every middle section costs at least 1 hour.
- How is `H` written? **With exactly 2 digits after the point,** from `0.01` to `1000000000.00`.
- Is the speed a whole number? **Yes,** at least 1. There is no upper limit in the statement, so we must find one ourselves.

### Questions about the output

- Is there always an answer? **No.** The first `n - 1` sections take at least 1 hour each, and the last one takes more than 0. So the run always takes more than `n - 1` hours. If `H ≤ n - 1`, print `-1`.
- How big can the answer be? **Up to 10^8.** Sample 3 shows why: when only 0.01 hours are left for a section of `d` km, the speed must be `100 · d`. With `d = 10^6` that is `10^8`, far more than any number in the input.
- How big can the times get? At speed 1 the run takes `d[1] + ... + d[n]` hours, up to `10^11`. In hundredths that is `10^13`. **That needs 64 bits.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples by hand first.

**Example 1:** Sample 1, `d = 3 5 2`, `H = 2.50` → `5`.

**Why this example?** It has all 3 cases of the clock rule: at speed 5 the train waits at station 2 (it arrives at 0.6), it does not wait at station 3 (it arrives at exactly 2), and it ends with a fraction (2.4). It also shows that speed 4, just 1 less, is a whole hour late, because 1 slow section pushes the train into the next hour.

**Example 2:** `d = 1 1 1`, `H = 2.00` → `-1`.

**Why this example?** It is the case with no answer. Even at a huge speed, the train leaves station 2 at hour 1 and station 3 at hour 2, then needs a tiny bit more time. The run takes more than 2 hours at every speed, so `H = 2.00` is impossible. The answer `-1` must come out of the search, not out of a special `if`.

**Example 3:** `d = 7 7`, `H = 1.01` → `700`.

**Why this example?** It shows how large the answer can be. Section 1 ends at hour 1 at any speed from 7 up. Then only 0.01 hours are left for 7 km, so the speed must be at least `7 / 0.01 = 700`. The answer is 100 times the largest number in the input. A search that stops at `max(d)` misses it.

**Example 4:** `d = 3 7`, `H = 1.14` → `50`.

**Why this example?** At speed 50 the run takes `1 + 7/50 = 1.14` hours, exactly `H`. Arriving exactly on time is allowed, so 50 is the answer. This example is a trap for floating point numbers, as we will see in a moment.

Let's start from speed 1 and walk Example 1 by hand, computing `time(s)` each time:

- `s = 1`: `3 + 5 + 2 = 10` hours. More than 2.5.
- `s = 2`: `ceil(1.5) + ceil(2.5) + 1 = 2 + 3 + 1 = 6`. Too late.
- `s = 3`: `1 + ceil(1.67) + 0.67 = 1 + 2 + 0.67 = 3.67`. Too late.
- `s = 4`: `1 + 2 + 0.5 = 3.5`. Too late.
- `s = 5`: `1 + 1 + 0.4 = 2.4`. Within 2.5. **The answer is 5.**

And a few more, to see the pattern: `s = 6` gives `1 + 1 + 0.33 = 2.33`, and `s = 100` gives `1 + 1 + 0.02 = 2.02`. The times are `10, 6, 3.67, 3.5, 2.4, 2.33, ..., 2.02`. They never go up.

Observations:

- **A faster train is never later.** Every column of the walk above shrinks or stays the same as `s` grows.
- **The answer is a threshold.** Speeds below 5 fail and every speed from 5 up works. So the list of "works?" answers looks like `no no no no yes yes yes ...`.
- **The time never drops to `n - 1` or below.** Each middle section is at least 1 whole hour, and the last section is more than 0.
- **The time can be checked fast.** For 1 given speed, `time(s)` is 1 pass over the sections: O(n).

**A wrong turn first.** `H` looks like a decimal, so the hand reaches for `double`: read `H` as a float, add `ceil(d[i] / s)` as floats, add `d[n] / s`, compare with `H`. On Example 4 at speed 50 that is `1.0 + 7.0 / 50.0`. In a computer, `7 / 50 = 0.14` is not stored exactly, and `1 + 0.14` comes out as `1.1400000000000001`. The value `H = 1.14` is also stored inexactly, as `1.1399999999999999`. The comparison `1.1400000000000001 <= 1.1399999999999999` is false, so speed 50 is rejected and the float program prints 51. **But this gives the wrong answer!** **Lesson: when the input has a fixed number of decimals, multiply by 10 to that power and work in whole numbers. Equal must stay equal.**

**A second wrong turn.** Some readers know the "eating speed" problem, where the answer is never more than the largest pile, and copy `hi = max(d)`. Here, on Example 3, `hi = 7` and every speed from 1 to 7 fails, so that program prints `-1`. **But this gives the wrong answer!** The answer is 700. The last section has no whole hour to round up to, so a tight deadline can demand a speed far above `max(d)`. **Lesson: hi is not a habit. Prove that hi works, from this problem's own formula.**

### Brute force

The plain way is the hand walk above: try `s = 1, 2, 3, ...` and stop at the first speed whose time fits.

```
for s = 1, 2, ..., 100 * max(d):
    if time(s) <= H: print s and stop
print -1
```

It is clearly correct: it checks the speeds in order, so the first one that fits is the smallest. (We will see below why stopping at `100 · max(d)` is safe.)

How slow is it? Each check is O(n). The answer can be up to `10^8`, so the loop can run `10^8` times. That is `10^8 · 10^5 = 10^13` steps in the worst case. Even an answer of 10^6 with 10^5 sections is `10^11` steps. The C++ version runs for minutes on our anti tests against a 1 second limit.

Where is the waste? The walk asks "does speed `s` work?" for every `s`, 1 at a time. But we already know the answers form `no no ... no yes yes ... yes`. In a sorted list like that, we do not read every entry: we binary search for the first `yes`.

### Optimal

This is the idea of the chapter: **binary search on the answer.** We do not search an array. We search the range of possible speeds, and at each probe we ask a yes/no question.

**The decision question.** "If Meera drives at speed `s`, does the train reach the last station within `H` hours?" Call it `ok(s)`. The answer to the problem is the smallest `s` with `ok(s)` true.

**Why it is monotone.** We must be sure that if speed `s` works, then speed `s + 1` works too. In plain words: a faster train takes no longer on any section. So it reaches station 2 no later. Then it leaves station 2 at the same whole hour or an earlier one, because "the next whole hour after an earlier moment" is never a later hour. From there it runs section 2 no slower, so it reaches station 3 no later, and so on to the end. In the formula: `d[i] / (s + 1) ≤ d[i] / s`, and `ceil` never turns a smaller number into a larger one, so every term of `time(s + 1)` is at most the same term of `time(s)`. If `time(s) ≤ H`, then `time(s + 1) ≤ H`. So `ok` is false, false, ..., false, true, true, ..., true over the speeds, and we want the first true.

**The check in O(n).** For a fixed `s` we add up the middle sections and the last section. But we promised no floats. `H` has exactly 2 decimals, so let's count time in **hundredths of an hour**. Read `H` as text, split it at the point, and build `Hc = 100 · (whole part) + (2 digits)`. For `2.50` that is `250`.

The middle sections are whole hours, so they are `100 · ceil(d[i] / s)` hundredths, all whole numbers. The last section is `d[n] / s` hours, which is `100 · d[n] / s` hundredths, maybe a fraction. The run fits when `100 · (middle hours) + 100 · d[n] / s ≤ Hc`. Move the whole part to the right: the last section must fit in `R = Hc - 100 · (middle hours)` hundredths, and `R` is a whole number. For a whole number `R`, "a fraction `x ≤ R`" is the same as "`ceil(x) ≤ R`". So we may round the last section up to whole hundredths without changing the answer:

```
time_c(s) = 100 * (ceil(d[1] / s) + ... + ceil(d[n-1] / s)) + ceil(100 * d[n] / s)
ok(s)     = time_c(s) <= Hc
```

Every number here is a whole number, so equal stays equal. On Example 4 at speed 50: `100 · 1 + ceil(700 / 50) = 100 + 14 = 114 ≤ 114`. Accepted, as it should be. A `ceil(a / b)` for positive whole numbers is `(a + b - 1) / b` with integer division, so no float appears anywhere.

**Choosing lo and hi.** The answer must lie in `[lo, hi]`, and `ok(hi)` must be true whenever any answer exists.

- `lo = 1`: the speed is a whole number of at least 1.
- `hi = 100 · max(d)`: at that speed `d[i] ≤ max(d) ≤ s` for every section, so every middle section takes exactly 1 hour, and the last section takes `d[n] / s ≤ 1/100` hour. The run takes at most `n - 1 + 0.01` hours. Since `H` has 2 decimals, any `H` larger than `n - 1` is at least `n - 1 + 0.01`. So if any speed works, `hi` works. If `hi` does not work, then `H ≤ n - 1` and no speed works: the search ends with `ans` still `-1`, with no special case.

Here `max(d) ≤ 10^6`, so `hi ≤ 10^8`, and `lo + hi` stays far below the 64-bit limit. We still write `mid = lo + (hi - lo) / 2`, the chapter's habit.

**The search.** We use the module's template, closed range, "first true":

```
lo = 1, hi = 100 * max(d), ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if time_c(mid) <= Hc: ans = mid, hi = mid - 1
    else:                 lo = mid + 1
print ans
```

When `mid` works, it is a candidate, and maybe a smaller speed works too, so we save it and look left. When `mid` fails, every speed up to `mid` fails (monotone), so we look right. When `lo` passes `hi`, `ans` is the first true.

**About overflow.** The middle hours at speed 1 are up to `10^5 · 10^6 = 10^11`, and in hundredths `10^13`. That does not fit in a 32-bit `int` (about `2.1 · 10^9`), so `hours` and `time_c` are `long long` in C++ and `long` in Java. We also stop the sum early: once `100 · hours > Hc`, the speed has already failed and the exact time does not matter. This cap keeps each check short for slow speeds and keeps the numbers small, a good habit for checks whose sums can grow.

**C++.**

```cpp
long long trip(long long s) {
    long long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
}

long long lo = 1, hi = 100 * mx, ans = -1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (trip(mid) <= h) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long trip(long s) {
    long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
}

long lo = 1, hi = 100 * mx, ans = -1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (trip(mid) <= h) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Here `h` is `Hc`, the deadline in hundredths, and `mx` is `max(d)`. In Java, `d` is a `long[]`, so `d[i] + s - 1` is already a `long` sum.

Let's run the search on Example 1: `Hc = 250`, `hi = 500`.

| lo | hi | mid | time_c(mid) | ok? | next |
|---|---|---|---|---|---|
| 1 | 500 | 250 | 201 | yes | ans = 250, hi = 249 |
| 1 | 249 | 125 | 202 | yes | ans = 125, hi = 124 |
| 1 | 124 | 62 | 204 | yes | ans = 62, hi = 61 |
| 1 | 61 | 31 | 207 | yes | ans = 31, hi = 30 |
| 1 | 30 | 15 | 214 | yes | ans = 15, hi = 14 |
| 1 | 14 | 7 | 229 | yes | ans = 7, hi = 6 |
| 1 | 6 | 3 | 367 | no | lo = 4 |
| 4 | 6 | 5 | 240 | yes | ans = 5, hi = 4 |
| 4 | 4 | 4 | 350 | no | lo = 5 |

Now `lo = 5 > hi = 4`, and `ans = 5`. 9 checks instead of 5 in the walk, but the walk would need 10^8 checks on a bad test, and the search never needs more than 27.

**Complexity boxes.** The brute force is O(answer · n). What could be better? There is nothing to sort: the sections must stay in order. A single O(n) pass would need a formula for the speed, but `ceil` makes `time(s)` a staircase with no clean inverse. O(log) of something is a binary search, and we have exactly what binary search needs: a monotone yes/no question. So the cost is **log(range) × check**: `log2(10^8) ≈ 27` checks, each O(n).

> **Note:** The chapter keeps 1 template: closed `[lo, hi]`, `while (lo <= hi)`, and `ans` saved on every true. Some people write a half-open search, `while (lo < hi)` with `hi = mid` on a true. It works too, but then `hi` must start 1 above the largest candidate, and the "no answer" case needs its own check after the loop. With the closed form, `ans = -1` simply survives when nothing works.

## Writing The Solution

If the formula and the table are clear, the code is short. Sanity checks first:

- Is `H` read as text and turned into whole hundredths, with no `double` anywhere?
- Do the middle sections use `ceil(d[i] / s)` and the last one `ceil(100 · d[n] / s)`, not the other way round?
- Is the loop over the middle sections `i + 1 < n`, so the last section is not rounded up to an hour?
- Is `hi = 100 · max(d)`, not `max(d)`?
- Is `ans` set to `-1` before the loop, so an impossible deadline prints `-1`?
- Are `hours`, the hundredths and `mid` 64-bit?
- Does the check stop early once the time passes `Hc`?

**About `n = 1`.** Then the loop over middle sections runs 0 times, `hours = 0`, and the time is just `ceil(100 · d[1] / s)`. The code handles it with no extra branch. On the test `1 0.01` with `d = 10^6`, the answer is exactly `hi = 10^8`, the top of the range. A search that starts `hi` 1 too low fails exactly there.

**Reading `H`.** In C++ read it into a `string` and split at `'.'`; in Java use `next()` and `indexOf('.')`; in Python decode the token and `split(".")`. The validator promises exactly 2 digits after the point, so `"2.50"` gives `2 · 100 + 50 = 250` and `"0.07"` gives `7`. Never parse `H` with `stod` or `Double.parseDouble` and then multiply by 100: `0.29 · 100` is `28.999999999999996` in floating point, and a cast to an integer gives 28.

[[code-tabs]]

The C++, Java and C versions share 1 shape: read, build `Hc`, find `max(d)`, then the closed binary search with a `trip` function that stops early. Python uses `sum` over a generator for the middle sections, which is fast enough: about 27 passes of 10^5 divisions. JavaScript numbers are 64-bit floats, but every value here is a whole number below `10^13`, far under `2^53`, so `Math.floor` division is exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch `lo`, `hi`, the probe `mid`, its time `t` in hundredths and the best answer so far.

[[visual:trial-speed-dry-run]]

The search halves the range from 500 speeds down to 1. Speeds 250, 125, 62, 31, 15 and 7 all fit, speed 3 is too slow, speed 5 fits and speed 4 is too slow, so the answer is 5.

**Time complexity:** each check is O(n), and the binary search makes about `log2(100 · max d) ≤ 27` checks. So the time complexity is O(n · log(100 · max d)): about `2.7 · 10^6` simple steps for `n = 10^5`, against up to `10^13` for the brute force.

**Space complexity:** O(n) to keep the section lengths, because the check reads them again on every probe.

Interesting observations:

- **The search is over speeds, not over the array.** The array is only used inside the check. This is the whole idea of binary search on the answer.
- **Monotone is proved, not assumed.** "Faster is never later" needed 1 small fact: rounding up to the next hour keeps the order of times.
- **hi comes from the formula.** The `ceil` on the middle sections caps them at 1 hour, but the last section has no `ceil`, so the speed can grow 100 times beyond `max(d)`.
- **Decimals become whole numbers.** 2 decimals means a factor of 100, and the comparison `ceil(x) ≤ R` is exact because `R` is whole.
- **The impossible case comes for free.** `ok(hi)` false means no speed works, and the template leaves `ans = -1`.

How we tested it:

- The brute force (every speed, with exact fractions for the clock) checks all small tests.
- Arrivals exactly at `H` after a float sum (`1 + 7/50` and `1 + 39/100`) catch `double`.
- Deadlines with only 0.01 hours for the last section push the answer to `100 · max(d)` and catch `hi = max(d)`.
- 10^5 sections of 10^6 km with an answer of 1000 make runs of 10^8 hours, which catch `int` hundredths.
- `H = n - 1` exactly and smaller deadlines check the `-1` case.
- Sections that end exactly on the hour check that the train does not wait an extra hour.
- Tests with 10^5 sections and answers up to 10^8 catch the speed-by-speed loop.

Common mistakes:

- Using `double` for `H` or for the time, and losing an exact tie.
- Taking `hi = max(d)` from a similar problem.
- Rounding the last section up to a whole hour too, as if the train waited at the end.
- Making a train that arrives exactly on the hour wait 1 more hour (`d / s + 1` instead of `ceil`).
- Keeping the hours or the hundredths in a 32-bit `int`.
- Printing `lo` after the loop without checking that any speed worked.

Related problems in this chapter: `mango-eating-speed-for-guests` (the same `ceil` sum, with a speed and a deadline in whole hours), `tempo-capacity-in-d-days` (the smallest capacity, with a greedy check over items in order) and `ration-packet-size` (the smallest packet size with a `ceil` count).

Interview follow-ups:

- **What if `H` had 3 decimals?** Scale by 1000 instead of 100, and `hi` becomes `1000 · max(d)`. The rest is the same.
- **What if the speed could be any real number?** Binary search on reals: run a fixed number of iterations (say 100) on `[lo, hi]` and print the result rounded as asked. The check stays the same.
- **What if trains leave every `k` minutes instead of every hour?** Count time in minutes; each middle section costs `k · ceil(minutes / k)`. The proof of monotonicity does not change.
- **What if each section had its own speed limit?** Then the time is not a function of 1 number. Ask whether the speed must stay the same; if not, the problem becomes a different one.
- **What if there were many deadlines to answer for the same line?** Each query is its own binary search, O(q · n · log). For many queries, compute `time(s)` for the few distinct values of `ceil(d[i] / s)` more cleverly, or precompute.

**Revision card:** decision "does speed `s` arrive by `H`?"; monotone because faster is never later; lo = 1, hi = 100 · max(d); time in hundredths `100 · Σ ceil(d[i] / s) + ceil(100 · d[n] / s)`; first true; `-1` when `hi` fails; O(n log(100 · max d)); no floats, 64-bit.

**When the answer is a number you could try one by one, ask the yes/no question for 1 value, prove that a yes stays a yes as the value grows, and let binary search find the first yes.**
