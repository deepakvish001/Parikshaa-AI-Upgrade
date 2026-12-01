## Problem

**`n` poles stand at sorted whole positions `p[1] < ... < p[n]`. You may add at most `k` new poles at whole positions. Print the smallest possible length of the longest gap between 2 neighbouring poles.**

```
Input:
4 3
0 30 100 120

Output:
24
```

The gaps are 30, 70 and 20. If no gap may be longer than 24, the gap of 30 needs 1 new pole (at 24, leaving 24 + 6), the gap of 70 needs 2 (at 54 and 78, leaving 24 + 24 + 22), and the gap of 20 needs none. That is exactly 3 poles. A limit of 23 would need 1 + 3 + 0 = 4 poles, which is too many. So the answer is 24.

## Understand The Problem

Let's not jump to code. The statement is short, but it hides a classic shape: **minimise the maximum.** We choose where the new poles go, and we are judged by the worst gap. Let's take the parts one by one.

- **The input:** `n` old poles at strictly increasing positions, and a number `k`.
- **What we may do:** add up to `k` new poles, each at a whole position. "Up to" matters: we may add fewer, even 0.
- **What we are judged by:** after adding, look at every gap between 2 neighbouring poles, old or new, and take the longest one.
- **The output:** the smallest that longest gap can be.

Only the gaps matter, not the positions. So the first step is to turn the positions into `n - 1` gaps: `g[i] = p[i + 1] - p[i]`. Sample 1 gives `g = 30, 70, 20`. A new pole always lands inside 1 gap and splits it into 2. A pole before `p[1]` or after `p[n]` only adds a new gap at the end of the road and shortens none, so it never helps.

**Why is this a "minimise the maximum" problem?** We control many choices (where each pole goes), and the result is judged by 1 worst value (the longest gap). Problems of this shape rarely have a direct formula, because the worst value can move from one gap to another as we change the choices. But they almost always have an easy question in the other direction: "if the worst value may be at most `x`, what does that cost?" That question is what the lesson of this chapter is about.

> **Note:** In an interview, ask "must the new poles be at whole positions?" and "do I have to use all `k`?" If positions could be fractions, the answer could be a fraction too. If all `k` had to be used, a huge `k` could force poles into places with no room. Here both answers are the friendly ones: whole positions, and at most `k`.

The shape of the solution, before we know it:

```
read n, k and p[1..n] -> gaps g[i] = p[i+1] - p[i] -> smallest x such that every gap can be cut to <= x with <= k poles -> print x
```

### Questions about the input

- How many poles? **From 2 to 10^5,** so there is always at least 1 gap.
- Can 2 poles stand at the same place? **No.** The positions are strictly increasing, so every gap is at least 1.
- How large are the positions? **From 0 to 2 · 10^9.** A gap can be almost `2 · 10^9`.
- How large is `k`? **From 0 to 2 · 10^9.** It can be 0, and it can be far more than we could ever use.

### Questions about the output

- Is there always an answer? **Yes.** With 0 new poles the longest gap is the largest old gap, and that is allowed.
- What is the smallest possible answer? **1.** Poles stand at whole positions, so 2 different poles are at least 1 apart.
- Do the numbers fit in 32 bits? The positions and gaps just fit: `2 · 10^9` is below `2,147,483,647`. **But `lo + hi` does not:** 2 values near `2 · 10^9` add up to about `4 · 10^9`. This is exactly the `mid` overflow the chapter warned about, so we use `long long` / `long` and `mid = lo + (hi - lo) / 2`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples by hand first.

**Example 1:** Sample 1, `p = 0 30 100 120`, `k = 3` → `24`.

**Why this example?** The poles do not all go to the longest gap: 2 go into the gap of 70 and 1 into the gap of 30. The answer 24 is not a neat fraction of any gap, and the last piece of a cut gap (6 and 22) is shorter than the limit. It is small enough to work out by hand.

**Example 2:** Sample 2, `p = 5 6 20`, `k = 0` → `14`.

**Why this example?** With `k = 0` nothing can change, so the answer is simply the largest gap. It checks that the search can end at the very top of its range.

**Example 3:** Sample 3, `p = 1 10`, `k = 1000` → `1`.

