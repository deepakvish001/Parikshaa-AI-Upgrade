## Problem

**Given a sorted list of prices with repeats that has been turned (it goes down at most once), answer `q` questions: is the price `x` in the list? Print `YES` or `NO` for each.**

```
Input:
7 3
20 25 25 30 10 10 15
10
28
25

Output:
YES
NO
YES
```

The list goes up from 20 to 30, drops once to 10, and goes up again to 15. 10 and 25 are on the counter. 28 is not: it would sit between 25 and 30, and no tray has it.

## Understand The Problem

Let's not jump to code. First, let's see what a "turned sorted list" really looks like, because the whole solution comes from its shape.

Lakshmi's trays, in price order around the counter, are a sorted list `b`, for example `10 10 15 20 25 25 30`. The counter turns, and the clerk starts writing from some tray in the middle. If he starts at the tray of 20, he writes `20 25 25 30`, then the counter brings him back to the start, and he writes `10 10 15`. So the list is:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[index] | 20 | 25 | 25 | 30 | 10 | 10 | 15 |
| run | 1 | 1 | 1 | 1 | 2 | 2 | 2 |

**The list is 2 sorted runs side by side.** Run 1 is the end part of `b` (from where the clerk started to the costliest tray). Run 2 is the start part of `b` (from the cheapest tray to just before where the clerk started). Each run is sorted on its own. Between them there is exactly 1 place where the price goes down: from 30 to 10.

2 facts about the runs will matter a lot:

- **Every price in run 1 is at least `a[0]`.** Run 1 starts at `a[0]` and never goes down.
- **Every price in run 2 is at most `a[0]`.** Run 2 is the cheap start of `b`, and `a[0]` comes after all of it in `b`. In the example run 2 is `10 10 15`, all at most 20.

Repeats make 1 thing tricky: a price can be in both runs. Take `b = 4 4 4 4 4 4 9`, and let the clerk start at the third tray: `a = 4 4 4 4 9 4 4`. Run 1 is `4 4 4 4 9` and run 2 is `4 4`. The price 4 is in both. That is fine for a YES or NO question, but it means **the first and the last price can be equal**, so they tell us nothing about where the turn is.

Some days the clerk starts at the cheapest tray and the list is fully sorted. Then there is no drop at all. We will say the turn is at index 0: run 1 is empty, and run 2 is the whole list. When every tray has the same price, the list is also "not turned" in this sense, whatever the clerk did.

> **Note:** Before coding a rotated-array problem, always ask "can values repeat?" With different values the turn can be found in O(log n). With repeats it cannot always, and the plan changes. That 1 question decides the whole solution.

The shape of the solution, before we know it:

```
read n, q and a[0..n-1] -> find where run 2 starts (once) -> for each x, search the right run -> print YES or NO
```

### Questions about the input

- How many trays? **From 1 to 10^5.**
- How many asked prices? **From 1 to 2 · 10^5.** More questions than trays is normal here.
- How big is a price? **From 1 to 10^9.** That fits in a 32-bit `int`, but we keep `long long` / `long` so a comparison never surprises us.
- Can prices repeat? **Yes, any number of times.** Every tray can have the same price.
- Is the list always a turned sorted list? **Yes.** It goes down at most once, and if it does, the last price is at most the first.
- Can the turn be 0? **Yes.** Then the list is just sorted.

### Questions about the output

- How many lines? **1 per asked price, `q` lines.**
- What if many trays have the price? **Still 1 `YES`.** We do not count them and we do not print positions.
- What if the price is between 2 listed prices, below the cheapest or above the costliest? **`NO`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `a = 20 25 25 30 10 10 15`, asked `10`, `28`, `25` → `YES`, `NO`, `YES`.

**Why this example?** It is turned in the middle, so both runs have several trays. One asked price lives in run 2, one in run 1, and one (28) is absent but lies inside the range of run 1, so a search has to really run to the end to say `NO`.

**Example 2:** Sample 2, `a = 15 15 15 15`, asked `15`, `10` → `YES`, `NO`.

**Why this example?** It has no drop at all. Every program has to handle "not turned", and with all prices equal, there is not even a costliest tray to look for.

**Example 3:** Sample 3, `a = 50 50 50 50 70 50 50`, asked `70`, `60`, `50` → `YES`, `NO`, `YES`.

