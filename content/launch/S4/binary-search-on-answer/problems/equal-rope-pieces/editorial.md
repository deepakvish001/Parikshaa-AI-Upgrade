## Problem

**Given `n` coils of rope with lengths `L[1..n]` and a number `k`, find the largest whole length `x` such that the coils can be cut into at least `k` pieces of length exactly `x`. Leftovers are thrown away, pieces cannot be joined, and a coil may stay unused. If no length works, print `0`.**

```
Input:
4 9
340 275 410 120

Output:
113
```

With `x = 113` the coils give `3 + 2 + 3 + 1 = 9` pieces, which is exactly enough. With `x = 114` they give `2 + 2 + 3 + 1 = 8`, one short. So 113 is the longest rope Gopal can use.

## Understand The Problem

Let's slow down and read the story as a counting question. Gopal chooses **one** length `x` for all ropes. Then each coil is cut on its own: a coil of length `L` gives `L / x` pieces (whole division, the rest is a scrap). The pieces from all coils are added up. If the total is at least `k`, the length `x` **works**.

The question is: **what is the largest `x` that works?**

Here is Sample 1 for a few lengths:

| x | 340 / x | 275 / x | 410 / x | 120 / x | pieces | works for k = 9? |
|---|---|---|---|---|---|---|
| 100 | 3 | 2 | 4 | 1 | 10 | yes |
| 113 | 3 | 2 | 3 | 1 | 9 | yes |
| 114 | 2 | 2 | 3 | 1 | 8 | no |
| 127 | 2 | 2 | 3 | 0 | 7 | no |

Two things are visible already. Row by row, as `x` grows, no coil gives more pieces than before. And the coil of 120 drops out completely at `x = 127`: a coil shorter than `x` gives 0 pieces, and that is allowed. Gopal does not have to use every coil.

> **Note:** The scrap matters. The 4 coils add up to 1145 cm, and `1145 / 9` is about 127. But at `x = 127` there are only 7 pieces, because every coil wastes its own leftover and leftovers cannot be joined. The answer is not total length divided by `k`; that is only an upper limit.

The shape of the solution, before we know it:

```
read n, k and L[1..n] -> find the largest x with pieces(x) >= k -> print x (or 0)
```

### Questions about the input

- How many coils? **From 1 to 10^5.**
- How long is a coil? **From 1 to 10^9 centimetres.** Every coil has at least 1 cm.
- How many ropes are needed? **From 1 to 10^14.** That does not fit in a 32-bit `int`, so `k` itself must be read into `long long` (C++) or `long` (Java).
- Can coils have the same length? **Yes.** Each coil is cut on its own.
- Are the coils sorted? **No,** and we do not need them sorted.

### Questions about the output

- What is printed? **1 number,** the length in centimetres.
- What is the largest possible answer? **The longest coil,** when `k = 1`: up to `10^9`.
- What is the smallest? **0,** when the coils together are shorter than `k` centimetres. Then even 1 cm pieces are too few.
- How big can a count of pieces get? At `x = 1` the count is the total length, up to `10^5 · 10^9 = 10^14`. **So every count must be 64-bit.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand first.

**Example 1:** Sample 1, coils `340 275 410 120`, `k = 9` → `113`.

**Why this example?** The answer, 113, is not a "nice" number, and it is close to where the count drops from 9 to 8. It also has a coil (120) that gives only 1 piece at the answer and none just a bit higher. It shows that a solution must find the exact last length, not something close.

**Example 2:** coils `2 3 4`, `k = 10` → `0`.

**Why this example?** The total length is 9 cm, less than 10. Not even 1 cm pieces are enough. This is the "no answer" case, and it checks that a solution can print 0 and does not pretend that 1 always works.

**Example 3:** coils `6 100`, `k = 2` → `50`.

**Why this example?** The answer is longer than the shortest coil. The coil of 6 is never used. Many people think "every coil must give a piece, so `x` is at most the shortest coil", and this example breaks that idea at once.

**Example 4:** coils `7 7 7 7 7`, `k = 6` → `3`.

