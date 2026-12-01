## Problem

**Given `n` machines, where machine `i` finishes one thaal every `t[i]` minutes, and all start together at minute 0, find the smallest whole minute `T` by which they have made at least `P` thaals in total. By minute `T`, machine `i` has made `T / t[i]` thaals, rounded down.**

```
Input:
3 25
4 6 10

Output:
50
```

By minute 50 the machines have made `50 / 4 = 12`, `50 / 6 = 8` and `50 / 10 = 5` thaals, 25 in all. By minute 49 the third machine has made only 4, so the total is 24, one short.

## Understand The Problem

Let's picture the karkhana as a timeline. The machine of 4 minutes rings a bell at minutes 4, 8, 12, 16, ... The machine of 6 minutes rings at 6, 12, 18, ... The machine of 10 minutes rings at 10, 20, 30, ... Every bell is one finished thaal. We stand at the start and ask: **at which minute does the 25th bell ring?**

Here are the first bells of Sample 1, in time order:

| minute | 4 | 6 | 8 | 10 | 12 | 12 | 16 | 18 | 20 | 20 | 24 | 24 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| machine | 4 | 6 | 4 | 10 | 4 | 6 | 4 | 6 | 4 | 10 | 4 | 6 |
| thaals so far | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |

The list goes on in the same way: thaal 24 is ready at minute 48, and thaal 25 at minute 50, from the machine of 10 minutes. So the answer is 50.

There is a second way to say the same thing, and it is the one we will use. Fix a minute `T`. The machine of `t` minutes has rung `T / t` times by then (rounded down: a half-made thaal does not count). So the thaals ready by minute `T` are

```
made(T) = T / t[1] + T / t[2] + ... + T / t[n]
```

and the answer is the smallest `T` with `made(T) ≥ P`. For Sample 1, `made(24) = 6 + 4 + 2 = 12`, the same as the table.

> **Note:** A thaal that is ready exactly at minute `T` counts at minute `T`. That is why the division rounds down and why `made(50)` already includes the thaal of the machine of 10 minutes that rings at 50. If two machines ring in the same minute, both thaals count at that minute.

The shape of the solution, before we know it:

```
read n, P and t[1..n] -> find the smallest T with made(T) >= P -> print T
```

### Questions about the input

- How many machines? **From 1 to 10^5.**
- How long does one thaal take? **From 1 to 10^9 minutes.** Machines can be very different.
- How many thaals in the order? **From 1 to 10^9.**
- Are the times sorted? **No.** We do not need them sorted, but we will need the smallest one.
- Can 2 machines have the same time? **Yes.** They ring together, and each of their thaals counts. Equal machines are simply added up.
- Does a machine ever stop or wait? **No.** It starts at minute 0 and makes thaals one after another until the order is done.

### Questions about the output

