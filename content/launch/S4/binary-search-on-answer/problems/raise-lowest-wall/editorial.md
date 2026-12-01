## Problem

**Given the heights `h[1..n]` of the sections of a bandh and `B` sandbags, where one bag adds one layer to one section, find the largest height `x` such that every section can be made at least `x` high with at most `B` bags. Sections cannot be lowered, and bags may be left over.**

```
Input:
5 60
4 7 2 9 30

Output:
20
```

To lift the 4 low sections to 20 layers takes `16 + 13 + 18 + 11 = 58` bags, and the section of 30 needs none. Height 21 would take `17 + 14 + 19 + 12 = 62` bags, 2 more than there are.

## Understand The Problem

Let's think like the people on the bandh. The river does not care about the average height. It comes over at the **lowest** point. So all that matters is the lowest section after the bags are placed, and we want it as high as possible. This is the pattern **"maximise the minimum"** from the lesson.

Where should the bags go? Always on the low sections. A bag on the section of 30 in Sample 1 changes nothing, because that section is already far above the others. If we decide on a target height `x`, the plan is forced: every section below `x` gets exactly `x - h[i]` bags, and every section at `x` or above gets none. The plan works if the total is at most `B`.

Here is Sample 1 for a few targets:

| x | 4 | 7 | 2 | 9 | 30 | bags needed | fits in 60? |
|---|---|---|---|---|---|---|---|
| 9 | 5 | 2 | 7 | 0 | 0 | 14 | yes |
| 18 | 14 | 11 | 16 | 9 | 0 | 50 | yes |
| 20 | 16 | 13 | 18 | 11 | 0 | 58 | yes |
| 21 | 17 | 14 | 19 | 12 | 0 | 62 | no |

The column of 30 stays 0 in every row: a tall section is never touched, and it cannot give its height to the others.

> **Note:** Bags may be left over. In Sample 1 the answer uses 58 of the 60 bags. The last 2 bags could go anywhere, but they cannot lift all 4 low sections by one more layer, and lifting only some of them does not raise the lowest one.

The shape of the solution, before we know it:

```
read n, B and h[1..n] -> find the largest x with bagsNeeded(x) <= B -> print x
```

### Questions about the input

- How many sections? **From 1 to 10^5.**
- How high is a section? **From 1 to 10^9 layers.**
- How many bags? **From 0 to 10^18.** `B` needs a 64-bit type to be read at all.
- Can sections have the same height? **Yes.** Equal low sections all need bags together.
- Are the heights sorted? **No,** and the check does not need them sorted.
- Must every bag be used? **No.** Bags may be left over, so the question is "at most `B` bags", never "exactly `B`".
- Can a bag be split between sections? **No.** One bag adds one whole layer to one section.

### Questions about the output

- What is printed? **1 number,** the height of the lowest section.
- What is the smallest possible answer? **`min(h)`,** when there are no bags, or too few to lift all the lowest sections together.
- What is the largest? With 1 section of `10^9` and `B = 10^18`, every bag goes on it: `10^18 + 10^9`. **The answer needs 64 bits.**
- How big can the bag count in the check get? At a target near `10^18`, every section needs about `10^18` bags, and `10^5` of them add up to about `10^23`. **That does not fit even in 64 bits,** so the check must stop early.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** Sample 1, heights `4 7 2 9 30`, `B = 60` → `20`.

**Why this example?** It has a tall section, 30, that is never touched. Any idea that spreads the bags "fairly" over all sections, or averages all heights, goes wrong here. It also uses 58 of 60 bags, so the answer is not where the bags run out exactly.

**Example 2:** heights `3 5 4`, `B = 9` → `7`.

**Why this example?** The answer is above the tallest section. With 9 bags all 3 sections can pass 5. A solution that searches only up to the tallest section cuts the answer off at 5.

**Example 3:** heights `1 1000000000`, `B = 10^18` → `500000000500000000`.

**Why this example?** Huge numbers. The answer, the bag counts and `B` all need 64 bits, and a target of about `10^18` makes careless sums overflow. The first section needs about `5 · 10^17` bags, and so does the second.

**Example 4:** heights `5 5 5`, `B = 2` → `5`.

