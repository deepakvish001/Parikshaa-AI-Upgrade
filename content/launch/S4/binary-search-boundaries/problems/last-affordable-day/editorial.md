## Problem

**Given `n` daily prices that never go down and `q` budgets, print for each budget `b` the last 1-based day whose price is at most `b`, or `0` if no day is.**

```
Input:
7 3
20 25 25 30 40 40 55
40 24 10

Output:
6
1
0
```

With 40 rupees, days 1 to 6 are fine (day 6 costs exactly 40) and day 7 costs 55, so the answer is 6. With 24 rupees only day 1 fits. With 10 rupees no day fits, so we print 0.

## Understand The Problem

Let's not jump to code. Let's first say in plain words what "the last affordable day" is.

The prices never go down: `p[1] ≤ p[2] ≤ ... ≤ p[n]`. So as the days go by, the crate only gets as expensive or more expensive. If Kamla can afford day 5, she can afford days 1 to 4 too, because they cost the same or less. If she cannot afford day 5, she cannot afford days 6, 7, ... either. So **the affordable days are always a block at the start**: days 1 to `d`, and nothing after. The answer is the end of that block, `d`.

Three things decide the output:

- **A price equal to the budget is affordable.** The statement says so. On sample 1, the budget 40 covers day 6, which costs exactly 40.
- **Equal prices on several days count separately.** Days 5 and 6 both cost 40. The answer is the **last** of them, 6, not the first.
- **If even day 1 is too expensive, print 0.** Not -1, not an empty line: 0.

This is not the same question as "the costliest price within the budget". That question asks for a price, and here we ask for a day. With repeated prices the difference is real: the costliest price within 40 is 40, but the day we want is the last day that has it.

The shape of the solution, before we know it:

```
read prices -> for every budget b: last day with p[d] <= b (or 0) -> print
```

> **Note:** When the answer is "the last index where something holds", check 2 things before you code: is the something monotone (true, then false), and what do you print when it is never true? Here: yes, and 0.

### Questions about the input

- How many days? **From 1 to 5 · 10^4.**
- How many budgets? **From 1 to 5 · 10^4.**
- Are the prices sorted? **Yes, non-decreasing.** Equal neighbours are allowed.
- How big is a price or a budget? **From 1 to 10^9.** An `int` holds both.
- Can a budget be below every price? **Yes.** Then the answer is 0.

### Questions about the output

- How many lines? **Exactly `q`.**
- What is the largest answer? **`n`,** when the budget covers the last day.
- Can 2 answers be right? **No.** The last affordable day is unique.

Short questions, but each one changes the code: `<=` and not `<`, the last copy and not any copy, and `0` when nothing fits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** prices `20 25 25 30 40 40 55`, budgets `40 24 10` → `6 1 0`.

**Why this example?** The budget 40 equals 2 prices at the end of a run, the budget 24 falls between 2 prices, and the budget 10 is below everything. Three different kinds of budget on one small list.

**Example 2:** prices `50 50 50 50 50`, budgets `50 49 100` → `5 0 5`.

**Why this example?** The whole summer has 1 price. A budget of exactly 50 must reach day 5, the end of the run. A search that stops on the first match it sees prints a day in the middle.

**Example 3:** prices `3 6 9 12 15 18`, budgets `18 17 3 1` → `6 5 1 0`.

**Why this example?** Every price is different, and the budgets hit the 2 ends: 18 is the last price, 3 the first, 1 is below it. This is where off-by-one errors on the first and last day show up.

Let's start from index 0 on Example 1 with the budget 40 and just walk:

- day 1: 20 `<= 40`, fine.
- day 2: 25, fine.
- day 3: 25, fine.
- day 4: 30, fine.
- day 5: 40, fine (equal is allowed).
- day 6: 40, fine.
- day 7: 55, **too costly.** The last fine day was 6.

That walk is the brute force. With the budget 24 it stops at day 2 (25 > 24), so the last fine day is 1. With 10 it stops at day 1, so the answer is 0.

Observations:

- **`p[d] <= b` is true on a prefix of the days and false after it.** That is a monotone predicate: true, true, ..., true, false, ..., false.
- **The answer is the last true.** The lesson's last-true template finds it.
- **The prefix can be empty** (budget below day 1) **or the whole list** (budget at least the last price). The template must handle both.
- **Walking from day 1 is O(n) per budget,** and a big budget makes the walk go all the way.

### Brute force

The plain way checks every day for every budget.

```
for each budget b:
    day = 0
    for d = 1 to n:
        if p[d] <= b: day = d
    print day
```

This is clearly correct: it looks at every day and remembers the last one that fits. (Because the prices are sorted, it could stop at the first day that does not fit, but that does not change the worst case.)

