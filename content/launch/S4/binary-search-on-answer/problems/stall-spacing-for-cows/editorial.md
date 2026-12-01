## Problem

**Given the marks `x[1..n]` of `n` stalls (in any order, repeats allowed) and `c` cows, put each cow in her own stall so that the smallest distance between 2 cows is as large as possible. Print that smallest distance.**

```
Input:
6 3
10 3 25 14 1 20

Output:
11
```

Sorted, the marks are `1 3 10 14 20 25`. Cows at 1, 14 and 25 stand 13 and 11 metres apart, so the 2 closest cows are 11 metres apart. No placement does better: for 12 we would need cows at 1, 13 and 25, and there is no stall at 13.

## Understand The Problem

Let's not jump to code. This is the first problem of the chapter where the answer is a **largest smallest** value, and the words are easy to mix up. So let's take the statement apart.

- We **choose** `c` stalls out of `n`, 1 cow per stall.
- For a choice, look at every pair of cows and their distance. The **smallest** of those distances is how "safe" the choice is: the closest pair is the one that kicks.
- Among all choices, we want the one whose smallest distance is the **largest**. We print that number, not the choice.

Where does the closest pair of a choice sit? Put the chosen marks in sorted order. The closest 2 cows are always **neighbours in that order**: a cow further away is behind a neighbour, so her distance is at least the neighbour's. So the smallest distance of a choice is simply the smallest gap between neighbouring chosen marks. That turns the whole problem into a line picture: pick `c` points on a line and make the shortest gap between neighbouring picked points as long as possible.

The shape of the solution, before we know it:

```
read n, c and the marks -> sort the marks -> find the best smallest gap -> print 1 number
```

> **Note:** In an interview, say the problem back in your own words before solving it: "I pick c of the points; the score is the shortest gap between neighbouring picked points; I want the highest score." The interviewer either nods or corrects you, and both save time.

### Questions about the input

- How many stalls? **From 2 to 5 · 10^4.**
- How many cows? **From 2 to `n`.** There is never a single cow, so there is always at least 1 gap. And there are never more cows than stalls.
- Are the marks sorted? **No.** They come in any order, so we sort them ourselves.
- Can 2 stalls share a mark? **Yes.** Stalls face each other across the drain. Their distance is 0.
- How big is a mark? **From 0 to 10^9.** A difference of 2 marks is at most 10^9, which fits in an `int`, but we keep marks and distances in `long long` / `long` anyway, so nothing breaks when the limits grow.

### Questions about the output

- What exactly is printed? **1 integer, the best smallest distance.** Not the stalls.
- Can it be 0? **Yes.** With 3 cows and only 2 different marks, 2 cows must share a mark, and every choice has a smallest distance of 0.
- Is there always an answer? **Yes.** `c ≤ n`, so the cows always fit somewhere.
- How big can it be? **At most 10^9,** when 2 cows go to marks 0 and 10^9.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few examples by hand.

**Example 1:** Sample 1, marks `10 3 25 14 1 20`, `c = 3` → `11`.

**Why this example?** It is unsorted, the best choice uses both ends but not the stalls next to them, and the answer 11 is not any single neighbour gap of the sorted list (the neighbour gaps are 2, 7, 4, 6, 5). It shows that the answer is a gap between chosen stalls, which can jump over stalls.

**Example 2:** Sample 2, marks `7 7 7 2`, `c = 3` → `0`.

**Why this example?** Repeated marks. Only 2 different places exist for 3 cows, so the answer is 0. Our search must allow `d = 0`, and our check must count 2 stalls at the same mark as 2 stalls.

**Example 3:** marks `1000 750 0 500 250`, `c = 3` → `500`.

**Why this example?** The stalls are evenly spaced, and the best choice, 0, 500 and 1000, splits the whole shed into `c - 1 = 2` equal gaps. The answer is exactly `(largest - smallest) / (c - 1)`. Any upper bound smaller than that loses the answer.

**Example 4:** marks `102 1 101 3 100 2`, `c = 4` → `2`.

