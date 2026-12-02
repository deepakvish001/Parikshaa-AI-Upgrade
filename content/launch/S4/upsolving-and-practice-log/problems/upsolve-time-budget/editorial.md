## Problem

**Given `n` unsolved problems with the seconds `t[i]` each needs, answer `q` budgets: for a budget `b`, print the largest number `k` of problems whose times add up to at most `b`, and the smallest total time of `k` problems.**

```
Input:
5 4
2400 900 3600 1500 5400
3000 4800 100000 600

Output:
2 2400
3 4800
5 13800
0 0
```

Sorted, the times are `900 1500 2400 3600 5400`. Budget 3000 fits the 2 shortest, 900 and 1500, in 2400 seconds; adding 2400 more would need 4800. Budget 4800 fits 3 problems in exactly 4800 seconds. Budget 100000 fits all 5 in 13800. Budget 600 fits nothing, so `0 0`.

## Understand The Problem

Upsolving is the habit at the heart of this chapter: after a contest you go back to the problems you could not solve and finish them, with the editorial as a hint ladder. The list of unsolved problems grows quickly, and a break never has time for all of them. So a learner asks a practical question: **with this much time, how many can I finish?** Nisha tries several budgets because she does not know yet how free her holiday will be: maybe 1 hour a day for 10 days, maybe more.

Let's not jump to code. First let's be exact about what is asked.

- **Each problem is picked at most once,** and only whole problems count. Half of a problem is not upsolved.
- **The chosen times must add up to at most `b`.** Equal is fine: a plan that uses exactly the whole budget fits. Sample 1 has the budget 4800, and 900 + 1500 + 2400 is exactly 4800.
- **First the count, then the time.** We want the largest possible count `k`. Among all plans with `k` problems we report the one with the smallest total. That second number tells Nisha how much of the budget is left over.
- **The order of the list does not matter.** She may pick any problems, not only a block at the start of her list.

**Where do the times come from?** From Nisha herself. After each contest she reads the editorial only up to the first hint, guesses how long the rest will take, and writes that number next to the problem. Her guesses are rough, but they are good enough to plan with. The statement does not care how good they are: it treats each `t[i]` as exact. That is a useful habit for any planning question: fix the model first (here, "each problem costs exactly `t[i]`"), solve the model exactly, and only then worry about how close it is to real life.

The shape of the solution, before we know it:

```
read n, q, the times and the budgets -> prepare something -> answer each budget fast -> print q lines
```

### Questions about the input

- How many problems? **From 1 to 2 · 10^5.**
- How many budgets? **From 1 to 2 · 10^5.**
- How long can a problem take? **From 1 to 10^5 seconds,** a little more than a day.
- How big is a budget? **From 1 to 10^11 seconds.** That does not fit in an `int`, so the budget itself must be read as 64-bit.
- Are the times sorted? **No.** They come in any order and can repeat.

### Questions about the output

- What does a line hold? **2 numbers: the count `k` and the total time.**
- What if nothing fits? **Print `0 0`:** 0 problems, 0 seconds.
- How big can the total be? **At most `2 · 10^5 · 10^5 = 2 · 10^10`,** the sum of all times. **That needs 64 bits:** `long long` in C++, `long` in Java. An `int` holds only up to `2,147,483,647`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few budgets by hand.

**Example 1:** Sample 1, times `2400 900 3600 1500 5400`, budgets `3000`, `4800`, `100000`, `600` → `2 2400`, `3 4800`, `5 13800`, `0 0`.

**Why this example?** The times are not sorted, so the plan is not "the first problems in the list". Budget 4800 is exactly a total, which checks that equal fits. Budget 100000 is more than enough for everything, and budget 600 is less than the shortest problem.

**Example 2:** Sample 2, times `100000 100000 100000`, budgets `99999999999`, `250000`, `99999` → `3 300000`, `2 200000`, `0 0`.

**Why this example?** The first budget is near `10^11`, too big for an `int`. The last budget is 1 second short of even 1 problem. All times are equal, so the count is just how many copies fit.

