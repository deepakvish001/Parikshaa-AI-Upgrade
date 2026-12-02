## Problem

**Given your rating `r`, a number `k`, and `n` problems with an id, a rating and a solved flag each, print at most `k` unsolved problems whose rating is from `r + 100` to `r + 200`, the easiest first and the smaller id first on equal ratings. If none fits, print `none`.**

```
Input:
8 1200 3
107 1350 0
102 1300 1
103 1400 0
104 1250 0
105 1300 0
106 1450 0
101 1350 0
108 1320 1

Output:
105 1300
101 1350
107 1350
```

With `r = 1200` the band is 1300 to 1400. The unsolved problems in it are 107, 103, 105 and 101. Problems 102 and 108 are in the band but solved, 104 is too easy and 106 too hard. In order of rating, then id, the candidates are 105 (1300), 101 (1350), 107 (1350) and 103 (1400), and we print the first 3.

This is the practice rule of the chapter turned into code: after a contest, you upsolve; between contests, you practise problems a little above your level, rated `r + 100` to `r + 200`. Below that you mostly repeat what you know. Far above it you spend an evening stuck and learn little. The band is where you are pushed but can still finish.

## Understand The Problem

Let's not jump to code. The task is a filter followed by an order and a cut, and each of the 3 parts has 1 detail that matters.

**The filter.** A problem is a candidate when:

- **it is unsolved** (flag 0), and
- **its rating is at least `r + 100` and at most `r + 200`.** Both ends are inside. A problem rated exactly `r + 100` or exactly `r + 200` counts.

**The order.** Candidates are printed **by rating, increasing**, and **on equal ratings by id, increasing.** Ratings on a real problem sheet are often multiples of 100, so ties are not rare; they are the normal case.

**The cut.** We print **at most `k`** candidates: the first `k` in that order. If there are fewer, we print all of them. If there are 0, we print the word `none`.

The shape of the solution, before we know it:

```
read r, k and the n problems -> keep the unsolved ones inside [r + 100, r + 200] -> order them by (rating, id) -> print the first k, or "none"
```

> **Note:** "At most `k`" hides 2 edge cases: fewer than `k` candidates, and no candidate at all. Ask yourself what the output is in both before you write the loop. Here they are "print all of them" and "print `none`".

### Questions about the input

- How many problems? **From 1 to 5 · 10^4.**
- How large is `k`? **From 1 to `n`.** It can be larger than the number of candidates.
- What is a rating? **From 800 to 3500.** Your own rating `r` is from 0 to 3500, so the band can be above every problem, as with `r = 3500`.
- Are the ids different? **Yes.** That makes the order `(rating, id)` strict: no 2 candidates tie on both.
- Is the list sorted? **No,** neither by rating nor by id.

### Questions about the output

- How many lines? **Between 1 and `k`:** the picks, or the single line `none`.
- What does a line hold? **The id first, then the rating.** The order of the 2 fields is easy to swap by accident, because we will sort by rating first.
- Can several outputs be right? **No.** The order is fixed by `(rating, id)` and the ids are different.

Each answer changes the code: `<=` on both ends, a second sort key, the cut after the sort, and the `none` line.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand.

**Example 1:** `r = 1200`, `k = 3`, 8 problems → `105 1300`, `101 1350`, `107 1350`.

**Why this example?** It has every kind of problem: solved ones inside the band, unsolved ones outside it on both sides, candidates on both ends of the band (1300 and 1400), and a tie on 1350 where the larger id, 107, comes first in the input. It also has more candidates (4) than `k` (3), so the cut matters.

**Example 2:** `r = 1500`, `k = 2`, problems rated 1650 and 1600 (both solved), 1599 and 1701 (both unsolved) → `none`.

**Why this example?** Nothing fits. The 2 unsolved problems miss the band by exactly 1 on each side, so a band that is off by 1 in either direction would pick one of them.

**Example 3:** `r = 800`, `k = 5`, 5 problems → `7 900`, `9 950`, `4 1000`.