**Why this example?** 2 tight groups far apart. With 2 cows the answer would be 101, but 4 cows force 2 cows into the same group, and inside a group the best is 2 (marks 1 and 3, or 100 and 102). The big empty middle helps only once.

Let's start from the left and do Example 1 by hand. First sort: `1 3 10 14 20 25`. Now, how would a person place 3 cows? A natural way is: put the first cow at the far left, because a cow at the edge has neighbours on 1 side only and wastes no room. Then move right and put the next cow as early as we dare.

But "as early as we dare" depends on a distance we have not chosen. So let's pick a distance and test it.

- **Try 10.** Cow 1 at 1. The next stall at least 10 after 1 is at 11 or more: 14. Cow 2 at 14. The next at least 10 after 14 is 24 or more: 25. Cow 3 at 25. All 3 fit, so 10 is **possible**.
- **Try 12.** Cow 1 at 1. At least 13: 14. Cow 2 at 14. At least 26: none. Only 2 cows fit, so 12 is **not possible** this way.
- **Try 11.** Cow 1 at 1, cow 2 at 14 (13 ≥ 11), cow 3 at 25 (11 ≥ 11). Possible.

So the answer is 11, if we trust that "not possible this way" means "not possible at all". We will prove that below.

Observations:

- **The closest pair is a pair of neighbours** in sorted order, so sorting comes first.
- **Checking 1 distance is easy.** "Can the cows stand at least `d` apart?" has a quick yes/no answer by walking left to right.
- **Finding the best distance directly is hard.** There are `C(n, c)` choices, a giant number.
- **The yes/no answers line up.** If the cows can stand 11 apart, they can certainly stand 10 apart: the same placement works. So the answers look like `yes yes ... yes no no ... no`.

That last point is the whole chapter. **The question "what is the largest `d`?" becomes the question "is `d` possible?", asked about 30 times by binary search.**

**A wrong turn first.** A tempting shortcut: "spread the cows evenly. Aim for equal gaps over the whole shed and take the stall nearest to each ideal spot." On Example 1 the shed is 24 long, the ideal spots for 3 cows are 1, 13 and 25, and the nearest stalls are 1, 14 and 25: gaps 13 and 11, answer 11. Correct here! Now take the marks `0 6 7 9 12` with 4 cows. The span is 12, so the ideal spots are 0, 4, 8 and 12. The nearest stalls are 0, then 6 (nearest to 4), then 7 or 9 (both 1 away from 8; say we take the left one, 7), then 12. The cows stand at 0, 6, 7, 12, and the smallest gap is 1. **But this gives the wrong answer!** Cows at 0, 6, 9 and 12 have gaps 6, 3 and 3, so the answer is 3. Rounding to the nearest stall looks at each cow alone, while a good placement is about how the gaps share the room. Even breaking the tie the other way only saves this one input; the method has no proof behind it. **Lesson: when the answer is "the best value of something", a rounding guess is not a method. Turn it into a yes/no question you can check exactly.**

### Brute force

The plainest correct method follows the observations, without the binary search: try every distance from small to large and stop at the first one that does not work.

```
sort x
d = 0
while check(d + 1): d = d + 1
print d
```

`check(d)` is the left-to-right walk: it counts how many cows fit with gaps at least `d`. Each check is O(n).

How slow is it? The answer can be close to 10^9, for example 2 cows at marks 0 and 10^9. Then the loop runs 10^9 times, and each run walks up to `5 · 10^4` stalls: about `5 · 10^13` steps. Even a smart early exit cannot save it; 10^9 loop turns alone are already over a second. On our tests this version runs out of time on every large test where the answer is big.

A different brute force, which does not trust the greedy at all, tries every set of `c` stalls: `C(n, c)` sets. For `n = 30` and `c = 10` that is already 30 million sets. Our test checker uses a small table instead (best smallest gap with `k` cows, the last one in stall `i`), which is O(n² · c), exact, and fine for 60 stalls. It confirms the greedy on every small test.

Where is the waste in the first brute force? It asks "is `d` possible?" for every `d` one by one, even though the answers are sorted: a run of yes, then a run of no. Finding where a sorted run of answers flips is exactly what binary search does.