**Why this example?** `k` is far more than needed. 8 poles already make every gap 1, and a gap cannot be smaller than 1. It checks the bottom of the range and that "at most `k`" is handled.

**Example 4:** `p = 0 10 20`, `k = 2` → `5`.

**Why this example?** Both gaps are 10 and the answer 5 divides them exactly. A gap of 10 cut to pieces of at most 5 needs only 1 pole, at 5. A careless count says `10 / 5 = 2` poles. This example catches that.

Let's start from the first gap and count by hand. Take Example 1 with the limit `x = 24`:

- Gap 1, `g = 30`: from 0, the first piece may reach 24, so put a pole at 24. From 24 to 30 is 6, fine. **1 pole.**
- Gap 2, `g = 70`: from 30, poles at 54 and 78; from 78 to 100 is 22. **2 poles.**
- Gap 3, `g = 20`: already at most 24. **0 poles.**
- Total `1 + 2 + 0 = 3 ≤ 3`. **24 works.**

Now `x = 23`:

- `g = 30`: pole at 23, then 7 left. **1 pole.**
- `g = 70`: poles at 53, 76, 99, then 1 left. **3 poles.** (2 poles would make 3 pieces, and 3 pieces of at most 23 cover at most 69 < 70.)
- `g = 20`: **0.**
- Total `4 > 3`. **23 fails.**

Observations:

- **The gaps are independent.** A new pole changes only the gap it lands in. So for a limit `x`, the poles needed are a sum over the gaps.
- **1 gap of length `g` needs `ceil(g / x) - 1` poles for limit `x`.** With `c` poles the gap becomes `c + 1` pieces that add up to `g`, so some piece is at least `g / (c + 1)`. All pieces fit in `x` only when `(c + 1) · x ≥ g`, so `c ≥ ceil(g / x) - 1`. And that many is enough: put the poles at `x, 2x, 3x, ...` from the left end. Since `x` is a whole number, every pole is at a whole position.
- **In integer division, `ceil(g / x) - 1 = (g - 1) / x`.** Check: `g = 30, x = 24` gives `29 / 24 = 1`; `g = 70, x = 23` gives `69 / 23 = 3`; `g = 10, x = 5` gives `9 / 5 = 1`.
- **A larger limit never needs more poles.** `(g - 1) / x` can only shrink as `x` grows.

**A wrong turn first.** A natural plan: "put each new pole in the middle of the current longest gap". On Example 1: the longest gap is 70, split it into 35 and 35. Now the longest is 35, split it into 17 and 18. Then the other 35, into 17 and 18. The gaps are now 30, 17, 18, 17, 18, 20, and the longest is 30. **But this gives the wrong answer!** The answer is 24. Halving put all 3 poles into the gap of 70. Cutting 70 into 3 pieces at once (24 + 24 + 22) needs only 2 poles, and the third one then shortens the gap of 30, which does better. **Lesson: a gap with `c` poles is best cut into `c + 1` equal parts at the end; deciding 1 pole at a time by halving locks in bad cuts.**

**A second wrong turn.** For the count, it is tempting to write `g / x` poles: "a gap of 70 with pieces of 24 needs `70 / 24 = 2`". It is right for 70, but on Example 4 a gap of 10 with `x = 5` gives `10 / 5 = 2`, while 1 pole at 5 is enough. With 2 gaps of 10, `g / x` says 4 poles for `x = 5`, more than `k = 2`, so it answers 6 instead of 5. **But this gives the wrong answer!** **Lesson: count pieces first (`ceil(g / x)`), then poles are pieces minus 1. In integer division that is `(g - 1) / x`, not `g / x`.**

### Brute force

The plain way tries every limit from the smallest:

```
for x = 1, 2, 3, ...:
    need = sum over gaps of (g - 1) / x
    if need <= k: print x and stop
```

It is clearly correct: the first `x` that fits is the smallest. It always stops, because at `x = max gap` the count is 0.

How slow is it? Each count is O(n). The answer can be close to `2 · 10^9`: think of 10^5 poles packed at 0, 1, 2, ... and 1 last pole far away at `2 · 10^9`, with `k = 0`. Then the loop runs about `2 · 10^9` times, `2 · 10^9 · 10^5 = 2 · 10^14` steps. Even far smaller answers make it too slow for a 1 second limit.