**Why this example?** With `x = 7` each coil gives 1 piece, 5 in all. One more rope than coils means some coil must give 2 pieces, and since all coils are equal, every coil gives 2, so `x ≤ 3`. At `x = 4` the leftover 3 cm of each coil is wasted. Small numbers, but a clear picture of how scraps eat length.

Let's do Example 1 by hand the slow way: try lengths from the top and walk down.

- `x = 410`: only the coil of 410 gives a piece. 1 piece. Too few.
- `x = 340`: 340 gives 1, 410 gives 1. 2 pieces.
- `x = 205`: `1 + 1 + 2 + 0 = 4`.
- `x = 137`: `2 + 2 + 2 + 0 = 6`.
- `x = 127`: `2 + 2 + 3 + 0 = 7`.
- `x = 115`: `2 + 2 + 3 + 1 = 8`.
- `x = 114`: still 8.
- `x = 113`: `3 + 2 + 3 + 1 = 9`. **Enough.** The first length that works, walking down, is the largest that works.

That works, but we walked through almost 300 lengths. With coils up to `10^9` cm that walk would be up to `10^9` lengths, each with `10^5` divisions. We need a better way to find the "edge" between lengths that work and lengths that do not.

Observations:

- **The count only goes down as `x` grows.** For one coil, `L / x` with whole division never increases when `x` increases. A sum of such terms never increases either.
- **So the lengths that work form one block at the start:** `1, 2, ..., A` work, and `A + 1, A + 2, ...` do not. The answer is `A`, the edge of the block.
- **Checking one length is cheap:** `n` divisions and a sum, O(n).
- **Finding the edge of a yes/no block is binary search.** That is the whole idea of this chapter.

**A wrong turn first.** "Every coil gives at least 1 piece, so `x` is at most the shortest coil, and I will search in `1..min(L)`." On Example 3 the search runs in `1..6`. Length 6 gives `1 + 16 = 17` pieces, so it answers 6. **But this gives the wrong answer!** The answer is 50: the coil of 100 alone gives 2 pieces of 50, and the coil of 6 is simply not used. **Lesson: hi must be a length that is surely too long or surely the largest possible. Here it is the longest coil, because no piece can be longer than the coil it comes from.**

**A second wrong turn.** "The ropes share the total length, so `x = (L[1] + ... + L[n]) / k`." On Example 1 that is `1145 / 9 = 127`. **But this gives the wrong answer!** At 127 there are only 7 pieces. Each coil loses its own scrap, and scraps from different coils cannot be joined. **Lesson: the total length divided by `k` is an upper limit on the answer, never the answer itself. Count pieces coil by coil.**

### Brute force

The plain way tries lengths one by one. Start at `x = 1`, count the pieces, and keep going while the count is at least `k`. The last length that still worked is the answer. (Walking down from the longest coil, as we did by hand, is the same idea in the other direction.)

```
ans = 0
for x = 1, 2, 3, ...:
    cnt = L[1] / x + ... + L[n] / x
    if cnt < k: stop
    ans = x
print ans
```

It is correct: because the count only goes down, the first length that fails ends the block of lengths that work, and `ans` holds the last one before it. If `x = 1` already fails, `ans` stays 0.

How slow is it? It tries `A + 1` lengths, where `A` is the answer, and each try costs `n` divisions. With `n = 10^5` coils of about `10^6` cm and `k = 1`, the answer is about `10^6`, so the loop does about `10^6 · 10^5 = 10^11` divisions. Even at `10^9` simple steps per second that is about 100 seconds against a 1 second limit. With coils of `10^9` cm it is far worse.

Where is the waste? Almost every try is far from the edge. When `x = 1000` works, we already know that 1 to 999 work. Each try tells us about one length, when it could tell us about half of all the lengths left.

### Optimal

We turn the optimisation question into a decision question.

**The decision question:** "If every rope is `x` cm long, can Gopal cut at least `k` pieces?" We call it `ok(x)`. It is answered by counting:

```
pieces(x) = L[1] / x + L[2] / x + ... + L[n] / x      (whole division)
ok(x) = pieces(x) >= k
```