- What is printed? **1 minute,** a whole number.
- Is there always an answer? **Yes.** The fastest machine alone makes `P` thaals by minute `min(t) · P`.
- How large can the answer be? With 1 machine of `10^9` minutes and `P = 10^9`, the answer is `10^18`. **That needs 64 bits:** `long long` in C++, `long` in Java. Even Sample 3 of the statement, `2999999997`, is already above `2147483647`, the largest 32-bit `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** Sample 1, times `4 6 10`, `P = 25` → `50`.

**Why this example?** The machines have different speeds, and the answer is set by the slowest machine's bell at minute 50. Minute 49 has 24 thaals. It is a clean example of an edge between "not yet" and "done".

**Example 2:** 1 machine of 7 minutes, `P = 3` → `21`.

**Why this example?** With 1 machine the answer is exactly `t · P`. This is the largest answer the search can ever need, the `hi` we will choose, so this example checks that `hi` itself can be the answer.

**Example 3:** times `1000000000 999999999`, `P = 5` → `2999999997`.

**Why this example?** Small `P`, huge times. The answer passes `2^31 - 1`. A program that keeps minutes in `int` fails here even though every input number fits in an `int`.

**Example 4:** times `2 3`, `P = 6` → `8`.

**Why this example?** At minute 6 both machines ring together, but the total is only `3 + 2 = 5`. Minute 7 adds nothing. At minute 8 the machine of 2 minutes rings for the 4th time, and `4 + 2 = 6`. The answer is not a multiple of every time, and it is not where the machines meet. Only counting finds it.

Let's do Example 4 by hand, minute by minute:

- Minute 1: `0 + 0 = 0`.
- Minute 2: `1 + 0 = 1`.
- Minute 3: `1 + 1 = 2`.
- Minute 4: `2 + 1 = 3`.
- Minute 5: `2 + 1 = 3`.
- Minute 6: `3 + 2 = 5`.
- Minute 7: `3 + 2 = 5`.
- Minute 8: `4 + 2 = 6`. **Enough.**

The first minute that works is 8. Notice that the count went `0, 1, 2, 3, 3, 5, 5, 6`: it sometimes stays the same, it sometimes jumps by 2, but **it never goes down**.

Observations:

- **More minutes never mean fewer thaals.** For one machine, `T / t` rounded down never decreases when `T` grows. The sum of such terms never decreases either.
- **So the minutes that work form one block at the end:** minutes `1, ..., A - 1` do not work and `A, A + 1, ...` all do. The answer is `A`, the start of the block.
- **Checking one minute is cheap:** `n` divisions and a sum, O(n).
- **The range is huge:** up to `10^18` minutes. We cannot walk it, but a binary search needs only about 60 steps for it.

**A wrong turn first.** "Machine `i` makes `1 / t[i]` thaals per minute, so together they make `1/4 + 1/6 + 1/10` per minute, and the answer is `P` divided by that rate." For Sample 1 the rate is about `0.5167` thaals per minute, and `25 / 0.5167` is about `48.4`, so we would print 49. **But this gives the wrong answer!** At minute 49 only 24 thaals are ready: the machine of 10 minutes is 9 minutes into its 5th thaal, and a half-made thaal does not count. **Lesson: a rate formula ignores the rounding down. It gives a lower limit, never the exact minute. Count whole thaals.**

**A second wrong turn.** "The answer is at most `min(t) · P`, so `long hi = fastest * P;`" with `fastest` and `P` both read as `int`. On Example 3 the product `999999999 · 5 = 4999999995` is computed in `int` first, wraps around to `705032699`, and only then is stored in the `long`. The search never even looks at the right minute and prints `705032699`. **But this gives the wrong answer!** **Lesson: in Java and C++ the type of a product is decided by its operands, not by the variable it goes into. Make one operand 64-bit before you multiply.**

### Brute force

The story suggests a simulation: keep, for every machine, the minute its next thaal will be ready, and take the earliest one again and again. A min-heap does this. After `P` takes, the minute of the last one is the answer.

```
heap = (t[i], i) for every machine
repeat P times:
    (when, i) = pop the earliest
    push (when + t[i], i)