**Why this example?** Only 3 problems fit, fewer than `k`, so we print all 3. 900 and 1000 are the 2 ends of the band. And the ids are not in the order of the ratings, so the output shows the rating decides.

Let's start from index 0 on Example 1 and decide, problem by problem:

- 107, 1350, unsolved: 1300 ≤ 1350 ≤ 1400. Candidate.
- 102, 1300, solved. Skip.
- 103, 1400, unsolved: 1400 ≤ 1400. Candidate.
- 104, 1250: below 1300. Skip.
- 105, 1300, unsolved: 1300 ≤ 1300. Candidate.
- 106, 1450: above 1400. Skip.
- 101, 1350, unsolved. Candidate.
- 108, 1320, solved. Skip.

Candidates in input order: 107, 103, 105, 101. Now the easiest: 105 (1300). Next: 101 and 107 tie at 1350; 101 has the smaller id, so 101, then 107. That is 3, and we stop. By hand, that is the brute force: find the smallest, then the next smallest, and so on.

Observations:

- **The filter does not depend on other problems.** Each problem is in or out on its own, so 1 pass over the list does it.
- **The order is lexicographic on `(rating, id)`.** Compare ratings; only if they are equal, compare ids.
- **The first `k` in sorted order are not the first `k` you meet.** The easiest candidate can be the last line of the input.
- **`k` can exceed the number of candidates.** The cut is `min(k, count)`.

### Brute force

The plain way does what we did by hand: `k` times, scan every problem and take the not-yet-picked candidate with the smallest `(rating, id)`.

```
taken = empty set
repeat k times:
    best = none
    for each problem (id, rating, solved):
        if solved == 0 and r + 100 <= rating <= r + 200 and id not in taken:
            if best is none or (rating, id) < best: best = (rating, id)
    if best is none: stop
    add best's id to taken, and print it
if nothing was printed: print "none"
```

This is our `brute.py`. It is clearly correct: each round takes the smallest candidate that is left, so the rounds come out in sorted order, and it stops when the candidates run out.

How slow is it? Each round scans `n` problems, and there are up to `k` rounds: `n · k` steps. With `n = k = 5 · 10^4` that is **about 2.5 · 10^9 steps**, far over the limit. It is fine when `k` is small, which is why it is a tempting first version. But `k = n` is allowed, and then it is quadratic.

### Optimal

The rounds of the brute force are doing a sort, 1 element at a time. So let's just sort once:

1. **Filter:** 1 pass over the problems; keep `(rating, id)` for each unsolved problem with `r + 100 ≤ rating ≤ r + 200`.
2. **Sort** the kept pairs. Pairs compare by their first field and, on a tie, by their second, so sorting `(rating, id)` gives exactly "rating, then id".
3. **Cut:** print the first `min(k, count)` pairs, id first. If `count` is 0, print `none`.

Why put the rating first in the pair? Because the pair's natural order then matches the problem's order, and we need no custom comparator in C++ or Python. When we print, we swap the fields back: id, then rating.

Let's run it on Example 1. The filter keeps `(1350, 107)`, `(1400, 103)`, `(1300, 105)` and `(1350, 101)`. Sorting gives `(1300, 105)`, `(1350, 101)`, `(1350, 107)`, `(1400, 103)`. `min(3, 4) = 3`, so we print `105 1300`, `101 1350` and `107 1350`. The tie on 1350 is broken by the second field, 101 < 107. Correct.

On Example 2 the filter keeps nothing: 1650 and 1600 are solved, 1599 < 1600 and 1701 > 1700. `count = 0`, so we print `none`. On Example 3 the filter keeps 3 pairs, `min(5, 3) = 3`, and all 3 are printed.

**Why is it correct?** The filter keeps exactly the problems the statement allows. Sorting puts them in the statement's order, which is strict because ids are different. The first `min(k, count)` of that order are, by definition, the answer.

Before trusting the band check, test it on its 4 critical values. Take `r = 1000`, so the band is 1100 to 1200:

- 1099: 1 below the lower end. Must be **out**.
- 1100: exactly the lower end. Must be **in**.
- 1200: exactly the upper end. Must be **in**.
- 1201: 1 above the upper end. Must be **out**.