**Why this example?** The first and last prices are both 50, and so is the middle price `a[3]`. Any trick that guesses the turn from `a[0]`, `a[mid]` and `a[n - 1]` sees "50, 50, 50" and cannot tell where the 70 is.

**Example 4:** `a = 4 9 4 4 4 4 4`, asked `9` → `YES`.

**Why this example?** It is Example 3 made worse: the only different price is near the left end, and a binary search that compares with the ends keeps throwing away the left part. It is the example that breaks most clever shortcuts.

Let's start from index 0 and answer Example 1 by hand. First, where does the price go down?

- `a[0] = 20` to `a[1] = 25`: up.
- `a[1] = 25` to `a[2] = 25`: same.
- `a[2] = 25` to `a[3] = 30`: up.
- `a[3] = 30` to `a[4] = 10`: **down.** So run 2 starts at index 4. We stop here, because a turned list goes down only once.

So run 1 is `a[0..3] = 20 25 25 30` and run 2 is `a[4..6] = 10 10 15`. Now the questions:

- `10`: it is below `a[0] = 20`, so it cannot be in run 1. Look in run 2: yes, `a[4] = 10`. **YES.**
- `28`: it is at least 20. Could it be in run 2? Run 2 has only prices at most 20, so no. Look in run 1: 20, 25, 25, 30, no 28. **NO.**
- `25`: at least 20, so look in run 1: yes. **YES.**

Observations:

- **Once we know the turn, each run is a plain sorted list.** And searching a sorted list is exactly what the binary search template does in O(log n).
- **The first price `a[0]` decides the run.** A price `x > a[0]` can only be in run 1. A price `x < a[0]` can only be in run 2. A price `x = a[0]` is in run 1 for sure, because `a[0]` itself is in run 1.
- **The turn does not depend on the question.** It is a fact about the list. So we find it once and use it for all `q` questions.
- **The turn is the only place where `a[i - 1] > a[i]`.** That gives a very simple way to find it: walk and look for the drop.

**A wrong turn first.** The list "looks sorted" for long stretches, so the hand writes the plain binary search over the whole list. On Example 1, asked 10: `lo = 0, hi = 6`, `mid = 3`, `a[3] = 30 > 10`, so `hi = 2`. `mid = 1`, `a[1] = 25 > 10`, so `hi = 0`. `mid = 0`, `a[0] = 20 > 10`, so `hi = -1`, and the search says `NO`. **But this gives the wrong answer!** 10 is at index 4. The binary search threw away the right half because `a[3] = 30` is big, but on a turned list the small prices live to the right of the big ones. **Lesson: binary search needs a sorted range. A turned list is 2 sorted ranges, not 1, so split it first.**

**A second wrong turn.** In the previous chapter, with different prices, we found the turn by binary search: "the first index whose price is below `a[0]`" is a monotone test there (false on run 1, true on run 2), so the first-true template finds it in O(log n). Let's try it on Example 4, `a = 4 9 4 4 4 4 4`. The test is `a[i] < 4`. It is false at every index, because run 2 is all 4s, equal to `a[0]`. So the search says "no turn", and we binary search the whole list for 9: `mid = 3`, `a[3] = 4 < 9`, so `lo = 4`, and from there only 4s: `NO`. **But this gives the wrong answer!** The tray of 9 is at index 1. With repeats, run 2 can hold prices equal to `a[0]`, the test is no longer "false, then true", and the first-true template has nothing to stand on. Comparing with the last price `a[n - 1]` instead does not help either: in Example 4 it is also 4. **Lesson: a binary search is only as good as its test. Before you trust "first true", check that the test really is false, false, ..., true, true on every allowed input, repeats included.**

**Can any binary search find the turn here?** No, not in the worst case, and it is worth seeing why. Think of a list of `n` trays that all cost 4, except 1 tray that costs 9 (or 3) somewhere. Every list like that is a valid turned sorted list. If a program looks at fewer than `n - 1` trays, there are at least 2 trays it never looked at, and it cannot know which of them (if any) is the odd one. So it cannot know where the turn is. **In the worst case, every method needs to look at almost all `n` prices to find the turn.** That is not a weakness of our code, it is a fact about the problem.