print when
```

It is correct: the heap always gives the next bell in time order, exactly like the table above. But it takes `P` steps of `O(log n)` each, and `P` can be `10^9`: about `1.7 · 10^10` heap operations. That is minutes of work, not 1 second.

An even simpler brute force tries `T = 1, 2, 3, ...` and computes `made(T)` each time. That costs `O(answer · n)`. With `10^5` machines and an answer near `10^10`, as in one of our hidden tests, it is about `10^15` steps.

Where is the waste? Both walk through the timeline one event or one minute at a time. But `made(T)` can be computed for **any** minute in O(n), without looking at the minutes before it. We only need to ask about the right minutes.

### Optimal

Turn the question into a decision.

**The decision question:** "Are at least `P` thaals ready by minute `T`?" We call it `ok(T)`:

```
made(T) = T / t[1] + ... + T / t[n]      (whole division)
ok(T)   = made(T) >= P
```

**Why the check is monotone.** Take a minute `T` that works and any later minute `T' > T`. Every thaal ready by minute `T` is still ready at minute `T'`; nothing is ever lost. So `made(T') ≥ made(T) ≥ P`. **If `T` works, every later minute works too**, and if `T` fails, every earlier minute fails. The line of minutes looks like this:

```
T:      1    2   ...  A-1   A    A+1  ...
ok(T):  no   no  ...  no    yes  yes  ...
```

We want the **first yes**, so we use the "first true" form of our template.

**Choosing lo and hi.** `lo = 1`: at minute 0 nothing is ready and `P ≥ 1`, so 0 never works, and 1 is the first minute worth asking about. `hi = min(t) · P`: by then the fastest machine alone has made `P` thaals, so `hi` surely works. And `hi` cannot be smaller in general, because with 1 machine the answer is exactly `t · P` (Example 2). The product is at most `10^9 · 10^9 = 10^18`, which fits in a signed 64-bit integer (the limit is about `9.2 · 10^18`), so `hi` is safe **if it is computed in 64 bits**. We start `ans = hi`, since `hi` is known to work.

**The cap in the check.** With `T ≤ hi`, one term `T / t[i]` is at most `min(t) · P / t[i] ≤ P`, so the whole sum is at most `10^5 · 10^9 = 10^14`. That fits in 64 bits. But we still stop adding as soon as the count reaches `P`. First, it is faster: for large `T` a few machines are already enough. Second, it keeps the check safe even when someone picks a looser `hi` like `2 · 10^18`. Then a single term can be `2 · 10^18`, and 5 such terms already pass `2^63 - 1`. With the cap the count never goes above `P` plus one term. **Count in 64 bits and return as soon as you know the answer.**

**C++.**

```cpp
long long batchesUpTo(const vector<long long>& t, long long T, long long P) {
    long long got = 0;
    for (long long x : t) {
        got += T / x;
        if (got >= P) return got;   // enough: stop counting
    }
    return got;
}

// in main: "first true", the smallest T with batchesUpTo(T) >= P
long long lo = 1;
long long hi = *min_element(t.begin(), t.end()) * P;   // long long * long long
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (batchesUpTo(t, mid, P) >= P) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Java.**

```java
static long batchesUpTo(long[] t, long T, long P) {
    long got = 0;
    for (long x : t) {
        got += T / x;
        if (got >= P) return got;   // enough: stop counting
    }
    return got;
}

// in main: "first true", the smallest T with batchesUpTo(T) >= P
long lo = 1;
long hi = fastest * P;   // fastest and P are long, so the product is long
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (batchesUpTo(t, mid, P) >= P) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

This is the module's template: a closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and for "first true" the pair `ans = mid; hi = mid - 1`. When `mid` works, it is a candidate and anything earlier is to its left; when it fails, everything up to `mid` fails, so the answer is to its right. The form `lo + (hi - lo) / 2` matters here: `lo + hi` could be close to `2 · 10^18`, still inside 64 bits, but the habit costs nothing and protects you when `hi` is near the limit.

Let's walk Example 1, `t = 4 6 10`, `P = 25`, so `hi = 4 · 25 = 100`:

| lo | hi | mid | made(mid) | works? | then |
|---|---|---|---|---|---|
| 1 | 100 | 50 | 12 + 8 + 5 = 25 | yes | ans = 50, hi = 49 |
| 1 | 49 | 25 | 6 + 4 + 2 = 12 | no | lo = 26 |
| 26 | 49 | 37 | 9 + 6 + 3 = 18 | no | lo = 38 |
| 38 | 49 | 43 | 10 + 7 + 4 = 21 | no | lo = 44 |
| 44 | 49 | 46 | 11 + 7 + 4 = 22 | no | lo = 47 |
| 47 | 49 | 48 | 12 + 8 + 4 = 24 | no | lo = 49 |
| 49 | 49 | 49 | 12 + 8 + 4 = 24 | no | lo = 50 |

Now `lo = 50 > hi = 49`, so the loop stops with `ans = 50`. **7 checks.** The very first check happened to hit the answer, but the search could not know that: it had to prove that 49 and everything before it fail, and the last 6 checks do exactly that.

Example 2, `t = 7`, `P = 3`: `hi = 21`. `mid = 11` gives 1, no. `mid = 16` gives 2, no. `mid = 19` gives 2, `mid = 20` gives 2, no, and `lo` becomes 21. `mid = 21` gives 3, yes. The answer is `hi` itself, which is why `hi` must be included in the range.

**The cap at work.** On Sample 1 the cap saves nothing, because 3 machines are quickly counted. On a big test it saves a lot. In one hidden test there are `10^5` machines of `10^6` minutes and `P = 10^9`, so `hi = 10^15` and the first `mid` is about `5 · 10^14`. The first machine alone has made `5 · 10^8` thaals by then, the second brings the count to `10^9`, and the check returns after 2 divisions instead of `10^5`. Only the checks near the answer have to look at every machine.

**What `made(T)` looks like.** Draw `made(T)` against `T`. It is a staircase that only steps up, and it steps up exactly at minutes when some machine rings: at a multiple of some `t[i]`. Between two bells it is flat. This tells us something useful: **the answer is always a minute when a bell rings.** If no machine rang at the answer `A`, then `made(A - 1) = made(A) ≥ P`, so `A - 1` would work too, and `A` would not be the first. For Sample 1 the answer 50 is a multiple of 10; for Example 4 the answer 8 is a multiple of 2. It is a quick way to sanity-check an answer by hand.

**Could hi be smaller?** Yes. Another plan that surely works: wait until **every** machine has made `ceil(P / n)` thaals, which happens by minute `max(t) · ceil(P / n)`. Then there are at least `n · ceil(P / n) ≥ P` thaals. Taking the smaller of the two plans gives a tighter `hi`. It saves only a few of the 60 steps, because the cost grows with the logarithm of the range, so the simple `min(t) · P` is good enough. What matters is that `hi` surely works and is computed in 64 bits.

**Why is the answer correct?** The template keeps one promise: every minute above `hi` that we know of works, and the best of them is `ans`; every minute below `lo` fails. At the start, `hi + 1` and later all work, because `hi` works, and nothing below 1 matters. A yes at `mid` gives `ans = mid` and moves `hi` below it. A no at `mid` means every minute up to `mid` fails (monotone!), so `lo = mid + 1` is safe. When `lo > hi`, `ans` is the first minute that works.

**Complexity, the chapter's way.** The cost is **log(range) × check**. The range is `1..min(t) · P`, at most `10^18` minutes, and `2^60` is just over `10^18`, so the search does at most about 60 checks. Each check is O(n). In all about `60 · 10^5 = 6 · 10^6` divisions, and the cap often makes them fewer.

> **Note:** Another way to write "first true" is the half-open form, `while (lo < hi)` with `hi = mid` on a yes and `lo = mid + 1` on a no, which ends with `lo` as the answer. It is correct, but it mixes two styles of range in one module. We use the closed range with `ans` everywhere, so every search in this chapter reads the same.

## Writing The Solution

Sanity checks before the code:

- Is the check "at least `P`", `>=`? Exactly `P` thaals finish the order.
- Is `hi = min(t) · P` computed with a 64-bit operand **before** the multiplication?
- Is `ans` started at `hi`, which surely works?
- Are `lo`, `hi`, `mid`, `ans` and the count all 64-bit?
- Does the count stop at `P`?
- Is `mid` computed as `lo + (hi - lo) / 2`?
- Is the input read fast? There can be `10^5` numbers.

**About JavaScript.** Minutes go up to `10^18`, far above `2^53`, where plain JavaScript numbers stop being exact. So the JavaScript reference keeps `lo`, `hi`, `mid` and the times as `BigInt`. One term `T / t[i]` is at most `P ≤ 10^9`, so it is turned back into a plain number before it is added, and the count stays small and exact.

**About Python.** Python integers have no size limit, so the reference adds the whole sum with `sum(T // x for x in t)` and needs no cap. It is still about 60 sums of `10^5` terms, well under the time limit.

**Test it against the brute force.** A stress test with 1 to 6 machines, times up to 10 and `P` up to 50 compares the search with the heap simulation in a fraction of a second per case. It finds `>` instead of `>=` at once, because most inputs have a minute where the count is exactly `P`. It will not find the overflows, because small inputs never come near `2^31`. Those need big tests on purpose, which is why the hidden tests have Example 3, an order of `10^9` thaals for 1 machine of `10^9` minutes, and 20 machines of 1 minute.

**What overflow looks like.** The `int` product turns `hi` for Example 3 into `705032699`, and the program prints that. The "safe" `hi = 2 · 10^18` without a cap is worse, because the bug depends on the data: with 20 machines of 1 minute and `P = 10^9`, the true answer is `50000000`, but at `mid` near `10^18` the sum `20 · 10^18` wraps around 2^64, and the program printed `922337203735477581` when we ran it. In C++ this is undefined behaviour, so another compiler may print something else again. Neither crashes, and neither warns.

[[code-tabs]]

All 5 versions do the same: read the machines, find the fastest time, set `hi` to the fastest time times `P` in 64 bits, and run the "first true" search with an O(n) count that stops at `P`.

## Testing / Reflection

Let's run the code on Sample 1 and watch the open range close in on minute 50.

[[visual:ladoo-minute-dry-run]]

The 7 checks try minutes 50, 25, 37, 43, 46, 48 and 49. Only 50 works, and the 6 failures push `lo` up until it passes `hi`.

**Time complexity:** O(n · log(min(t) · P)). The search tries at most about 60 minutes, and each check is O(n). For `n = 10^5` that is about `6 · 10^6` simple steps.

**Space complexity:** O(n) for the machine times.

Interesting observations:

- **The answer is a time, not a count.** We search over minutes, a range we never write down, and only the check touches the machines.
- **Monotone because nothing is ever lost.** That one sentence is the whole proof, and it is worth saying out loud before writing the loop.
- **hi comes from one simple plan.** "The fastest machine alone" is a plan that surely works, so its time is a safe upper limit. That trick, take any plan that surely works and use its cost as `hi`, works in many problems of this chapter.
- **Rounding down changes everything.** The rate formula is close but wrong at the edge, and the edge is the answer.
- **The answer is always a bell.** `made(T)` only changes when a machine rings, so the first minute that works is a multiple of some `t[i]`.
- **The range is `10^18` but the work is tiny.** 60 checks, because binary search pays per bit of the range, not per value.

How we tested it:

- The heap simulation checked every small test.
- Orders smaller than the number of machines check that slow machines add nothing.
- Machines that ring together, and the time 2 and 3 case, check the counting at shared minutes.
- 1 machine with `P = 10^9` and `t = 10^9` gives the largest answer, `10^18`.
- 70000 machines of about `10^9` minutes with `P = 10^9` catch the `int` product for `hi`.
- 20 machines of 1 minute catch a huge `hi` with no cap.
- 10^5 machines with answers of `10^8` and more catch trying every minute.

Common mistakes:

- Computing `hi = fastest * P` in `int`, or keeping the minutes in `int`.
- Checking `> P` instead of `>= P`.
- Using a rate formula instead of whole thaals.
- A loose `hi` without a cap in the count.
- Writing the "last true" update (`lo = mid + 1` after a yes) for a "first true" question.

Related problems in this chapter: `mango-eating-speed-for-guests` (the smallest speed that finishes in time, another "first true" with a sum of divisions), `tempo-capacity-in-d-days` (the smallest capacity, with a greedy check over days) and `nth-lucky-ticket-a-or-b` (a count of multiples up to `x`, searched the same way).

Interview follow-ups:

- **What if each machine needs a break of `b` minutes after every thaal?** Then machine `i` effectively takes `t[i] + b` per thaal, except that the break after the last one does not matter. The count becomes `(T + b) / (t[i] + b)`. The search stays the same.
- **What if a machine starts late, at minute `s[i]`?** Its count is `max(0, (T - s[i]) / t[i])`. Still non-decreasing in `T`, so the search still works; `hi` becomes `min(s[i] + t[i] · P)`.
- **What if we must also say which machine finishes the last thaal?** Find `T` first. Then the machines with `T % t[i] == 0` rang at minute `T`, and any of them made the last thaal.
- **What if the order is so large that `min(t) · P` passes 64 bits?** Then use a tighter limit that you can prove, such as `max(t) · ceil(P / n)` (by then every machine has made `ceil(P / n)` thaals, so there are at least `P`), or move to 128-bit arithmetic. Ask for the limits first.
- **Can the search be avoided?** For 1 machine the answer is `t · P` directly. For many machines there is no simple formula because of the rounding, which is exactly why the decision plus binary search is the tool.

**Revision card:** decision `T / t[1] + ... + T / t[n] >= P`; monotone because a ready thaal stays ready; "first true" on `1..min(t) · P` with `ans = hi` at the start; `hi` in 64 bits; 64-bit count with a cap at `P`; about 60 checks of O(n).

**When the answer is a time and every moment only adds to the work done, ask "is it done by time T?" and binary search the first yes; pick hi from a plan that surely works, and compute it in 64 bits.**