**Why the check is monotone.** Take any length `x` that works, and any shorter length `y < x`. Look at one coil. Every piece of length `x` cut from it can be shortened to a piece of length `y`, so the coil gives at least as many pieces of length `y` as of length `x`. Adding over all coils, `pieces(y) ≥ pieces(x) ≥ k`. **So if `x` works, every shorter length works too.** In the other direction: if `x` fails, every longer length fails. The line of lengths looks like this:

```
x:      1    2    3   ...   A   A+1  A+2  ...
ok(x):  yes  yes  yes ...  yes  no   no   ...
```

We want the **last yes**, so we use the "last true" form of our template.

**Choosing lo and hi.** `lo = 1`, because a length of 0 is not a length, and 1 cm is the shortest whole piece. `hi = max(L)`, the longest coil, because a piece longer than every coil cannot be cut at all, so every `x > max(L)` fails. We do not need anything bigger. And the answer can be equal to `max(L)`, when `k = 1`, so `hi` must not be smaller. We start `ans = 0`: if no `mid` ever works, the search ends with 0, which is exactly the "no length works" answer. No extra `if` is needed.

**The cap in the check.** The count at `x = 1` can be `10^14`, so it must be 64-bit. There is a second, simpler safety: we only want to know whether the count reaches `k`, so we stop adding as soon as it does. Then the count never goes above `k + 10^9`, and the loop often ends early. In C++ and Java this is a good habit for every check of this chapter: **count in 64 bits and return as soon as you know the answer.**

**C++.**

```cpp
long long piecesUpTo(const vector<long long>& L, long long x, long long k) {
    long long cnt = 0;
    for (long long len : L) {
        cnt += len / x;
        if (cnt >= k) return cnt;   // enough: stop counting
    }
    return cnt;
}

// in main: "last true", the largest x with piecesUpTo(x) >= k
long long lo = 1, hi = *max_element(L.begin(), L.end());
long long ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (piecesUpTo(L, mid, k) >= k) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

**Java.**

```java
static long piecesUpTo(long[] L, long x, long k) {
    long cnt = 0;
    for (long len : L) {
        cnt += len / x;
        if (cnt >= k) return cnt;   // enough: stop counting
    }
    return cnt;
}

// in main: "last true", the largest x with piecesUpTo(x) >= k
long lo = 1, hi = longest;
long ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (piecesUpTo(L, mid, k) >= k) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

This is the module's binary search template, unchanged: a closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and for "last true" the pair `ans = mid; lo = mid + 1`. When `mid` works, it is a candidate, and anything better is to its right. When it fails, everything from `mid` on fails, so the answer is to its left.

Let's walk Example 1, `L = 340 275 410 120`, `k = 9`:

| lo | hi | mid | pieces(mid) | works? | then |
|---|---|---|---|---|---|
| 1 | 410 | 205 | 4 | no | hi = 204 |
| 1 | 204 | 102 | 10 | yes | ans = 102, lo = 103 |
| 103 | 204 | 153 | 5 | no | hi = 152 |
| 103 | 152 | 127 | 7 | no | hi = 126 |
| 103 | 126 | 114 | 8 | no | hi = 113 |
| 103 | 113 | 108 | 9 | yes | ans = 108, lo = 109 |
| 109 | 113 | 111 | 9 | yes | ans = 111, lo = 112 |
| 112 | 113 | 112 | 9 | yes | ans = 112, lo = 113 |
| 113 | 113 | 113 | 9 | yes | ans = 113, lo = 114 |

Now `lo = 114 > hi = 113`, so the loop stops with `ans = 113`. **9 checks instead of almost 300.** Notice the last 4 checks all say yes with exactly 9 pieces: the search keeps pushing right because a yes is never the end, only a candidate.

And Example 2, `L = 2 3 4`, `k = 10`: `hi = 4`. `mid = 2` gives `1 + 1 + 2 = 4`, no, `hi = 1`. `mid = 1` gives 9, no, `hi = 0`. The loop stops and `ans` is still 0. The "impossible" case falls out of the template by itself.

Example 3, `L = 6 100`, `k = 2`: `hi = 100`. `mid = 50` gives `0 + 2 = 2`, yes. Then the search tries `75` (1 piece, no), `62`, `56`, `53`, `51` (all 1 piece, no), and ends at 50. The coil of 6 gives 0 pieces at every one of these lengths, and that is fine.