**Example 3:** Sample 3, times `1200 1200 1200 600`, budgets `1800`, `3000`, `1799` → `2 1800`, `3 3000`, `1 600`.

**Why this example?** The shortest problem is last in the list. Budget 1800 fits 600 and 1200 exactly; budget 1799, 1 second less, fits only the 600-second problem.

Let's start with the smallest problem and answer Example 1 by hand, for the budget 3000. If we want as many problems as possible, it feels right to take the quickest ones first:

- Take 900: used 900, count 1.
- Take 1500: used 2400, count 2.
- Next is 2400: 2400 + 2400 = 4800 > 3000. Stop.

So 2 problems in 2400 seconds. For 4800 the same walk goes 900, 2400, 4800, and the next one would make 8400. That is 3 in 4800. For 100000 the walk takes all 5: 13800. For 600 it cannot even take 900, so `0 0`.

Observations:

- **Shortest first is the best plan.** Here is why. Take any plan with `k` problems that fits. If it uses a problem that is longer than some problem it left out, swap them: the count stays `k` and the total gets smaller, so it still fits. Repeat until no swap helps, and the plan is the `k` shortest problems. So if any `k` problems fit, the `k` shortest fit too.
- **The answer for every budget comes from the same sorted list.** The `k` shortest problems do not depend on `b`. Only the stopping point does.
- **The totals of the `k` shortest are prefix sums.** `pre[k] = s[1] + ... + s[k]` for the sorted times `s`. And since every time is at least 1, `pre` strictly grows: `pre[0] < pre[1] < ... < pre[n]`.
- **So each budget asks for the last `k` with `pre[k] ≤ b`.** In a growing array that is a **last true** search, and `pre[k]` is also the smallest total for that `k`, because the `k` shortest are the cheapest `k` problems.

**A wrong turn first.** It is tempting to skip the sort: "take the problems from the top of the list while they fit". On Example 1, budget 3000, the list starts with 2400, then 900 would make 3300 > 3000, so it stops at 1 problem. **But this gives the wrong answer!** The answer is 2: 900 and 1500 fit together in 2400. A long problem at the top of the list blocked 2 short ones. **Lesson: a greedy choice needs a reason, and the reason here is "shortest first". Without sorting, the greedy takes problems in an order that has nothing to do with their cost.** In the mistake log, this is an **algorithm** error.

**A second wrong turn.** Someone sorts and builds the prefix sums correctly, but searches with `pre[k] < b`. On Example 1, budget 4800: `pre[3] = 4800`, and `4800 < 4800` is false, so the search stops at `k = 2` and prints `2 2400`. **But this gives the wrong answer!** Using exactly the whole budget is allowed, so the answer is `3 4800`. **Lesson: copy the comparison from the statement. "At most `b`" is `<=`, and the tests always include a budget that is exactly a total.** In the mistake log, this is an **edge case**.

### Brute force

The plain way follows the hand run, for each budget on its own: sort the times, then take the shortest problems while they fit.

```
for each budget b:
    s = sorted copy of t
    used = 0, cnt = 0
    while cnt < n and used + s[cnt] <= b:
        used += s[cnt], cnt += 1
    print cnt, used
```

It is correct, by the swap argument above: it builds the `k` shortest for the largest `k` that fits.

How slow is it? Each budget sorts `n` numbers, O(n log n), and then walks up to `n` of them. With `n = 6 · 10^4` and `q = 4 · 10^4`, as in our largest tests, that is 4 · 10^4 sorts of 6 · 10^4 numbers, about `4 · 10^4 · 6 · 10^4 · 16 ≈ 4 · 10^10` steps. The C++ version runs for more than 10 seconds against a 1 second limit. Even without the repeated sort, the walk alone is up to `n · q` steps, `1.2 · 10^10` at `n = 6 · 10^4` and `q = 2 · 10^5`.

Where is the waste? The sorted order is the same for every budget, so sorting again is pure repetition. And the running totals `900, 2400, 4800, ...` are also the same for every budget. Only the place where we stop depends on `b`.

### Optimal

**Step 1: sort once.** Sort `t` in increasing order.