Where is the waste? We ask "does `x` work?" for every `x`, but the answers are `no, no, ..., no, yes, yes, ...`: once a limit works, every larger limit works. In a list like that we binary search for the first `yes`.

### Optimal

We binary search on the answer.

**The decision question.** "Can every gap be made at most `x` long with at most `k` new poles?" Call it `ok(x)`. From the observations, `ok(x)` is the same as `need(x) ≤ k`, where

```
need(x) = sum over all gaps g of (g - 1) / x
```

**Why it is monotone.** If a limit `x` can be reached with at most `k` poles, then the limit `x + 1` can too: the very same poles give gaps of at most `x`, which are also at most `x + 1`. In the formula, `(g - 1) / (x + 1) ≤ (g - 1) / x` for every gap, so `need(x + 1) ≤ need(x) ≤ k`. So `ok` is false, false, ..., false, true, true, ... and the answer is the first true.

**The check in O(n).** 1 pass over the gaps, adding `(g - 1) / x`. Each gap is counted on its own, which is also the greedy idea behind it: inside a gap, place a pole as late as possible, `x` after the previous one, and you never use more poles than needed. We stop the sum early once it passes `k`: the answer to "≤ k?" is already no.

**Choosing lo and hi.**

- `lo = 1`: no gap can be shorter than 1, because poles stand at different whole positions. So no `x` below 1 can work, and `x = 0` would even divide by 0.
- `hi = max gap`: at that limit every gap already fits, `need = 0 ≤ k`. So `ok(hi)` is always true and the answer is never above it.

The answer always exists, so `ans` can start at `hi`.

**Why is placing poles `x` apart inside a gap the best we can do?** Think of walking along 1 gap from its left pole. The first piece may be at most `x` long, so the first new pole must stand at most `x` after the left pole. Putting it exactly at `x` pushes it as far right as it can go, and a pole further right never leaves more road to cover. Any other placement that works can be moved, pole by pole, to these positions without breaking any piece and without adding a pole. This is the usual "as late as possible" greedy argument, and it is why the count `(g - 1) / x` is not just enough but also the least.

**What do the numbers look like on a hard test?** Take 10^5 poles at `0, 1, 2, ..., 99998` and the last one at `2 · 10^9`, with `k = 0`. Every gap is 1 except the last, which is `2 · 10^9 - 99998 = 1999900002`. Nothing can be added, so the answer is that last gap. The search starts with `lo = 1` and `hi = 1999900002`, probes about `10^9` first, fails, moves `lo` up, and keeps halving: 31 probes in all. The brute force would test about `2 · 10^9` values of `x` before reaching the answer.

**About overflow.** The gaps fit in `int`, but `lo` and `hi` can both be near `2 · 10^9`. Then `(lo + hi) / 2` adds 2 numbers to about `4 · 10^9`, which is past `2,147,483,647`. In Java an `int` wraps around to a negative number with no error, and `mid` becomes negative. In C++ it is undefined behaviour. On the hard test above, the first probe is `mid = 999950001`, and it fails, so `lo = 999950002` and `hi = 1999900002`. Their sum is `2999850004`. As a 32-bit `int` that wraps to `-1295117292`, so `(lo + hi) / 2` is `-647558646`, a negative "limit". Every `(g - 1) / mid` is then 0 or negative, the count looks tiny, and the program happily prints a negative gap. With `mid = lo + (hi - lo) / 2` the sum is never formed: `hi - lo` is at most `hi`. We also keep the count in 64 bits. Here it is at most about `2 · 10^9`, but a 64-bit sum with an early stop at `k` is a habit that never hurts.

**The search,** with the module's template, "first true":

```
lo = 1, hi = max gap, ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if need(mid) <= k: ans = mid, hi = mid - 1
    else:              lo = mid + 1
print ans
```

**C++.**