**The cap at work.** Look at the check for `mid = 102` in Example 1 with the cap. The coil of 340 gives 3, the running count is 3. The coil of 275 gives 2, the count is 5. The coil of 410 gives 4, the count is 9, which is already `k`. The function returns at once and never looks at the coil of 120. On big tests this matters more than it seems: when `mid` is small, the first few coils already give `k` pieces, and the check ends after a handful of divisions instead of `10^5`.

**What the count looks like.** It helps to draw `pieces(x)` for one coil. The coil of 340 gives 3 pieces for `x` from 86 to 113, 2 pieces for `x` from 114 to 170, 1 piece for `x` from 171 to 340, and 0 after that. It is a staircase that only steps down. The sum over 4 coils is again a staircase that only steps down, with more steps. The answer is the right end of the last step that is still at height `k` or more. Binary search does not need to know where the steps are; it only needs the staircase to never go up.

**Why is the answer correct?** The template keeps one promise all the time: every length below `lo` that we checked and found working is at most `ans`, and every length above `hi` fails. At the start the promise is true, since nothing is checked and every length above `max(L)` fails. Each step keeps it: a yes at `mid` makes `ans = mid` and moves `lo` past it; a no at `mid` means everything from `mid` up fails (monotone!), so `hi = mid - 1` is safe. When `lo > hi`, every length is decided, and `ans` is the last yes.

**Complexity, the chapter's way.** The cost is **log(range) × check**. The range is `1..max(L)`, at most `10^9` lengths, so the search does at most about 30 checks, because `2^30` is just over `10^9`. Each check is O(n). In all, about `30 · 10^5 = 3 · 10^6` divisions, against `10^11` for the brute force.

> **Note:** Some books write this search with a half-open range, `while (lo < hi)` and `mid = lo + (hi - lo + 1) / 2`, to find the last true without an `ans` variable. It works, but the `+ 1` is easy to forget, and then the loop never ends. In this module we keep one template, the closed range with `ans`, for every problem.

## Writing The Solution

The code is short once the decision is clear. Sanity checks first:

- Is the check "at least `k`", `>=`, not "more than `k`"? Exactly `k` pieces is enough.
- Is `lo = 1`, so that `mid` is never 0 and we never divide by 0?
- Is `hi` the **longest** coil, not the shortest one, and not the total length divided by `k`?
- Does `ans` start at 0, so the impossible case prints 0?
- Are `k`, the count and the lengths 64-bit (`long long`, `long`)?
- Does the count stop as soon as it reaches `k`?
- Is the input read fast? There can be `10^5` numbers.

**About the cap and the type.** With 64 bits the cap is not strictly needed for safety here, because the full count is at most `10^14`. But it costs nothing, it often makes a check end after a few coils, and in other problems of this chapter the full count can pass even 64 bits. The habit is worth more than the saving.

**About Python and JavaScript.** Python integers never overflow, so the Python reference adds the whole sum with `sum(v // x for v in L)` and skips the cap. JavaScript numbers are 64-bit floats that hold whole numbers exactly up to about `9 · 10^15`. Our counts stay below `10^14 + 10^9`, so plain numbers with `Math.floor` are exact.

**Test it against the brute force.** Before trusting the search, run a small stress test: a script makes random inputs with 1 to 10 coils of length up to 50 and a random `k`, runs the fast solution and the brute force, and stops at the first difference. Such a loop finds `hi = min(L)` within a few tries, because random coils often have one short coil. It also finds `ans = 1` at the start as soon as it makes a `k` above the total length. It will not find the `int` count, because small inputs give small counts. That needs a test with big numbers on purpose.

**What overflow looks like.** One hidden test has 70000 coils of `10^9` cm and `k = 23333333310000`. The answer is 3. At `x = 3` the true count is exactly `23333333310000`, but an `int` count wraps around to `-1224009168`. The check says "too few" and the search moves left. At `x = 2` and `x = 1` the count wraps again (at `x = 2` to `311504896`), so every check says "too few" and the program prints 0. Nothing crashes and nothing warns, so the only defence is the right type from the start.

[[code-tabs]]