**Why this example?** 2 bags can lift 2 sections, but the third one stays at 5, so the lowest section does not change. Equal heights need bags together, and a "partial" lift is worth nothing.

Let's work Example 1 by hand, raising the target step by step.

- `x = 2`: nothing is below 2, 0 bags.
- `x = 4`: only the section of 2 needs 2 bags.
- `x = 7`: `3 + 0 + 5 = 8` bags (sections of 4 and 2).
- `x = 9`: `5 + 2 + 7 + 0 = 14`.
- `x = 18`: `14 + 11 + 16 + 9 = 50`.
- `x = 20`: `16 + 13 + 18 + 11 = 58`. Fits.
- `x = 21`: `62`. Too many. So the answer is 20.

Above 9, each step of `x` costs 4 more bags, because 4 sections are below the target. Above 30 it would cost 5 per step. The cost per step grows as more sections fall below the target, but the total never goes down.

Observations:

- **The needed bags only grow with `x`.** For one section, `max(0, x - h[i])` never decreases when `x` grows. The sum never decreases either.
- **So the heights that can be reached form one block:** `min(h), min(h) + 1, ..., A` work, and `A + 1, ...` do not. The answer is `A`.
- **Checking one target is easy:** `n` subtractions and a sum, O(n).
- **The range is huge:** up to `10^18` targets, but only about 60 binary search steps.

**A wrong turn first.** "In the end all sections are level, so the answer is `(h[1] + ... + h[n] + B) / n`." For Sample 1 that is `(52 + 60) / 5 = 22`. **But this gives the wrong answer!** Height 22 needs `18 + 15 + 20 + 13 = 66` bags, more than 60. The section of 30 does not come down to 22, so its 8 extra layers are counted in the average but help nobody. **Lesson: the average is right only if every section ends at the same level. A tall section keeps its height, so count the bags section by section.**

**A second wrong turn.** "The lowest section can never get higher than the tallest one, so `hi = max(h)`." On Example 2 the search runs in `3..5` and answers 5. **But this gives the wrong answer!** The answer is 7: with 9 bags every section passes the tallest one. **Lesson: `hi` must surely be out of reach or surely be the best possible. Here that is `min(h) + B`: the lowest section needs `x - min(h)` bags by itself, so no `x` above `min(h) + B` can work.**

### Brute force

The story suggests a greedy: put the bags on one at a time, each on the section that is lowest right now. A min-heap gives the lowest section in `O(log n)`.

```
heap = all heights
repeat B times:
    v = pop the lowest
    push v + 1
print the lowest in the heap
```

It is correct: a bag on a section that is not the lowest cannot raise the minimum, and the lowest one needs the bag first. A short exchange argument makes this exact. Take any best placement of the bags. If it ever puts a bag on a section that is not among the lowest at that moment, move that bag to a lowest section instead: the lowest section rises or stays, and no section that decides the answer gets lower. Repeating the move turns any best placement into the greedy one, so the greedy is also best. But it does `B` heap steps, and `B` can be `10^18`. Even `10^9` bags would take many seconds.

Another brute force tries targets `x = min(h), min(h) + 1, ...` and computes the bags each time, stopping at the first one that does not fit. That is `O((answer - min(h)) · n)`. In one of our tests the answer is about `10^13`, with 10^5 sections: about `10^18` steps, far beyond any time limit.

Where is the waste? The heap walks one bag at a time, and the scan walks one layer at a time. But "how many bags for target `x`" can be computed for **any** `x` in O(n). We only need to ask the right targets.

### Optimal

Turn the question into a decision.

**The decision question:** "Can every section be at least `x` high with at most `B` bags?"

```
bagsNeeded(x) = sum of max(0, x - h[i]) over all sections
ok(x) = bagsNeeded(x) <= B
```

**Why the check is monotone.** Take a target `x` that works and a lower target `y < x`. Every section needs at most as many bags for `y` as for `x`: if it needed `x - h[i]` bags, now it needs `y - h[i]` or 0. So `bagsNeeded(y) ≤ bagsNeeded(x) ≤ B`. **If `x` works, every lower target works**, and if `x` fails, every higher target fails:

```
x:      min(h)  ...   A    A+1  ...  min(h)+B+1
ok(x):  yes     ...  yes   no   ...  no
```

We want the **last yes**: the "last true" form of our template.

**Choosing lo and hi.** `lo = min(h)`: with 0 bags every section is already at least `min(h)`, so this target always works. `hi = min(h) + B`: to reach target `x`, the lowest section alone needs `x - min(h)` bags, so any `x > min(h) + B` surely fails. And `hi` can be the answer, when there is only 1 section, so it must be in the range. Both fit in 64 bits: `hi ≤ 10^9 + 10^18`. We start `ans = lo`, since `lo` always works.

**The cap in the check.** This is the problem where the cap is not a habit but a must. At `mid` near `5 · 10^17` (the first probe when `B = 10^18`), each low section needs about `5 · 10^17` bags, and 19 such sections already pass `2^63 - 1 ≈ 9.2 · 10^18`. So the check stops adding **as soon as the total passes `B`**: at that point we know the answer is "no". The total is then at most `B` plus one term, below `10^18 + 10^18 + 10^9`, which is safe.

**C++.**

```cpp
long long bagsNeededUpTo(const vector<long long>& h, long long x, long long B) {
    long long need = 0;
    for (long long v : h) {
        if (v < x) {
            need += x - v;
            if (need > B) return need;   // already too many: stop
        }
    }
    return need;
}

// in main: "last true", the largest x with bagsNeededUpTo(x) <= B
long long low = *min_element(h.begin(), h.end());
long long lo = low, hi = low + B;
long long ans = low;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (bagsNeededUpTo(h, mid, B) <= B) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

**Java.**

```java
static long bagsNeededUpTo(long[] h, long x, long B) {
    long need = 0;
    for (long v : h) {
        if (v < x) {
            need += x - v;
            if (need > B) return need;   // already too many: stop
        }
    }
    return need;
}

// in main: "last true", the largest x with bagsNeededUpTo(x) <= B
long lo = low, hi = low + B;
long ans = low;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (bagsNeededUpTo(h, mid, B) <= B) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

The template is the module's: a closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and for "last true" `ans = mid; lo = mid + 1`. Here `lo + hi` could reach about `2 · 10^18`, which still fits in 64 bits, but `lo + (hi - lo) / 2` never even comes close to the limit.

Let's walk Example 1, `h = 4 7 2 9 30`, `B = 60`, so `lo = 2` and `hi = 62`:

| lo | hi | mid | bags needed | fits? | then |
|---|---|---|---|---|---|
| 2 | 62 | 32 | 108 | no | hi = 31 |
| 2 | 31 | 16 | 42 | yes | ans = 16, lo = 17 |
| 17 | 31 | 24 | 74 | no | hi = 23 |
| 17 | 23 | 20 | 58 | yes | ans = 20, lo = 21 |
| 21 | 23 | 22 | 66 | no | hi = 21 |
| 21 | 21 | 21 | 62 | no | hi = 20 |

Now `lo = 21 > hi = 20`, and the loop stops with `ans = 20`. **6 checks.** At `mid = 32` even the section of 30 needs 2 bags: `28 + 25 + 30 + 23 + 2 = 108`. With the cap, the check at 32 stops after the third section, when the total `28 + 25 + 30 = 83` passes 60.

Example 2, `h = 3 5 4`, `B = 9`: `lo = 3`, `hi = 12`. `mid = 7` needs `4 + 2 + 3 = 9`, yes, `lo = 8`. `mid = 10` needs 18, no. `mid = 8` needs 12, no, and the loop ends with 7, above the tallest section, as it should.

Example 3 shows the big numbers. `lo = 1` and `hi = 1 + 10^18`. The first `mid` is `500000000000000001`, which needs `500000000000000000 + 499999999000000001 = 999999999000000001` bags: just under `10^18`, so it fits, and `lo` jumps past the middle. The next `mid` is `750000000000000001` and needs `1499999999000000001` bags, more than `B`, so `hi` comes down. Each probe halves a range of `10^18`, and after about 60 of them the range is a single height: `500000000500000000`. Every number in this run is above `2^31`, and the bag counts reach about `1.5 · 10^18`, a sixth of the 64-bit limit. With 2 sections that is still safe; with 20 sections it would not be, which is exactly what the cap is for.