```cpp
long long need(long long x) {
    long long c = 0;
    for (long long g : gaps) {
        c += (g - 1) / x;
        if (c > k) return c;
    }
    return c;
}

long long lo = 1, hi = mx, ans = mx;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (need(mid) <= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long need(long x) {
    long c = 0;
    for (long g : gaps) {
        c += (g - 1) / x;
        if (c > k) return c;
    }
    return c;
}

long lo = 1, hi = mx, ans = mx;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (need(mid) <= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`gaps` holds the `n - 1` gaps and `mx` is the largest of them.

Let's run the search on Example 1: gaps 30, 70, 20, `k = 3`, so `lo = 1`, `hi = 70`.

| lo | hi | mid | need(mid) | ok? | next |
|---|---|---|---|---|---|
| 1 | 70 | 35 | 0 + 1 + 0 = 1 | yes | ans = 35, hi = 34 |
| 1 | 34 | 17 | 1 + 4 + 1 = 6 | no | lo = 18 |
| 18 | 34 | 26 | 1 + 2 + 0 = 3 | yes | ans = 26, hi = 25 |
| 18 | 25 | 21 | 1 + 3 + 0 = 4 | no | lo = 22 |
| 22 | 25 | 23 | 1 + 3 + 0 = 4 | no | lo = 24 |
| 24 | 25 | 24 | 1 + 2 + 0 = 3 | yes | ans = 24, hi = 23 |

Now `lo = 24 > hi = 23`, and `ans = 24`, as the hand count said. 6 checks for a range of 70 values.

And Example 4, gaps 10 and 10, `k = 2`, `hi = 10`: `mid = 5` gives `9 / 5 + 9 / 5 = 2 ≤ 2`, yes; `mid = 2` gives `4 + 4 = 8`, no; `mid = 3` gives `3 + 3 = 6`, no; `mid = 4` gives `2 + 2 = 4`, no. The answer is 5. The `g / x` count would have said `2 + 2 = 4` at `mid = 5` and rejected it.

**Complexity boxes.** The brute force is O(answer · n). Better? Sorting is not needed, the input is already sorted, and we only need the gaps. A heap could give the next pole to the gap whose pieces are currently longest, `ceil(g / (c + 1))`, and that greedy is in fact correct, but it places 1 pole at a time: up to `2 · 10^9` heap steps. O(log) of the range means binary search, and we have a monotone yes/no question. So the cost is **log(range) × check**: `log2(2 · 10^9) ≈ 31` checks of O(n) each.

> **Note:** The template stays the same in every problem of this chapter: closed `[lo, hi]`, `while (lo <= hi)`, save `ans` on a true. A half-open version (`while (lo < hi)`, `hi = mid` on a true, `lo = mid + 1` on a false) also finds the first true here, because the answer always exists, but mixing the two forms in 1 program is how off-by-one bugs are born.

## Writing The Solution

If the count formula and the table are clear, the code is short. Sanity checks first:

- Are the gaps `p[i + 1] - p[i]` for `i` from 1 to `n - 1`, so there are `n - 1` of them?
- Is the count `(g - 1) / x`, not `g / x`?
- Is `lo = 1`, so `x` is never 0?
- Is `hi` the largest gap, and does `ans` start there?
- Is `mid = lo + (hi - lo) / 2`, with `lo`, `hi`, `mid` in 64 bits?
- Does the count stop once it passes `k`?

**About the input size.** 10^5 positions of up to 10 digits would be over a megabyte, so our largest tests with 10^5 poles use smaller positions, and the tests with positions near `2 · 10^9` have fewer poles or keep most of them small. The code does not care, but the input is read with fast I/O all the same.

**Test it against the brute force.** A small script that makes random sorted positions up to 50 and random `k`, runs both programs and stops at the first difference, finds the `g / x` slip within a few tries: random gaps are often divisible by the answer. It finds `lo = 0` at once on any test whose answer is 1. It does not find the `int` `mid`, because small tests have small `lo + hi`. That needs a test with a gap near `2 · 10^9` on purpose, which is why the hidden tests have several.

[[code-tabs]]

The C++, Java and C versions build the gaps once and run the same closed binary search with an early-stopping count. Python sums a generator over the gaps, about 31 passes of `10^5` divisions. In JavaScript every value is a whole number below `2^53`, so `Math.floor((g - 1) / x)` is exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch `lo`, `hi`, the probe `mid`, the poles it needs `c`, and the best answer so far.

[[visual:new-poles-dry-run]]

The search tries 35, 17, 26, 21, 23 and 24, and ends with the smallest limit that needs at most 3 poles: 24.

**Time complexity:** each check is 1 pass over the `n - 1` gaps, O(n), and the binary search makes about `log2(max gap) ≤ 31` checks. So the time complexity is O(n · log(max gap)), about `3 · 10^6` simple steps for `n = 10^5`.

**Space complexity:** O(n) for the gaps.

Interesting observations:

- **Minimise the maximum becomes a count.** "How small can the worst gap be?" turned into "how many poles does limit `x` cost?", which is 1 division per gap.
- **Independent parts make the check easy.** A pole only affects its own gap, so the cost is a plain sum.
- **The count is exact, not a guess.** `(g - 1) / x` is both a lower bound (pieces must cover `g`) and reachable (poles `x` apart).
- **Equal cuts beat repeated halving.** The best use of `c` poles in 1 gap is `c + 1` near-equal pieces, which halving cannot always reach.
- **`mid` overflow is real here.** Every number fits in `int`, but the sum `lo + hi` does not.
- **The answer is usually not a gap divided by a whole number of pieces.** In Sample 1, 24 is the smallest limit the 3 poles can afford, set by `ceil(70 / 3) = 24`, while the gap of 30 just goes along. The binary search finds such values without us having to guess which gap sets the answer.

How we tested it:

- The brute force (every `x`, placing poles 1 by 1) checks all small tests.
- Gaps that the answer divides exactly (equal gaps cut into 2, 3, 4 or 5 parts) catch `g / x`.
- Tests whose answer is 1 (huge `k`) make a search that starts at `lo = 0` divide by 0.
- Tests with 1 gap close to `2 · 10^9` and `k = 0` or 1 push `lo + hi` past `2^31 - 1` and catch an `int` `mid`; with 10^5 poles they also catch the loop over every `x`.
- `k = 0` checks the top of the range, and gaps that are already 1 check that extra poles change nothing.

Common mistakes:

- Counting `g / x` poles per gap.
- Starting at `lo = 0` and dividing by 0.
- `mid = (lo + hi) / 2` in 32 bits.
- Using the positions instead of the gaps, or making `n` gaps instead of `n - 1`.
- Greedy halving of the longest gap.
- Forgetting that `k` is "at most", and trying to place all `k` poles.

Related problems in this chapter: `chapter-split-for-k-readers` (minimise the largest block, another "minimise the maximum" with a greedy check), `sweet-boxes-split-k-times` (split boxes at most `k` times to make the largest small: the same count with a different story) and `stall-spacing-for-cows` (the mirror pattern, "maximise the minimum" gap).

Interview follow-ups:

- **What if a new pole may stand at any real position?** Then a gap `g` with `c` poles can be cut into exactly equal parts `g / (c + 1)`. The answer is the smallest of these values that is reachable; binary search on reals, or search over fractions `g / m`.
- **What if the positions are not sorted?** Sort them first, O(n log n), then the same method.
- **What if poles cost different amounts in different gaps (a rocky stretch costs 2)?** The check becomes a weighted sum `cost[i] · (g[i] - 1) / x ≤ budget`. It is still monotone.
- **What if we must also print where the new poles go?** After finding `x`, place them at `p[i] + x, p[i] + 2x, ...` in each gap; that uses `need(x) ≤ k` poles.
- **What if the road is a ring, so the last pole also neighbours the first?** Add 1 more gap, `L - p[n] + p[1]` for a ring of length `L`, and run the same search over `n` gaps.
- **What if `k` is small, like 10?** Then the heap greedy, 1 pole at a time to the gap with the longest pieces, is O(k log n) and also fine. Ask about the limits before choosing.

**Revision card:** decision "can every gap be at most `x` with at most `k` poles?"; monotone because a larger limit never needs more poles; a gap `g` needs `(g - 1) / x`; lo = 1, hi = max gap; first true; 64-bit, `mid = lo + (hi - lo) / 2`; O(n log(max gap)).

**To minimise a maximum, fix a limit, count what that limit costs, and let binary search find the smallest limit you can afford.**