All 5 versions follow the same steps: read the coils, set `lo = 1`, `hi =` the longest coil, `ans = 0`, and run the "last true" search with an O(n) count. The C++, Java, C and JavaScript versions stop counting at `k`.

## Testing / Reflection

Let's run the code on Sample 1 and watch the open range shrink around the edge between 113 and 114.

[[visual:rope-length-dry-run]]

The 9 checks try 205, 102, 153, 127, 114, 108, 111, 112 and 113. The answers no, yes, no, no, no, yes, yes, yes, yes close the range from both sides, and the last yes is 113.

**Time complexity:** O(n · log(max L)). The search tries about `log2(10^9) ≈ 30` lengths, and each check is O(n). For `n = 10^5` that is about `3 · 10^6` simple steps.

**Space complexity:** O(n) for the coil lengths. The search itself uses a few variables.

Interesting observations:

- **The question changed shape.** "What is the largest `x`?" is hard to answer directly. "Does this `x` work?" is a simple count. Binary search on the answer is the bridge between them.
- **Monotone is the key word.** The search is only correct because shorter pieces never give fewer of them. Always say why in one sentence before you write the loop.
- **Unused coils are fine.** A coil shorter than `x` adds 0, and nothing breaks. That is why `hi` is the longest coil and not the shortest.
- **0 is a real answer.** The template with `ans = 0` gives it for free, without a special case before the search.
- **Scraps are lost per coil.** Total length divided by `k` is only an upper limit.

How we tested it:

- The brute force, walking down from the longest coil, checked every small test.
- Coils whose total is below `k` (and one with `k = 10^14`) check the answer 0.
- `k` equal to the total length checks that 1 cm is the answer.
- `k = 1` checks that the answer can be the longest coil, up to `10^9`.
- Short useless coils next to long ones catch `hi = min(L)`.
- 70000 coils of about `10^9` cm with `k` near `2 · 10^13` push the count past `2^31 - 1` and catch an `int` count.
- 10^5 coils with answers from `2 · 10^5` up to `10^6`, and 70000 coils with answers up to `4 · 10^7`, catch trying every length.

Common mistakes:

- Searching only up to the shortest coil.
- Starting `ans` at 1, so the impossible case prints 1.
- Counting pieces in a 32-bit `int`, or reading `k` into an `int`.
- Using `> k` instead of `>= k` in the check.
- Starting `lo` at 0, so the first `mid` near the end can be 0 and the code divides by 0.
- Writing the "first true" update (`hi = mid - 1` after a yes) for a "last true" question.

Related problems in this chapter: `ration-packet-size` (the same counting check, but searching for the smallest size that keeps the count small enough, a "first true"), `chapter-split-for-k-readers` (minimise the largest block, with a greedy check) and `stall-spacing-for-cows` (maximise the smallest gap, another "last true").

Interview follow-ups:

- **What if the length may be any real number, not only whole centimetres?** Binary search on real numbers: run a fixed number of steps, say 100, with `mid = (lo + hi) / 2`, and print with the precision asked. The check is the same with `floor(L[i] / x)`.
- **What if each rope must come from a different coil?** Then each coil gives at most 1 piece, so the answer is the `k`-th longest coil. Sorting is enough, no binary search.
- **What if Gopal needs ropes of 2 different lengths?** Then one number `x` no longer describes a choice, and the problem becomes much harder. Ask for the exact rules before you start.
- **What if Gopal asks the other way round: how many ropes of a fixed length `x` can he get?** That is `pieces(x)` itself, one O(n) count. The check of a binary search on the answer is often a useful small problem on its own.
- **Can the search range be tighter?** Yes: `hi = min(max(L), total / k)` also works, since the total length divided by `k` is an upper limit. It saves a few steps, but `max(L)` is easier to prove.

**Revision card:** decision `L[1] / x + ... + L[n] / x >= k`; monotone because shorter pieces never give fewer; "last true" on `1..max(L)` with `ans = 0` at the start; 64-bit count with a cap at `k`; O(n · log(max L)).

**When a question asks for the largest value that still works, stop searching for the value and start asking whether a value works: if the answer to that question flips only once, binary search finds the flip.**