### Optimal

**Step 1: the decision question.** For a distance `d`, define

```
can(d) = "c cows can stand in c different stalls with every 2 cows at least d apart"
```

We want the **largest** `d` with `can(d)` true.

**Step 2: monotonicity, in plain words.** If the cows can stand at least `d` apart, then the very same placement also has every 2 cows at least `d - 1` apart. So `can(d)` true means `can(d - 1)` true, and by repeating, every smaller `d` is true. Turned around: if `d` fails, every bigger `d` fails. The answers over `d = 0, 1, 2, ...` are `true ... true false ... false`, with exactly 1 switch. Our answer is the **last true**.

**Step 3: the check, as a greedy.** Sort the marks. Put cow 1 in the first stall. Walk right; whenever a stall is at least `d` from the last cow, put the next cow there. Count the cows. `can(d)` is "count ≥ c".

Why is the greedy right? It can only be too pessimistic, so we must show: if **any** placement works for `d`, the greedy also fits `c` cows. Take a working placement, its cows at sorted marks `p1 ≤ p2 ≤ ... ≤ pc`, and the greedy cows at `g1 ≤ g2 ≤ ...`. The greedy starts at the very first stall, so `g1 ≤ p1`. Suppose `g_k ≤ p_k`. The stall `p_{k+1}` is at least `d` after `p_k`, so it is at least `d` after `g_k` too. So when the greedy looks for its next stall, `p_{k+1}` is a candidate, and the greedy takes the **first** candidate: `g_{k+1} ≤ p_{k+1}`. By this step-by-step argument the greedy cow `k` is never to the right of cow `k` of the working placement, so the greedy places at least `c` cows. Being early never hurts, because it leaves more room on the right.

Repeated marks need no special case. 2 stalls at the same mark are 2 entries in the sorted list. For `d = 0` the gap `0 ≥ 0` holds, so the greedy puts a cow in each, and `can(0)` is always true. For `d ≥ 1` the second stall at a mark is skipped, which is right.

**Step 4: lo and hi.**

- `lo = 0`. `can(0)` is always true, because any `c` different stalls work when the distance may be 0. So the answer is at least 0, and the search always has an answer to return.
- `hi = (x[n-1] - x[0]) / (c - 1)` after sorting, with integer division. Why? The `c` cows have `c - 1` gaps between neighbours, and these gaps add up to at most the whole span `x[n-1] - x[0]`. If every gap were more than `span / (c - 1)`, their total would be more than the span. So the smallest gap is at most `span / (c - 1)`, and since it is a whole number, at most the integer division. On Example 3 this is `1000 / 2 = 500`, the answer itself: hi is not just safe, it is tight.

A looser `hi`, like `10^9`, would also work; it only adds a check or 2. A **tighter** wrong `hi`, like `span / c`, would not: on Example 3 it is `333`, and the answer 500 is never tried.

**Step 5: the template.** The module's single binary-search template, "last true" form:

```
lo = 0, hi = span / (c - 1), ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= c: ans = mid; lo = mid + 1
    else:               hi = mid - 1
print ans
```

Let's walk Example 1. The sorted marks are `1 3 10 14 20 25`, span 24, `hi = 24 / 2 = 12`.

| lo | hi | mid | greedy cows | count ≥ 3? | then |
|---|---|---|---|---|---|
| 0 | 12 | 6 | 1, 10, 20 | yes (3) | ans = 6, lo = 7 |
| 7 | 12 | 9 | 1, 10, 20 | yes (3) | ans = 9, lo = 10 |
| 10 | 12 | 11 | 1, 14, 25 | yes (3) | ans = 11, lo = 12 |
| 12 | 12 | 12 | 1, 14 | no (2) | hi = 11 |

Now `lo = 12 > hi = 11` and the loop stops with `ans = 11`. 4 checks instead of 12.

Notice the greedy cows for `d = 6`: 1, then the first stall at least 7, which is 10, then the first at least 16, which is 20. It stops at 3 cows and never looks at 25. **Stopping as soon as `c` cows fit** is a small speed-up, and it also keeps the count small, which matters in other problems of this chapter where a count can overflow.