How slow is it? Each budget costs `n` checks, so all budgets cost `n · q`. At the limits that is `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` checks. That is several seconds even in C++, and the limit is 1 second. The early-stop version is just as slow when every budget is large, because then the walk always reaches day `n`. On small tests it is a fine checker, and it is our `brute.py`.

### Optimal

We use the lesson's **last-true template**, with the condition `p[mid] <= b`.

```
ans = -1                       // -1 means "no day fits"
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if p[mid] <= b: ans = mid, lo = mid + 1
    else:           hi = mid - 1
print ans + 1
```

When `p[mid] <= b` is true, day `mid + 1` fits, and maybe later days fit too, so we write it down and look right. When it is false, day `mid + 1` is too costly, and so is every later day, so the answer is to the left.

The default `ans = -1` makes the "no day fits" case print `-1 + 1 = 0`, exactly what the statement wants. No special `if` is needed.

Let's walk Example 1 with the budget 40. The prices in 0-based indexes:

```
index: 0  1  2  3  4  5  6
price: 20 25 25 30 40 40 55
```

- `lo = 0, hi = 6`, `mid = 3`, price 30 `<= 40`: true. `ans = 3`, `lo = 4`.
- `lo = 4, hi = 6`, `mid = 5`, price 40 `<= 40`: true. `ans = 5`, `lo = 6`.
- `lo = 6, hi = 6`, `mid = 6`, price 55: false. `hi = 5`.
- `lo = 6 > hi = 5`: stop. Print `5 + 1 = 6`.

The budget 24:

- `mid = 3`, price 30: false. `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, price 25: false. `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, price 20: true. `ans = 0`, `lo = 1`.
- Stop. Print 1.

The budget 10: every look is false (30, 25, 20), `hi` drops to -1, `ans` stays -1, and we print 0.

And Example 2 with the budget 50: `mid = 2` is true, `ans = 2`, `lo = 3`; `mid = 3` true, `ans = 3`, `lo = 4`; `mid = 4` true, `ans = 4`, `lo = 5`; stop. Print 5. The search walked to the end of the run because a match does not stop it.

Example 3 checks the 2 ends of the list. The prices are `3 6 9 12 15 18`, so `n = 6`.

- Budget 18: `mid = 2` (9) true, `lo = 3`; `mid = 4` (15) true, `lo = 5`; `mid = 5` (18) true, `ans = 5`, `lo = 6`. Stop. Print 6, the last day. The loop reached index `n - 1` because `hi` starts at `n - 1`, not `n - 2`.
- Budget 17: the same first 2 looks, then `mid = 5` (18) is false, so `hi = 4`, and `ans = 4` from the look at 15. Print 5.
- Budget 1: `mid = 2` (9) false, `hi = 1`; `mid = 0` (3) false, `hi = -1`. Stop with `ans = -1`. Print 0.

So 1 loop, with no special cases, gives `n`, a middle day and 0.

**Why is it correct?** Because the prices are sorted, `p[i] <= b` is true for `i = 0, ..., d - 1` and false for `i = d, ..., n - 1`, for some `d` from 0 to `n`. The loop keeps 2 promises: every index left of `lo` is true, every index right of `hi` is false, and `ans` is the rightmost true index seen. Each round either moves `lo` past a true index or moves `hi` before a false one, so the range shrinks. When `lo > hi`, the true part and the false part meet, and `ans` is the last true index, `d - 1`, or -1 if `d = 0`. We print `d`.

Now the tempting wrong turns.

The first is a **strict comparison**, `p[mid] < b`. It looks the same in most tests, because a random budget rarely equals a price. **But this gives the wrong answer!** On Example 1 the budget 40 then skips days 5 and 6, which cost exactly 40, and prints 4. The statement says a price equal to the budget is affordable. The lesson: **read "at most" as `<=` and "less than" as `<`, and test with a budget that equals a price.**

The second wrong turn is to **reuse the plain search** and stop when `p[mid] == b`. On Example 1 it happens to work, because the first look that equals 40 is index 5, the last 40. On Example 2 it fails: the first look, index 2, holds 50, and it prints 3 instead of 5. A boundary search never stops on equality; it writes the candidate down and keeps moving towards the boundary.

The third wrong turn is to **search for the wrong boundary and forget to shift**. Some people find the first day that is too costly (the first true of `p[mid] > b`) and print it. That day is 1 after the answer: on Example 1 it prints 7 for the budget 40, and with a budget that covers every day it prints `n + 1`. Both searches are fine, but they answer different questions. The first too-costly day, in 0-based terms, is exactly the number of affordable days. In 1-based terms you must subtract 1.

> **Note:** In C++, `upper_bound(p.begin(), p.end(), b) - p.begin()` is the 0-based index of the first price above `b`, which is the number of affordable days, which is our answer. In Python it is `bisect_right(p, b)`. They give the same answers as our loop. We still write the closed `lo <= hi` loop by hand, because the next problems need conditions that no library call has.