The good news: we need the turn only once. A walk over `n = 10^5` prices is nothing. What we must not do is pay O(n) for every question.

### Brute force

The plain way follows the story: for each asked price, look at every tray.

```
for each asked price x:
    found = false
    for i = 0 .. n-1:
        if a[i] == x: found = true, stop
    print YES if found else NO
```

It is clearly correct, and it does not care about the turn or the repeats at all. That makes it a perfect checker for small tests.

How slow is it? An absent price makes it look at all `n` trays. With `n = 10^5` and `q = 2 · 10^5`, that is up to `2 · 10^10` comparisons. In our largest tests (10^5 trays and 1.2 · 10^5 asked prices, almost all absent) it is `1.2 · 10^10` comparisons, and the C++ version runs for more than 5 seconds against a 1 second limit.

Where is the waste? Every question walks over the same sorted runs again, from the start, as if the list had no order at all. The order is there; we just have to split the list at the turn to use it.

### Optimal

**Step 1: find the turn, once.** Walk `i = 1..n-1` and stop at the first `i` with `a[i - 1] > a[i]`. Call it `t`. If there is no such `i`, set `t = 0`.

**Step 2: pick the run for each `x`.** Run 1 is `a[0..t-1]`, run 2 is `a[t..n-1]`.

- If `t > 0` and `x >= a[0]`: search run 1, `lo = 0, hi = t - 1`.
- Otherwise: search run 2, `lo = t, hi = n - 1`. When `t = 0` this is the whole list.

**Step 3: the plain search template** on `a[lo..hi]`:

```
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == x: found, stop
    if a[mid] < x: lo = mid + 1
    else: hi = mid - 1
```

**Why is the run choice right?** Take `t > 0`. Every price in run 2 is at most `a[0]` (the facts from before). So if `x > a[0]`, run 2 cannot hold `x`, and run 1 is the only place to look. If `x = a[0]`, then run 1 holds it at index 0, and run 1 says `YES`. If `x < a[0]`, run 1 cannot hold it (all of run 1 is at least `a[0]`), so run 2 is the only place to look. In all 3 cases the run we search is a run that holds `x` whenever the list does. And when `t = 0`, there is only 1 run, the whole sorted list.

Let's walk Example 3, `a = 50 50 50 50 70 50 50`:

- The walk: 50 → 50 same, 50 → 50, 50 → 50, 50 → 70 up, 70 → 50 **down** at `i = 5`. So `t = 5`: run 1 is `a[0..4] = 50 50 50 50 70`, run 2 is `a[5..6] = 50 50`.
- `70`: `70 >= a[0] = 50`, so run 1, `lo = 0, hi = 4`. `mid = 2`, `a[2] = 50 < 70`, so `lo = 3`. `mid = 3`, `a[3] = 50 < 70`, so `lo = 4`. `mid = 4`, `a[4] = 70`: **YES.**
- `60`: run 1 again. `mid = 2` (50 < 60), `mid = 3` (50 < 60), `mid = 4` (70 > 60, so `hi = 3`), and now `lo = 4 > hi = 3`: **NO.**
- `50`: run 1. `mid = 2`, `a[2] = 50`: **YES.**

And Example 4, `a = 4 9 4 4 4 4 4`: the walk sees 4 → 9 up, 9 → 4 down at `i = 2`, so `t = 2`. Asked 9: `9 >= 4`, run 1 is `a[0..1] = 4 9`, `mid = 0` (4 < 9, `lo = 1`), `mid = 1`, `a[1] = 9`: **YES.** The walk found the turn that the clever binary search could not.

Example 2, `a = 15 15 15 15`: the walk never sees a drop, so `t = 0`. For every `x` we search run 2, which is the whole sorted list. Asked 15: `mid = 1`, `a[1] = 15`, **YES**. Asked 10: `mid = 1` (15 > 10, `hi = 0`), `mid = 0` (15 > 10, `hi = -1`): **NO.**

> **Note:** The binary search template does not care about repeats when the question is only "is `x` there?". If `a[mid] == x` we stop; otherwise every price on the thrown-away side is on the wrong side of `x`, equal prices included. Repeats only start to matter when you want the first or the last copy, and then you switch to the first-true or last-true form.

**C++.**