**Which form of the template?** Write the yes/no line before the loop, as we did above. If the yeses come first and the noes after, the answer is the **last** yes: "last true", `ans = mid; lo = mid + 1`. That is the shape of every "maximise the minimum" problem: a higher goal is harder. If the noes come first, as in "minimise the maximum" problems (the smallest capacity, the smallest time), the answer is the **first** yes: `ans = mid; hi = mid - 1`. Mixing the two up does not crash; it quietly returns the wrong end of the block, often `lo` or `hi` itself.

**Why is the answer correct?** The template keeps one promise: `ans` is a target that works, every target below `lo` is at most `ans` or works, and every target above `hi` fails. At the start `ans = lo = min(h)` works and everything above `min(h) + B` fails. A yes at `mid` makes `ans = mid` and moves `lo` past it. A no at `mid` means every target from `mid` up fails (monotone!), so `hi = mid - 1` is safe. When `lo > hi`, `ans` is the last target that works.

**What the cost looks like.** Draw `bagsNeeded(x)` against `x`. Below `min(h)` it is 0. Then it rises in straight pieces: with `c` sections below the target, each step of `x` costs `c` more bags. At every height of a section the slope grows by 1. It is a line that bends upward but never goes down. The answer is the last `x` where this line is still at most `B`. In Sample 1 the slope is 4 from 9 to 30, and `14 + 4 · 11 = 58` at `x = 20`.

**Complexity, the chapter's way.** **log(range) × check.** The range has `B + 1` targets, at most about `10^18`, so about 60 checks. Each check is O(n). In all about `60 · 10^5 = 6 · 10^6` steps.

> **Note:** The same search is often written half-open, `while (lo < hi)` with `mid = lo + (hi - lo + 1) / 2` so that `lo = mid` cannot loop forever. It is correct, but the `+ 1` is a trap, and this module uses one template everywhere: the closed range with `ans`.

## Writing The Solution

Sanity checks before the code:

- Is the check `need <= B`, not `need < B`? Using exactly `B` bags is allowed.
- Do sections at or above the target add 0, not a negative number?
- Is `lo = min(h)` and `hi = min(h) + B`, not `max(h)`?
- Is `ans` started at `min(h)`, which always works?
- Are `B`, the heights, `lo`, `hi`, `mid` and the total 64-bit?
- Does the total stop as soon as it passes `B`?

**About JavaScript.** Targets and bag counts go up to about `10^18`, far past `2^53`, so the JavaScript reference keeps everything as `BigInt`. It is slower than plain numbers, but 60 checks of `10^5` steps still run well inside the limit.

**About Python.** Python integers do not overflow, so the reference adds the whole sum with `sum(x - v for v in h if v < x)` and needs no cap. Leaving out sections at or above `x` in the `if` is the same as `max(0, x - v)`.

**Test it against the brute force.** Our brute force does not use binary search at all: it sorts the heights and fills them like water, from the lowest up, lifting the `c` lowest sections together to the next height while the bags last, then spreading the rest evenly. Because it is a different method, a stress test against it is strong: random inputs with up to 10 sections and up to 100 bags find the average formula and `hi = max(h)` within a few tries. They will not find the overflow, which needs `B` near `10^18`; that is why the hidden tests have such cases.

**What overflow looks like.** In one hidden test there are 10^5 sections with heights up to `10^6` and `B = 10^18`. The right answer is `10000000501689`. A Java version that adds every `x - h[i]` without the cap prints `871065255161066717`. At the first probes, near `5 · 10^17`, the true total is about `5 · 10^22`, which wraps around 2^64, comes out negative or small, and the check says "fits". The search then climbs to a target that no budget could reach.

**Two quick checks on any answer.** After the search, two facts must hold, and a test harness can assert them on every random input. First, `bagsNeeded(ans) ≤ B` and `bagsNeeded(ans + 1) > B`: the answer fits, and one layer more does not. Second, `min(h) ≤ ans ≤ (h[1] + ... + h[n] + B) / n`. The average from the first wrong turn is not the answer, but it is a true upper limit: if every section is at least `ans`, the total height is at least `n · ans`, and the total height is at most the old total plus `B`. When a solution breaks one of these facts on some input, you have found a bug and a small failing case at the same time.