**C++: the last affordable day for 1 budget.**

```cpp
int ans = -1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
out += to_string(ans + 1) + "\n";
```

**Java: the same.**

```java
int ans = -1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
out.append(ans + 1).append('\n');
```

The prices and budgets are at most 10^9, so they fit in an `int`, and `mid = lo + (hi - lo) / 2` never overflows. If the prices could reach 10^18, both would need `long`, and the template would stay the same.

## Writing The Solution

If the example and the loop are clear, this part is short. Sanity checks first:

- Is the condition `p[mid] <= b`, with `<=`?
- On true, is it `ans = mid; lo = mid + 1`, and on false `hi = mid - 1`?
- Does `ans` start at -1, so that "no day" prints 0?
- Is the printed day `ans + 1`?
- Does the loop never stop early on `p[mid] == b`?
- Is the output collected in 1 buffer for `5 · 10^4` lines?

[[code-tabs]]

All 5 programs read the prices once, then for every budget run the last-true search on `p[mid] <= b` with the default -1 and print `ans + 1`. C++ uses `ios::sync_with_stdio(false)`, Java reads with the `In` class and prints 1 `StringBuilder`, and Python reads every token at once.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 budgets.

[[visual:affordable-day-dry-run]]

For the budget 40 the search sees day 4 and day 6 within budget and day 7 too costly, and stops on day 6. For 24 it sees day 4 and day 2 too costly and day 1 fine. For 10 every day it sees is too costly, so `ans` stays -1 and 0 is printed.

**Time complexity:** O((n + q) · log n). Reading is O(n + q), and each budget is 1 binary search of about `log2 n`, so about 16 looks for `n = 5 · 10^4`. In total about `5 · 10^4 · 16 = 8 · 10^5` looks, against `2.5 · 10^9` checks for the brute force.

**Space complexity:** O(n) for the prices.

Interesting observations:

- **Sorted values make "fits the budget" a prefix.** The answer is where the prefix ends.
- **The last true is the first false minus 1.** That is why `upper_bound` gives the count of affordable days directly.
- **The default value carries the empty case.** `ans = -1` turns into the printed 0 without an extra `if`.
- **Equality is where the bugs live.** `<` against `<=`, and stopping on `==`, both fail only when a budget equals a price.
- **The day, not the price.** With repeated prices, "the costliest price within budget" and "the last day within budget" are different questions.

How we tested it:

- The brute force, checking every day, checked every small test.
- Budgets equal to a price at the end of a run catch `<` and the stop on `==`.
- Budgets below the first price check the 0 answer.
- Budgets at least the last price check the answer `n`, catch the first-too-costly shift that prints `n + 1`, and make the walk from day 1 slow.
- The largest tests have `5 · 10^4` days and `5 · 10^4` budgets.

Common mistakes:

- Using `<` instead of `<=`.
- Stopping when `p[mid] == b`.
- Printing the first day over the budget.
- Printing `ans` instead of `ans + 1`, so every day is 1 too early and "no day" prints -1.
- Starting `ans` at 0, so a budget below day 1 prints 1.
- Walking from day 1 for each budget.

Related problems in this chapter: `first-and-last-roll-call` (first true and last true for the same value), `doubling-search-probes` (a different way to find where a value goes in a sorted list), and `rate-card-on-date` (the last change on or before a day, the same last true on a list of dates).

Interview follow-ups:

- **What if the prices could go up and down?** The predicate is no longer monotone. Keep a running maximum of the prices; "every day up to `d` was affordable" is monotone on it, and the same search works.
- **What if you want the first day she cannot afford?** That is the first true of `p[mid] > b`, which is our answer plus 1 (or "never" when it is `n + 1`).
- **What if each budget is for 2 crates?** Compare `2 · p[mid] <= b`. In C++ and Java use a 64-bit product if prices can be large.
- **What if the budgets come sorted too?** Then 1 pointer that only moves forward answers all of them in O(n + q), with no binary search at all.
- **What if you are asked how many days a budget covers in a range of days `l..r`?** Run the same search and clamp: the count is `max(0, min(ans + 1, r) - l + 1)`, because the affordable days are always a prefix.
- **What if days are added at the end during the summer?** Appending a price at least the last one keeps the list sorted, so the same search still works on the longer list.

**Revision card:** last true of `p[mid] <= b` (`ans = mid`, `lo = mid + 1`, else `hi = mid - 1`), default `ans = -1`, print `ans + 1`; equal is affordable; same as `upper_bound`.

**On a sorted list, "the last one that fits" is a last-true search: let the default value speak for the empty case, and test every comparison with an equal value.**