A check that passes all 4 is right everywhere, because a range check can only go wrong at its 2 borders. Our edge test `1099 1100 1200 1201` is exactly this table, and it takes 10 seconds to run by hand before you submit.

There is also a second correct way to get the order: a **stable** sort by rating alone works if the candidates are first put in increasing id order, because a stable sort keeps equal ratings in their old order. That needs 2 sorts instead of 1, so the pair is simpler. But it explains why "sort by rating only" sometimes passes: when the input happens to list ids in increasing order, the tie rule comes for free, and the bug hides until a test shuffles the ids.

Now the tempting wrong turns. Each one is a real mistake that fits a mistake-log category.

The first wrong turn is the band check `r + 100 < rating < r + 200`. It reads naturally as "between", and on many inputs it gives the same answer. **But this gives the wrong answer!** On Example 1 it drops 105 (1300) and 103 (1400) and prints only `101 1350` and `107 1350`. The statement said both ends count, and on a sheet where ratings are multiples of 100 the ends are where most problems sit. This is an **edge case**: the code is right in the middle of the range and wrong at its borders. Whenever you write a range check, test the 2 borders and the 2 values just outside them.

The second wrong turn is to **cut before sorting**: while reading, stop collecting once you have `k` candidates, then sort those `k`. It saves memory and looks efficient. On Example 1 it collects 107, 103 and 105 (the first 3 it meets), sorts them, and prints `105 1300`, `107 1350`, `103 1400`. It never saw 101. The `k` easiest problems can be anywhere in the list, so you must see all candidates before you choose. In the log this is an **algorithm** mistake: the steps are in the wrong order.

The third wrong turn is to **sort by rating only**, for example with a comparator `a.first < b.first`. It sounds like "the easiest first", which is half of the rule. On a tie the 2 problems then come out in whatever order the sort leaves them; on Example 1 the C++ sort keeps 107 before 101, as in the input. The statement asked for the smaller id first. This is a **misread**: half of the order rule was read.

> **Note:** For "first `k` by some order", the safe recipe is always: filter everything, sort everything, cut at the end. If `n` is large and `k` is tiny, there are faster tools (a heap, or `partial_sort`), but they are optimisations of this recipe, not a different rule.

**C++: pairs `(rating, id)` and the default sort.**

```cpp
int lo = r + 100, hi = r + 200;
vector<pair<int, int>> picks;
for (int j = 0; j < n; j++) {
    int pid, rating, solved;
    cin >> pid >> rating >> solved;
    if (solved == 0 && lo <= rating && rating <= hi) picks.push_back({rating, pid});
}
sort(picks.begin(), picks.end());
int shown = min(k, (int)picks.size());
for (int j = 0; j < shown; j++) cout << picks[j].second << " " << picks[j].first << "\n";
if (shown == 0) cout << "none\n";
```

`pair` compares `first`, then `second`, so the default `sort` already breaks rating ties by id.

**Java: `int[]` pairs and a 2-key comparator.**

```java
int lo = r + 100, hi = r + 200;
int[][] picks = new int[n][];
int cnt = 0;
for (int j = 0; j < n; j++) {
    int pid = in.nextInt(), rating = in.nextInt(), solved = in.nextInt();
    if (solved == 0 && lo <= rating && rating <= hi) picks[cnt++] = new int[] {rating, pid};
}
Arrays.sort(picks, 0, cnt, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
StringBuilder out = new StringBuilder();
int shown = Math.min(k, cnt);
for (int j = 0; j < shown; j++) out.append(picks[j][1]).append(' ').append(picks[j][0]).append('\n');
if (shown == 0) out.append("none\n");
System.out.print(out);
```

Java has no built-in pair, so a small `int[] {rating, id}` plays its role, and the comparator spells out the 2 keys. `Arrays.sort(picks, 0, cnt, ...)` sorts only the filled part of the array. `Integer.compare` is safer than `a[0] - b[0]`, which can overflow for large values (not here, but it is a good habit).

## Writing The Solution

Sanity checks before submitting:

- Is the band check `r + 100 <= rating && rating <= r + 200`, with `<=` on both sides?
- Do you skip solved problems?
- Do you sort **all** candidates before taking any?
- Is the sort key rating first, id second?
- Do you print `min(k, count)` lines, the id before the rating?
- Do you print `none` when there is no candidate, and nothing else?

[[code-tabs]]

All 5 programs filter in 1 pass, sort the candidates by `(rating, id)`, and print the first `min(k, count)`, or `none`. C uses `qsort` with a comparator on a small struct; JavaScript sorts arrays `[rating, id]` with `(a[0] - b[0]) || (a[1] - b[1])`, which uses the id only when the ratings are equal.

## Testing / Reflection

Let's run the code on Example 1 and watch the filter, the sort and the cut.

[[visual:practice-picks-dry-run]]

4 problems pass the filter, in input order 107, 103, 105, 101. The sort puts them as 105, 101, 107, 103, and the cut at 3 prints the first 3. Note that 101, the last candidate read, ends up second.

**Time complexity:** O(n log n). The filter is 1 pass of `n` steps; sorting at most `n` candidates is O(n log n); printing is O(k). For `n = 5 · 10^4` that is under 10^6 steps, against 2.5 · 10^9 for the brute force with `k = n`.

**Space complexity:** O(n) for the candidates.

Interesting observations:

- **Filter, sort, cut, in that order.** Changing the order of the steps changes the answer.
- **Put the main key first in the pair,** and the language's own comparison does the tie-breaking.
- **Inclusive bands need `<=` on both sides.** Ratings that are multiples of 100 sit exactly on the borders.
- **"At most `k`" means `min(k, count)`,** and a separate line for 0.

How we tested it:

- The brute force, picking the smallest remaining candidate `k` times, checked every small test.
- Tests with ratings exactly at `r + 99`, `r + 100`, `r + 200` and `r + 201` catch a strict or shifted band.
- Tests where the easiest candidates come last in the list catch cutting before sorting.
- Tests with many problems on the same rating, ids in random or decreasing order, catch a sort by rating only.
- Tests where every problem in the band is solved, or no rating is in the band, check the `none` line.
- The largest tests have `5 · 10^4` problems, with `k` from 1 to `n`.

Common mistakes, filed by category:

- **Edge case:** a strict band `<` that drops the 2 borders. (Our `wrong-strict-band.py`.)
- **Algorithm:** taking the first `k` candidates in input order and sorting only those. (Our `wrong-cut-then-sort.java`.)
- **Misread:** sorting by rating only and ignoring the id rule. (Our `wrong-rating-only.cpp`.)
- **Edge case:** printing nothing, or an empty line, instead of `none`.
- Printing the rating before the id, because the pair stores it first.

Related problems in this chapter: `review-days-schedule` (when the mistakes from these practice problems come back), `mistake-category-counts` (what kind of mistakes the practice shows), and `upsolve-list-order` (which problems of a finished contest to upsolve).

Interview follow-ups:

- **What if `n` is 10^7 and `k` is 10?** Do not sort everything. Keep a max-heap of size `k` with the best candidates so far, or use `partial_sort` / `nth_element`: O(n log k).
- **What if ratings are only multiples of 100?** Then the band holds at most 2 rating values, and you could bucket by rating. Sorting is still simple and fast enough.
- **What if many members ask, each with their own `r`?** Sort all unsolved problems once by `(rating, id)`; each member's band is then a contiguous block, found with 2 binary searches.
- **What if solved problems should still be shown, but after the unsolved ones?** Add the flag as the first sort key: `(solved, rating, id)`.
- **What if 2 problems could have the same id?** Then `(rating, id)` would not be strict, and the statement would need another tie rule, such as input order, which a stable sort keeps.

**Revision card:** filter `solved == 0` and `r + 100 ≤ rating ≤ r + 200`; collect `(rating, id)`; sort all; print the first `min(k, count)` as "id rating"; 0 candidates → `none`. O(n log n).

**For "the best `k` by a rule", filter everything, sort everything, and cut last; and every border of a range deserves its own test.**