```cpp
int t = 0;
for (int i = 1; i < n; i++) {
    if (a[i - 1] > a[i]) {
        t = i;
        break;
    }
}
// for each asked price x:
int lo, hi;
if (t > 0 && x >= a[0]) { lo = 0; hi = t - 1; }
else { lo = t; hi = n - 1; }
bool found = false;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) { found = true; break; }
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

The `break` in the walk is safe because a turned list goes down only once; after the first drop there is nothing more to find.

**Java.**

```java
int t = 0;
for (int i = 1; i < n; i++) {
    if (a[i - 1] > a[i]) {
        t = i;
        break;
    }
}
// for each asked price x:
int lo, hi;
if (t > 0 && x >= a[0]) { lo = 0; hi = t - 1; }
else { lo = t; hi = n - 1; }
boolean found = false;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) { found = true; break; }
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

The same program, line for line. `mid = lo + (hi - lo) / 2` never overflows, which does not matter at `n = 10^5`, but it is the habit of this whole chapter.

**Another way that also passes.** Instead of choosing a run, search both: first `a[0..t-1]`, then `a[t..n-1]`, and answer `YES` if either search finds `x`. That costs 2 searches per question instead of 1, still O(log n). You can also use the library: `binary_search(a.begin(), a.begin() + t, x) || binary_search(a.begin() + t, a.end(), x)` in C++, or `Arrays.binarySearch(a, from, to, x) >= 0` on each run in Java. They do the same job as the template.

> **Note:** You may have seen binary search written as `while (lo < hi)` with `hi = mid` instead of `hi = mid - 1`. That half-open form is also correct when it is written carefully, but in this chapter we keep the 1 closed template, `while (lo <= hi)` with `lo = mid + 1` and `hi = mid - 1`, so that every problem reads the same way.

**What about finding the turn with a binary search that handles repeats?** There is a known version: compare `a[mid]` with `a[hi]`; if bigger, the turn is to the right; if smaller, it is at `mid` or to the left; if equal, drop `hi` by 1 and try again. On lists with few repeats it is fast, but on Example 4 it keeps hitting "equal" and moves 1 step at a time, so its worst case is O(n), the same as the walk. It is also easy to get wrong: with repeats it can stop on a smallest price that is not the start of run 2 (for `a = 4 4 9 4 4`, the smallest price 4 is also at index 0). For this problem the plain walk is simpler, clearly correct, and no slower in the worst case.

**Complexity boxes.** The brute force is O(n · q). The walk is O(n), once. Each question is 1 binary search on a run of at most `n` prices, O(log n). So the total is O(n + q log n). Can we drop the O(n)? Not in the worst case, as the "all 4s and 1 odd tray" argument shows. Can we drop the `log n`? Only with a hash set of the prices, which answers each question in O(1) on average. That also passes, but it throws away the order, and the order is what this chapter is about.

## Writing The Solution

If the 2 runs and the choice by `a[0]` are clear, the code is short. Sanity checks first:

- Is `t` set to 0 when no drop is found, and does the walk stop at the first drop?
- Does run 1 end at `t - 1`, not at `t`? Index `t` is the first price of run 2.
- Is run 1 chosen only when `t > 0`? With `t = 0`, run 1 is empty.
- Is the comparison `x >= a[0]`, so `x = a[0]` goes to run 1, where it surely is?
- Does the search use `lo <= hi`, `lo = mid + 1` and `hi = mid - 1`, and stop when `a[mid] == x`?
- Is the input read fast, and are all `q` answers collected in 1 output string?

**About the input size.** The largest tests have 10^5 prices and 1.2 · 10^5 asked prices, about 850 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build all the `YES` and `NO` lines in 1 string before printing.

**Test it against the brute force.** A small script that makes random turned lists with `n` up to 10 and prices from only 2 or 3 values, runs both programs, and stops at the first difference, finds every bug in this section within seconds. Few different prices is the key: lists like `4 9 4 4 4` appear all the time, and they are exactly the ones that break the shortcuts. Random lists with prices up to 10^9 almost never repeat a price, so they would hide the problem completely.

[[code-tabs]]

The C++ and Java code match step by step: read the input, walk once for the turn, then for each asked price choose the run and run the closed template. The C version is the same program with `scanf` and a big output buffer. The JavaScript version reads all numbers at once; prices up to 10^9 are exact in a JavaScript number, so no `BigInt` is needed.