**Step 2: prefix sums once.** `pre[0] = 0` and `pre[k] = pre[k - 1] + t[k - 1]` for `k = 1..n` (the list is 0-based here, the counts are 1-based). Keep `pre` in 64 bits.

**Step 3: each budget is a last true search on `pre`.** The test `pre[k] <= b` is true, true, ..., then false, false, ... along `k = 0..n`, because `pre` grows. We use the closed template of this course:

```
lo = 0, hi = n, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pre[mid] <= b: ans = mid, lo = mid + 1
    else: hi = mid - 1
print ans, pre[ans]
```

When the test is true at `mid`, `mid` problems fit, so `mid` is a candidate: save it and look right for a bigger count. When it is false, `mid` and every larger count fail, so look left. Since `pre[0] = 0 ≤ b` for every budget, the search always finds at least `k = 0`, so `ans` never stays `-1` and `pre[ans]` is always a valid index. A budget below the shortest time gives `ans = 0` and prints `0 0` with no special case.

Let's walk Example 1. Sorted, with the prefix sums:

| k | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| t[k - 1] | - | 900 | 1500 | 2400 | 3600 | 5400 |
| pre[k] | 0 | 900 | 2400 | 4800 | 8400 | 13800 |

- Budget 3000: `lo = 0`, `hi = 5`. `mid = 2`, `2400 <= 3000` true, `ans = 2`, `lo = 3`. `mid = 4`, `8400` false, `hi = 3`. `mid = 3`, `4800` false, `hi = 2`. Stop: `2 2400`.
- Budget 4800: `mid = 2` true, `ans = 2`, `lo = 3`; `mid = 4` false, `hi = 3`; `mid = 3`, `4800 <= 4800` true, `ans = 3`, `lo = 4`. Stop: `3 4800`.
- Budget 100000: every test is true, `ans` climbs to 5: `5 13800`.
- Budget 600: `mid = 2` false, `hi = 1`; `mid = 0`, `0 <= 600` true, `ans = 0`, `lo = 1`; `mid = 1`, `900` false, `hi = 0`. Stop: `0 0`.

All 4 match the hand run. The sorted row and the `pre` row are built once and reused by every budget.

**Why is it correct?** By the swap argument, for every `k` the cheapest set of `k` problems is the `k` shortest, with total `pre[k]`. So `k` problems fit in `b` exactly when `pre[k] ≤ b`. Since `pre` is increasing, the counts that fit are `0, 1, ..., K` for some `K`, and the last true search returns that `K`. The smallest total for `K` problems is `pre[K]`, the cost of the `K` shortest.

**The swap argument on Example 3.** Take the times `1200 1200 1200 600` and the budget 1800. The plan "the first 2 problems of the list" costs `1200 + 1200 = 2400`, which does not fit. It uses a 1200-second problem and skips the 600-second one, so swap them: the plan becomes `1200 + 600 = 1800`, still 2 problems, and now it fits exactly. No further swap helps, because the plan already holds the 2 shortest. This is the whole proof in miniature: any plan can be turned into the shortest plan of the same size without getting more expensive.

**Another view: binary search on the answer.** The count also has the shape of the previous chapter's "binary search on the answer". Define `fits(k)` = "the `k` shortest problems take at most `b` seconds". It is true for `k = 0`, and once it turns false it stays false, because adding problems only adds time. So we search for the last `k` with `fits(k)` true. With `pre` built once, `fits(k)` is the single comparison `pre[k] <= b`, which is why the search is so cheap. Without `pre`, each check would add up `k` times and cost O(k), and the search would be O(n log n) per budget, no better than walking.

> **Note:** The swap argument is worth saying out loud in an interview: "if a plan uses a longer problem and skips a shorter one, swapping them keeps the count and lowers the total". It takes 1 sentence, and it turns "I think greedy works" into "greedy works because ...".

**C++.**

```cpp
sort(t.begin(), t.end());
vector<long long> pre(n + 1, 0);
for (int k = 1; k <= n; k++)
    pre[k] = pre[k - 1] + t[k - 1];
// for each budget b (a long long):
int lo = 0, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
// print ans and pre[ans]
```