[[code-tabs]]

All 5 versions do the same: read the heights, find the lowest, search `min(h)..min(h) + B` with "last true", and count the bags in O(n) with a total that stops as soon as it passes `B`.

## Testing / Reflection

Let's run the code on Sample 1 and watch the range of heights close in on 20.

[[visual:bandh-level-dry-run]]

The 6 checks try 32, 16, 24, 20, 22 and 21. Heights 16 and 20 fit in 60 bags; 32, 24, 22 and 21 do not. The last height that fits is 20.

**Time complexity:** O(n · log B). The search tries about `log2(10^18) ≈ 60` targets, and each check is O(n). For `n = 10^5` that is about `6 · 10^6` simple steps.

**Space complexity:** O(n) for the heights.

Interesting observations:

- **Maximise the minimum = last true.** "The lowest section should be as high as possible" becomes "can every section reach `x`?", and that question is yes up to the answer.
- **The target decides the plan.** Once `x` is fixed, there is nothing to choose: each section below `x` gets exactly `x - h[i]`. That is why the check is a simple sum and not a search of its own.
- **Tall sections are free.** They add 0 to the cost, and they cannot help the others. The average formula forgets that.
- **hi from the weakest point.** The lowest section alone limits the answer to `min(h) + B`.
- **Here the cap is a must.** A sum of `10^5` terms of `10^18` cannot be stored in 64 bits, so the check must stop as soon as the answer is known.

How we tested it:

- The water-filling brute force checked every small test.
- `B = 0` checks that the answer is `min(h)`, also when the lowest height appears twice.
- Equal heights with `n` bags, and with `n - 1` bags, check that a partial lift is worth nothing.
- Low sections next to very tall ones catch the average formula.
- Enough bags to pass the tallest section catch `hi = max(h)`.
- `B` near `10^18` with 10^5 low sections catches a sum without a cap.
- 1 section with `B = 10^18` gives the largest answer, `10^18 + 10^9`.
- 10^5 sections with `B` from `5 · 10^9` up catch placing the bags one at a time.

Common mistakes:

- Taking the average `(sum + B) / n`.
- Searching only up to the tallest section.
- Adding `x - h[i]` also for sections above `x`, which subtracts bags.
- Summing without a cap, or in a 32-bit type.
- Using `need < B`, which wastes the last bag.

Related problems in this chapter: `stall-spacing-for-cows` (another "maximise the minimum", with a greedy placing check), `raise-the-middle-marks` (the same kind of budget check, but only the upper half of the marks has to reach `x`) and `level-the-grain-sacks` (moving weight between sacks instead of adding it, to minimise the largest one).

Interview follow-ups:

- **Can it be done without binary search?** Yes: sort the heights and fill them like water from the bottom, as our brute force does, in O(n log n). Binary search on the answer is easier to get right and works even when the check is not this simple.
- **What if one bag adds `w` layers instead of 1?** Then section `i` needs `ceil((x - h[i]) / w)` bags. The check is still monotone in `x`, so the same search works.
- **What if each section has its own price per bag?** The cost of target `x` becomes the sum of `price[i] · max(0, x - h[i])`. Still monotone, still a binary search, and the cap matters even more.
- **What if bags can only go on `k` chosen sections?** Then the lowest of the other sections caps the answer. Ask how the sections are chosen; the problem changes.
- **What if we also want the fewest bags that reach the best height?** That is just `bagsNeeded(answer)`, one more O(n) pass after the search.

**Revision card:** decision `sum of max(0, x - h[i]) <= B`; monotone because a higher target never needs fewer bags; "last true" on `min(h)..min(h) + B` with `ans = min(h)` at the start; 64-bit total that stops as soon as it passes `B`; about 60 checks of O(n).

**To maximise the weakest part, fix a level and ask what it costs to bring everything up to it: if the cost only grows with the level, binary search finds the highest level you can pay for.**