And Example 2, marks `2 7 7 7`, `c = 3`: span 5, `hi = 5 / 2 = 2`. `mid = 1`: the greedy puts cows at 2 and 7 and skips the other 7s: 2 cows, no, `hi = 0`. `mid = 0`: cows at 2, 7, 7: yes, `ans = 0`, `lo = 1`. The loop stops, answer 0. The search never needs an `if` for this case.

> **Note:** The chapter uses 1 template everywhere: closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and `ans` recorded inside the true branch. With "last true" the true branch moves `lo` up. Some books write a half-open form, `while (lo < hi)` with `mid = lo + (hi - lo + 1) / 2`; it gives the same answer, but it is easy to loop forever with the wrong rounding, so we stick to 1 form.

**C++.**

```cpp
int cows_that_fit(const vector<long long>& x, int c, long long d) {
    int placed = 1;
    long long last = x[0];
    for (size_t i = 1; i < x.size(); i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}
// in main, after sort(x.begin(), x.end()):
long long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (cows_that_fit(x, c, mid) >= c) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

The loop starts at index 1, not 0. Starting at 0 would compare the first stall with itself, and for `d = 0` it would count the first stall twice.

**Java.**

```java
static int cowsThatFit(long[] x, int c, long d) {
    int placed = 1;
    long last = x[0];
    for (int i = 1; i < x.length; i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}
// in main, after Arrays.sort(x):
long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (cowsThatFit(x, c, mid) >= c) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

`Arrays.sort` on a `long[]` is fast here. The `break` at `placed == c` is the "cap" from the lesson: the check stops the moment the answer is known.

**Why is it correct?** The check is exact (the greedy argument above), the answers of the check are monotone (true up to the answer, false after), the answer lies in `[lo, hi]` (0 always works, nothing above `span / (c - 1)` can work), and the template returns the last true value in a monotone range. Nothing else is needed.

**Complexity boxes.** The brute force is O(n · answer), up to about `5 · 10^13`. What could be better? A full search over choices is far worse. Sorting is O(n log n) and we need it once. Binary search over a range of size `R` costs `log R` checks. Here `R ≤ 10^9 + 1`, so `log R ≈ 30`, and each check is O(n). That gives O(n log n + n · log(10^9)): about `5 · 10^4 · 16 + 5 · 10^4 · 30`, well under 2 million steps.

## Writing The Solution

If the check and the table above are clear, the code is short. Sanity checks first:

- Are the marks sorted before the first check?
- Does the check start with 1 cow in the first stall and loop from the second stall?
- Is the comparison `x[i] - last >= d`, with `>=`, not `>`?
- Is `last` updated only when a cow is placed?
- Is `lo = 0`, and is `hi = span / (c - 1)` (not `/ c`)?
- Does the true branch set `ans = mid` and then `lo = mid + 1`, and the false branch `hi = mid - 1`?
- Is `mid` computed as `lo + (hi - lo) / 2`?

**About the types.** At these limits every mark, gap and `mid` fits in a 32-bit `int`. We still use `long long` / `long` for them. It costs nothing, and in the next problems of this chapter the same template runs over ranges like 10^14 or 10^18, where `int` breaks. A habit is cheaper than a bug.

**About the input.** 5 · 10^4 marks of up to 10 digits is about 550 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class with a `BufferedReader`.

**Test it against the brute force.** A stress loop with random marks in `0..20`, `n` up to 8 and random `c` compares the binary search with the exact table brute. It finds a missing sort at once (most random lists are unsorted), it finds `>` instead of `>=` within a few tries (any input where the best gap is reached exactly), and it finds `hi = span / c` on inputs where the best choice splits the span evenly.

[[code-tabs]]

All 5 versions are the same program: read, sort, the greedy count with an early stop, and the "last true" loop. The C version sorts with `qsort` and a comparator that returns `(u > v) - (u < v)`, which avoids the overflow of `u - v` on big values. JavaScript sorts a `Float64Array`, whose `sort()` compares numbers, not strings; a plain array with `.sort()` and no comparator would sort `"10"` before `"9"`.

## Testing / Reflection

Let's run the code on Sample 1 and watch each check of the binary search.

[[visual:cow-spacing-dry-run]]

The search tries `d = 6`, `9` and `11`, which all fit 3 cows, and `d = 12`, which fits only 2. The answer is the last `d` that worked: 11.

**Time complexity:** O(n log n) for the sort, plus `log(range)` checks of O(n) each, where the range is `0..span / (c - 1)` with at most about 10^9 values: O(n log n + n · log(10^9)), about 30 checks of 5 · 10^4 steps.

**Space complexity:** O(n) for the sorted marks. The check needs only 2 variables.

Interesting observations:

- **Optimisation became decision.** "What is the largest `d`?" is hard; "is `d` possible?" is a 10-line greedy. Binary search connects the 2.
- **Monotone because of the same placement.** The proof of monotonicity is 1 sentence: a placement that keeps cows `d` apart also keeps them `d - 1` apart. Always look for such a sentence before you binary search.
- **The greedy is safe because early is never worse.** Placing each cow as far left as allowed leaves the most room for the rest. The exchange argument "greedy cow `k` is never right of any other placement's cow `k`" is the standard proof.
- **hi comes from counting gaps.** `c` cows make `c - 1` gaps; their sum is at most the span. Counting things correctly gives a tight and safe bound.
- **Repeats need no extra code.** Sorting keeps both stalls at a mark, and the `>=` comparison lets `d = 0` use them.

How we tested it:

- The exact table brute checks every small test: random lists, unsorted lists, lists in decreasing order, 3 repeated marks, tight groups.
- Evenly spaced stalls (small and with `n = c = 5 · 10^4`) make the answer equal to `hi`, which catches `hi = span / c`.
- Inputs where the best gap is reached exactly catch `>` instead of `>=`; Sample 1 is one.
- Lists in decreasing order and random order catch a missing sort.
- 2 or 3 cows with stalls at 0 and 10^9 make the answer close to 10^9, which makes "try every `d`" run out of time.
- Repeated marks with more cows than different marks give the answer 0.

Common mistakes:

- Forgetting to sort, so the walk compares stalls that are not neighbours.
- `hi = span / c` instead of `span / (c - 1)`.
- `>` instead of `>=` in the check, which answers 1 too small.
- Starting the loop of the check at index 0, which counts the first stall twice for `d = 0`.
- Using "first true" moves (`hi = mid - 1` in the true branch) for a "maximise" problem, which returns the smallest working `d`, that is 0.

Related problems in this chapter: `chapter-split-for-k-readers` (the mirror pattern, "minimise the maximum", with the same greedy-count check), `raise-lowest-wall` (maximise the minimum with a budget instead of a count) and `new-poles-shortest-gap` (gaps on a line again, but now we add points to make gaps small).

Interview follow-ups:

- **What if the shed is a circle?** The gap between the last and first cow also counts. Fix the first cow at each of a few candidate stalls, or double the list; the check gets one more gap to test, and the search stays the same.
- **What if you must also print the stalls?** Run the greedy once more with the final `d` and print where it put the cows.
- **What if cows have different lengths?** Then "distance" becomes the free space between cows; the greedy uses `x[i] - (last + length) >= d`, and the monotonicity sentence still holds.
- **What if the marks are real numbers?** Binary search on a real `d` for a fixed number of rounds (say 60), or until `hi - lo` is tiny; the check is the same.
- **What if `n` were 10^7?** The sort dominates; the binary search adds only 30 linear passes. A counting sort or radix sort would help if the marks were small.

**Revision card:** sort; `can(d)` = greedy from the left, count ≥ `c`; monotone because a placement for `d` works for `d - 1`; `lo = 0`, `hi = span / (c - 1)`; last true (`ans = mid; lo = mid + 1`); O(n log n + n · log(range)).

**When a problem asks for the largest smallest value, stop searching for the arrangement: fix the value, check it greedily, and let binary search find the last value that works.**