## Testing / Reflection

Let's run the code on Sample 1. We watch the walk find the turn once, then each asked price searched in its own run.

[[visual:mithai-counter-dry-run]]

The walk stops at the drop from 30 to 10, so `t = 4`. Price 10 is below 20 and goes to run 2, where the first middle is already 10. Price 28 goes to run 1 and needs 3 looks before the range is empty. Price 25 is found at the first middle of run 1.

**Time complexity:** O(n) for the walk, once, and O(log n) per asked price, so O(n + q log n) in all. For `n = 10^5` and `q = 2 · 10^5` that is about `10^5 + 2 · 10^5 · 17`, roughly `3.5 · 10^6` steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the prices. The turn is 1 number.

Interesting observations:

- **A turned sorted list is 2 sorted lists.** Find the seam once, and every sorted-list tool works on each part.
- **Repeats can hide the seam.** With `a[0] = a[mid] = a[n - 1]`, no comparison of those 3 says which side the seam is on, and in the worst case only looking at every price finds it.
- **A worst case that is O(n) is fine when it happens once.** The cost to avoid is O(n) per question, not O(n) in total.
- **`a[0]` is a perfect signpost.** Run 1 is at least `a[0]`, run 2 is at most `a[0]`, so 1 comparison picks the run.
- **Membership is forgiving.** "Is `x` there?" works with the plain template even with repeats; "where is the first `x`?" would need first true.

How we tested it:

- The brute force, a scan per asked price, checked every small test.
- Lists that are not turned at all, with repeats, catch choosing run 1 when it is empty.
- Lists of 1 price with a short block of another price, where the turn cuts a run of equal prices, catch the distinct-values turn trick.
- Every turned sample and most random tests catch the plain search over the whole list.
- Turns by 1 and by `n - 1` put the drop right after the first price and right before the last one.
- Prices at 1 and 10^9, and asked prices just below and above the ends, check the comparisons at the edges.
- 10^5 prices with 1.2 · 10^5 absent asked prices catch the O(n · q) scan.

Common mistakes:

- Running the plain binary search over the whole turned list.
- Finding the turn with a binary search built for different values.
- Forgetting the case `t = 0`, so a list that is not turned has an empty run 1.
- Ending run 1 at `t` instead of `t - 1`, which mixes the first price of run 2 into run 1.
- Using `x > a[0]` instead of `x >= a[0]`. Then `x = a[0]` goes to run 2, which may not hold it: in `20 25 30 10 15` the price 20 is only in run 1.
- Scanning the whole list for every question.

Related problems in this chapter: `rotation-count-of-roster` (the turn of a turned list of different values, found by binary search), `rotated-floor-ceil` (the largest price at most `x` and the smallest at least `x` on a turned list, using the same 2 runs) and `first-and-last-roll-call` (first and last copies of a repeated value with first true and last true).

Interview follow-ups:

- **What if the question is "how many trays cost `x`?"** On each run, find the first index with price `>= x` and the first with price `> x` (first true twice); their difference is the count on that run. Add the 2 runs. With repeats, `x = a[0]` can be in both runs, so here you must search both.
- **What if all prices are different?** Then the test "price below `a[0]`" is monotone, and the turn can be found by first true in O(log n). The whole solution becomes O((q + 1) log n), without the walk.
- **What if the list is not given, only a function that tells you the price at an index?** Then the walk costs `n` calls. With repeats you cannot avoid that in the worst case; say so, and offer the O(log n) method for the case where prices are known to be different.
- **What if there are no questions, just 1 price to check?** Then the walk alone is a full scan, and you could simply scan for `x` directly. The split pays off only when there are many questions.
- **What if prices can change between questions?** A changed price can break the sorted order. Then keep the prices in a balanced tree or a hash map of counts instead of a list.

**Revision card:** walk once for the only drop, `t` (or 0); run 1 = `a[0..t-1]`, run 2 = `a[t..n-1]`; if `t > 0` and `x >= a[0]` search run 1, else run 2; closed template; O(n + q log n); with repeats the turn costs O(n) in the worst case, so find it once.

**When repeats make the clever search impossible, pay the linear cost once and let every question after it be logarithmic.**