`pre` is `long long` and so is `b`. In C++ the same answer is `upper_bound(pre.begin(), pre.end(), b) - pre.begin() - 1`, which is fine to use once you can write the loop.

**Java.**

```java
Arrays.sort(t);
long[] pre = new long[n + 1];
for (int k = 1; k <= n; k++)
    pre[k] = pre[k - 1] + t[k - 1];
// for each budget b (a long):
int lo = 0, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
// print ans and pre[ans]
```

`t` is a `long[]`, so `Arrays.sort` on primitives is fast. Read `b` with `nextLong()`: `Integer.parseInt("99999999999")` throws an exception, so an `int` budget fails at once on Sample 2.

**What overflow looks like here.** In our test with 1 · 10^5 problems of about 95000 seconds each, the total of all of them is about `9.5 · 10^9`. With `int` prefix sums, `pre[k]` wraps around after about 22600 problems and turns negative. A negative `pre[mid]` passes `pre[mid] <= b` for every budget, and the wrapped values are no longer in increasing order, so the search lands on a wrong count and prints a wrapped total. Nothing crashes, and the small samples pass, which is why every test plan for prefix sums has a test with large values.

**Complexity boxes.** The brute force is O(q · n log n). Sorting once costs O(n log n). The prefix sums cost O(n). Each budget then costs O(log n), about 18 steps. That is O((n + q) log n) in all. We cannot avoid the sort in general, because the answer depends on the order of the times.

## Writing The Solution

If the sorted table and its `pre` row are clear, the code is short. Sanity checks first:

- Is the list sorted before the prefix sums are built?
- Is `pre[0] = 0`, and is `pre` 64-bit?
- Is the budget read as 64-bit?
- Is the test `pre[mid] <= b`, with `<=`?
- Does the search run `lo = 0..n` and move `lo = mid + 1` after a true?
- Does the output print `ans` and `pre[ans]`, with `0 0` coming out by itself?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have 6 · 10^4 times and 4 · 10^4 budgets, around 800 KB of input, and others have 2 · 10^5 short times or 8 · 10^4 budgets. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**What the tests cover.** The hidden tests have lists whose longest problems come first (they catch skipping the sort), budgets equal to a prefix total and budgets 1 below (they catch `<`), budgets below the shortest problem (`0 0`), budgets above the total of everything (all `n`), equal times, totals near `10^10` (they catch `int` prefix sums), and large lists with many budgets (they catch sorting per budget).

**Test it against the brute force.** A stress test with lists of up to 8 times between 1 and 20 and a few random budgets finds the missing sort and the strict `<` within a handful of runs, and the failing tests it shrinks to are tiny: 2 problems of 2 and 1 seconds with the budget 3, where the answer is `2 3`. The skipped sort still gets `2 3` here by luck, so the loop moves on, while the strict `<` prints `1 1` at once. Like every small test, it cannot see the `int` overflow; that needs the large-value tests on purpose.

[[code-tabs]]

The C++ and Java code match step by step: read and sort the times, build `pre`, then answer each budget with the closed last true search. The C version sorts with `qsort` and a comparator that returns `(x > y) - (x < y)`. JavaScript keeps the times and the prefix sums in `Float64Array`s: a typed array sorts by number, and a 64-bit float holds every whole number up to about `9 · 10^15` exactly, far above our largest total of `2 · 10^10`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the sorted times turn into running totals, and then each budget answered by 1 binary search on those totals.

[[visual:upsolve-budget-dry-run]]

The totals grow to `900 2400 4800 8400 13800`. The 4 budgets stop at `k = 2`, `3`, `5` and `0`, and print `2 2400`, `3 4800`, `5 13800` and `0 0`.

**Time complexity:** O(n log n) for the sort, O(n) for the prefix sums and O(log n) per budget, so O((n + q) log n) in all. For `n = q = 2 · 10^5` that is a few million steps, against about `7 · 10^11` for sorting again for every budget.

**Space complexity:** O(n) for the sorted times and the prefix sums.

Interesting observations:

- **Prove the greedy, then use it.** "Shortest first" is the whole idea, and the swap argument is its proof. Without the proof, it is easy to pick a wrong greedy, like "in list order" or "longest first".
- **Prefix sums of positive numbers are sorted.** That is why we can binary search on them. The same trick answers "how many items fit in a budget" in shops, packing and scheduling problems.
- **The smallest total comes for free.** The `k` shortest problems are both the plan that fits the most and the cheapest plan of that size, so `pre[k]` answers the second question with no extra work.
- **The budget is the overflow trap too.** It is not only the sums: a budget of `10^11` must be read into a 64-bit variable.

**Reading more out of 1 answer.** The 2 printed numbers say more than they seem to. The leftover time is `b - pre[k]`: for the budget 3000 in Example 1 it is `3000 - 2400 = 600` seconds. The next problem in sorted order needs `t[k]` seconds (0-based), here 2400, so Nisha knows she would need `pre[k + 1] - b = 4800 - 3000 = 1800` more seconds to finish 1 more problem. That is the kind of number that helps a real plan: "if I find 30 more minutes, I can do 1 more problem". Both values come from the same `pre` array, again in O(1) once the search is done.

How we tested it:

- The brute force, sorting and walking for every budget, checked every small test.
- Lists with their longest problems first catch skipping the sort.
- Budgets exactly at a prefix total catch the strict `<`.
- Totals near `10^10` catch `int` prefix sums.
- 6 · 10^4 times with 4 · 10^4 budgets catch sorting for every budget.

Common mistakes, each filed under its mistake-log category:

- **Overflow:** prefix sums in `int`, which wrap past `2^31 - 1`. The `wrong-int-prefix` solution does this.
- **Algorithm:** taking the problems in list order without sorting. The `wrong-input-order` solution does this.
- **Edge case:** testing `pre[mid] < b`, which refuses a plan that uses exactly the budget. The `wrong-strict-budget` solution does this.
- **Algorithm:** sorting a copy of the times for every budget. The `wrong-resort-each-budget` solution does this and runs out of time.
- **Overflow:** reading the budget as an `int`.

Use this on your own upsolve list: write the estimated time next to each unsolved problem, and before a free weekend, check how many of the shortest ones fit. Then do them in the order of the hint ladder from this chapter, and log every new mistake you make on the way.

Related problems in this chapter: `upsolve-list-order` (which problems of a contest go on the upsolve list), `weakest-category-in-days` (prefix counts over a mistake log) and `rating-stays-above` (a binary search on suffix minimums, another array made monotone before searching).

Interview follow-ups:

- **What if each problem also has a value, and you want the most value within the budget?** Then shortest first is wrong, and this becomes the 0/1 knapsack problem, solved by dynamic programming in O(n · b) for small budgets.
- **What if problems arrive one by one between budgets?** Keep the times in a balanced structure or a Fenwick tree over time values, so you can find the largest `k` whose `k` smallest times fit, in O(log) per step.
- **What if a budget can be split over 2 people working in parallel?** That is a scheduling problem; the count for a given `k` becomes "can the `k` shortest be split into 2 groups each at most `b`", which needs more than a prefix sum.
- **What if the times can be 0?** Then `pre` is non-decreasing, not strictly increasing, and the last true search still works: it finds the last `k` that fits, which takes every 0-second problem.
- **What if `q` budgets are known in advance and sorted?** Then 1 pointer that moves right through `pre` answers them all in O(n + q) after the sort.
- **What if every time is only an estimate with a range, like 1200 to 2400 seconds?** Plan with the upper ends to be safe, and with the lower ends to see the best case. Each is the same problem on a different list of times, and the 2 answers together give a range for `k`: "at least 3 problems, maybe 5". Sort and build `pre` for both lists once, and each budget costs 2 searches instead of 1.

**Revision card:** sort once; `pre[k]` = total of the `k` shortest, 64-bit; per budget the last `k` with `pre[k] <= b` by the closed template; print `k` and `pre[k]`; O((n + q) log n).

**When the question is "how many fit", take the smallest first, add them up once, and let a binary search find where the budget runs out.**
