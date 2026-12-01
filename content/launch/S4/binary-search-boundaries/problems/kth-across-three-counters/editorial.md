## Problem

**Given 3 sorted lists, answer `q` queries. Each query `p1 p2 p3 k` takes the first `p1` values of list 1, the first `p2` of list 2 and the first `p3` of list 3, and asks for the k-th smallest of all the taken values together (equal values count separately).**

```
Input:
4 3 5 2
3 8 8 15
5 8 20
1 9 12 30 31
2 3 4 4
4 0 2 5

Output:
8
9
```

Plan 1 takes `3 8` from heat 1, `5 8 20` from heat 2 and `1 9 12 30` from heat 3. In 1 row that is `1 3 5 8 8 9 12 20 30`, and place 4 holds 8. Plan 2 takes all of heat 1, nobody from heat 2 and `1 9` from heat 3: `1 3 8 8 9 15`, and place 5 holds 9.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem. It looks like the 2-list problems of this chapter with 1 more list, but that 1 more list changes which idea works. So let's read it slowly.

- **3 lists, each sorted.** Each timing counter writes the times in the order the runners finish, so a list never goes down. **Equal times are allowed,** inside a heat and across heats.
- **A plan takes a beginning of each list.** "The first `p1` finishers of heat 1" are `T1[1..p1]`, never a block from the middle. A `p` can be 0, and then that heat gives nobody.
- **Place `k` counts runners, not different times.** In `4 7 7 7 7 9`, place 2 and place 5 both hold 7. **This is important**: we never remove duplicates.
- **`k` is always valid.** `1 ≤ k ≤ p1 + p2 + p3`, so the row is never empty and place `k` exists.
- **The answer is a time.** It is the time of a real picked runner, not a number in between.

> **Note:** In an interview, the k-th smallest of several lists has 2 traps worth 1 question each. Ask "do equal values count separately?" (here yes: place `k` counts runners) and "is the query a beginning of each list, or any block?" (here a beginning). Then say what the answer would be for `7 7`, `7 9`, `4 7` with `k = 2` under each reading: 7 if duplicates count, 9 if they do not.

The shape of the program, before we know the middle:

```
read the 3 lists
for each plan (p1, p2, p3, k):
    find the k-th smallest among T1[1..p1], T2[1..p2], T3[1..p3]
    print it
```

Now we know the input, the output and roughly what happens in between.

### Questions about the input

- How long is a list? **From 1 to `10^5` times.** So a plan can take up to `3 · 10^5` runners.
- How many plans? **Up to `10^5`.** Whatever we do per plan is done up to `10^5` times.
- Are the lists sorted? **Yes, non-decreasing.** Every idea below leans on this.
- Can times repeat? **Yes,** inside 1 list and across lists. Our counts must say exactly "`≤`" or "`<`".
- How big is a time? **From 1 to `10^9`.** It fits in a 32-bit `int`. A count is at most `3 · 10^5`, which fits too. No sums of times are needed.
- Can a `p` be 0? **Yes, even 2 of them.** Then the answer comes from 1 list alone.
- Can `p` be the whole list? **Yes,** `p1 = n1` is allowed.

### Questions about the output

- What is printed? **1 integer per plan, the time at place `k`.**
- Is it always 1 of the picked times? **Yes,** because place `k` of the row holds a picked runner.
- Is it unique? **Yes.** The row is fixed once the plan is fixed, so place `k` holds 1 time.

These questions are short, but each one changes something. "Equal times count separately" fixes our comparisons. "Beginnings" means a plan is just 3 numbers, which is what makes a fast count possible. "A `p` can be 0" means no formula may read `T[p - 1]` without a check.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand first. Every idea below will be tested on them.

**Example 1:** Sample 1, plan 1: `3 8` + `5 8 20` + `1 9 12 30`, `k = 4` → `8`.

**Why this example?** All 3 heats give runners, 2 of them give the time 8, and the answer is a tied time. It is small enough to hold in our head and big enough that every heat matters.

**Example 2:** Sample 2: heats `7 7`, `7 9`, `4 7`, all taken, `k = 2` → `7`, and `k = 6` → `9`.

**Why this example?** 4 copies of 7 come from 3 different heats. Place 2 is the first 7, place 5 the last one. Any count that says "`< 7`" instead of "`≤ 7`" gets this wrong.

**Example 3:** Sample 1, plan 2: `3 8 8 15` + nobody + `1 9`, `k = 5` → `9`.

**Why this example?** Heat 2 gives nobody, and heat 3 gives only 2 of its 5 runners. A method that looks at whole heats sees `5`, `8` and `12` from runners who were not picked.

**Example 4:** Heats `1 2 3`, `10 20 30`, `100 200 300`, all taken: `k = 3` → `3`, `k = 4` → `10`, `k = 9` → `300`.

**Why this example?** The heats do not mix. The answer jumps from the end of heat 1 to the start of heat 2, and `k = 9` is the very last runner. Searches with a wrong upper end break here.

**Example 5:** Sample 3, plan 2: heats `10 20 30`, `5`, `1 2`, all taken, `k = 6` → `30`.

**Why this example?** `k` equals the number of picked runners, so the answer is the largest picked time. It checks that our search range really reaches the end.

Let's solve Example 1 the slowest honest way: put 1 finger on the start of each picked part, and always take the smallest time under a finger. This is merge sort's merge step with 3 fingers.

- Fingers on `3`, `5`, `1`. Take `1` (heat 3). Place 1 is 1.
- Fingers on `3`, `5`, `9`. Take `3` (heat 1). Place 2 is 3.
- Fingers on `8`, `5`, `9`. Take `5` (heat 2). Place 3 is 5.
- Fingers on `8`, `8`, `9`. Take an `8` (heat 1). Place 4 is 8. Stop: the answer is 8.

When we stopped, we had taken the first 2 runners of heat 1's part, the first 1 of heat 2's and the first 1 of heat 3's. Again beginnings, as in the 2-list problems. But now there are **2 free numbers**: once we know how many came from heat 1 and from heat 2, heat 3's share is fixed, but not before.

Observations:

- **The k smallest picked runners are 3 beginnings.** The same argument as for 2 lists: if a runner of heat `h` is among the k smallest, every faster runner of that heat is too.
- **But a split now has 2 free numbers, not 1.** The 2-list trick searched 1 number with 1 monotone test. With 3 lists there is no single number to search.
- **Look at values instead of places.** For a time `v`, let `count(v)` be the number of picked runners with time `≤ v`. When `v` grows, `count(v)` can only grow or stay the same.
- **The answer is the first `v` with `count(v) ≥ k`.** Below the answer, fewer than `k` runners are that fast; at the answer, at least `k` are.
- **Counting is easy because a plan takes beginnings.** In heat `h`, the picked runners with time `≤ v` are the first `min(p_h, u_h(v))`, where `u_h(v)` is how many runners of the **whole** heat have time `≤ v`.

### Why the 2-list split does not carry over

It is worth seeing exactly where the 2-list idea stops. With 2 lists, a guess "`i` from list 1" fixed everything, because `j = k - i`. The guess was checked with 2 cross comparisons, and 1 of them, `B'[j - 1] ≤ A'[i]`, only got easier as `i` grew. That 1 monotone test is what binary search needs.

With 3 lists, a guess is a pair `(i1, i2)`, and then `i3 = k - i1 - i2`. To check it we need every last-taken runner to be at most every first-left-out runner of the other 2 heats: 6 cross comparisons. Now ask: "is `i1` too small?" The answer depends on `i2`. On Example 1, the right split is `(2, 1, 1)`. Fix `i2 = 0`: then `i1` can be at most 2, so heat 3 must give at least 2 runners, `1` and `9`, and `9` is slower than heat 2's left-out `5`. Every guess with `i2 = 0` fails, whatever `i1` is, for a reason that has nothing to do with `i1`. There is no single number whose test is "false, false, ..., true, true".

You could fix `i1` and solve a 2-list problem for the rest, and search `i1` from the outside. But the outer test needs to know whether the best inner split is consistent with `i1`, and writing it correctly with ties and empty heats is harder than the whole problem. The value view below needs none of this.

### A wrong turn: merge 2 heats first

A natural idea after the 2-list problems: "merge heat 1 and heat 2 once at the start; then every plan is a 2-list problem, the merged list against heat 3". Run it on Example 3. The merge of the whole heats 1 and 2 is `3 5 8 8 8 15 20`. Plan 2 takes `p1 + p2 = 4` runners from heats 1 and 2, so we take the first 4 of the merged list: `3 5 8 8`. With heat 3's `1 9`, the row is `1 3 5 8 8 9` and place 5 is 8. The program prints **8. But this gives the wrong answer!** The answer is 9.

**Lesson: the first `p1 + p2` of a merged list are not "the first `p1` of 1 list plus the first `p2` of the other".** The merged beginning took `5` from heat 2, where the plan took nobody. A merge done once only fits plans that take whole lists.

### A second wrong turn: count with `<`

Suppose we search the value `v` and count with the chapter's "first index with time `≥ v`" in each picked part. That index is the number of times **`< v`**, not `≤ v`. Run it on Example 1: the times `< 8` are `3`, `5` and `1`, so the count is 3 at `v = 8`, less than `k = 4`. At `v = 9` the times `< 9` are `3 8`, `5 8`, `1`: 5. So the first `v` whose count reaches 4 is 9. The program prints **9. But this gives the wrong answer!** The answer is 8.

**Lesson: the k-th smallest is the first `v` with "how many are `≤ v`" at least `k`.** Counting `< v` finds the first `v` just above the answer: it is off by 1 whenever the answer is a real time, which is always. Use the "first index with time `> v`" boundary for the count.

### A third wrong turn: count the whole heat

Another slip is to count every runner of a heat with time `≤ v`, forgetting the plan. Run it on Example 3, where `p2 = 0` and `p3 = 2`: at `v = 8`, the whole heats have 3, 2 and 1 runners with time `≤ 8`, so the count is 6, at least `k = 5`, and the answer comes out at most 8. The program prints **8. But this gives the wrong answer!** The answer is 9.

**Lesson: a plan's count in heat `h` is `min(p_h, u_h(v))`.** The `min` cuts the count at the plan's beginning. Without it, unpicked runners join the row.

### Brute force

The plainest correct idea: for each plan, copy the 3 picked beginnings into 1 list, sort it, and take place `k`.

```
for each plan (p1, p2, p3, k):
    picked = T1[1..p1] + T2[1..p2] + T3[1..p3]
    sort picked
    print picked[k - 1]       (0-based)
```

It is clearly correct: sorting builds the exact row from the statement.

How slow is it? A plan can take `3 · 10^5` runners; sorting them costs about `3 · 10^5 · 18 ≈ 5.4 · 10^6` steps. With `10^5` plans that is about `5.4 · 10^11` steps. Even our large tests, with `2 · 10^4` plans of about `5 · 10^4` runners each, make this far more than `10^10` steps; the C++ version runs for more than 4 seconds on every one of them, against a limit of 1 second.

The 3-finger walk from the hand run avoids the sorting, but it still takes `k` steps per plan, up to `3 · 10^5`, so up to `3 · 10^10` steps for `10^5` plans. Also too slow.

### Better

Now let's use the observations: search the answer **value**.

**The predicate.** `good(v)` = "`count(v) ≥ k`", with `count(v) = min(p1, u1(v)) + min(p2, u2(v)) + min(p3, u3(v))`. Each `u_h(v)` is 1 boundary search on heat `h`: the first index whose time is `> v`. As `v` grows, each `u_h(v)` can only grow, so each `min` can only grow, so `count(v)` can only grow. So `good` looks like `false ... false true ... true` over `v = 1, 2, 3, ...`: a first true search.

**The bounds.** We need a `lo` where the answer cannot be smaller and a `hi` where `good` is surely true.

- `lo = 1`: every time is at least 1, so the answer is at least 1.
- `hi = 10^9`: every time is at most `10^9`, so `count(10^9) = p1 + p2 + p3 ≥ k`, and `good(10^9)` is true. That is also a safe default for `ans`.

Tighter bounds work too, but they cost care. The tightest are the smallest picked time, the minimum of `T_h[0]` over the heats with `p_h > 0`, and the largest picked time, the maximum of `T_h[p_h - 1]` over the same heats. Both need a check for every heat with `p_h = 0`, because `T_h[p_h - 1]` would then be `T_h[-1]`: in C++ that is undefined behaviour, in Java an exception, and in Python silently the **last** time of the whole heat. The fixed bounds `1` and `10^9` cost about 4 extra steps per plan and remove all 3 risks at once. **A bound you can prove from the constraints is better than a bound you have to compute.**

**The first true `v` is a real picked time.** Let `v*` be the first true. Then `count(v* - 1) < k ≤ count(v*)`, so `count` grew between `v* - 1` and `v*`. The only way it grows is that some picked runner has time exactly `v*`. So `v*` is a picked time. And place `k` holds `v*`: fewer than `k` picked runners are faster than `v*` (they are counted in `count(v* - 1)`), and at least `k` are at most `v*`. So the runner at place `k` has time exactly `v*`.

In pseudocode, for 1 plan:

```
lo = 1, hi = 10^9, ans = 10^9
while lo <= hi:
    mid = lo + (hi - lo) / 2
    have = 0
    for each heat h:
        have += first index in T_h[0 .. p_h - 1] with time > mid     (that many are <= mid)
    if have >= k: ans = mid; hi = mid - 1
    else: lo = mid + 1
answer = ans
```

The inner "first index with time `> mid`" is the chapter's first true search on the picked part `T_h[0 .. p_h - 1]`, with the default `p_h`: if no picked time is above `mid`, all `p_h` of them are at most `mid`. When `p_h = 0`, the part is empty and the default 0 comes back at once.

Let's watch the range shrink on Example 1 (plan `2 3 4`, `k = 4`). At first `lo = 1` and `hi = 10^9`. `mid = 500000000`: all 9 picked runners are at most that, `have = 9 ≥ 4`, so `hi = 499999999`. Every step halves the range while `mid` is still far above every time: `250000000`, `125000000`, and so on, each with `have = 9`. Only at step 25, `mid = 29`, does the count first drop below 9 (to 8, because the time 30 is now above `mid`). Then `mid = 14` gives 7, `mid = 7` gives 3 (false, `lo = 8`), `mid = 10` gives 6, and `mid = 8` gives 5: true, `hi = 7`, stop with `ans = 8`. That is 29 steps, and the first 24 of them learn nothing new, because the range is mostly empty numbers that are nobody's time.

Seen another way, only 2 counts decide the answer: `count(7) = 1 + 1 + 1 = 3`: false. `count(8) = 2 + 2 + 1 = 5`: true. So the first true is `v* = 8`, which is the time at place 4.

**How fast is it?** About 30 steps for the range `1..10^9`, and each step does 3 boundary searches of about 17 steps each: about `30 · 3 · 17 = 1530` steps per plan. For `10^5` plans that is about `1.5 · 10^8` simple steps. In C++ that fits in the limit; in Python it is far too slow, around a minute. So let's look for something leaner.

### Optimal

2 things in the better idea are wasted.

1. **We search over `10^9` values, but the answer is always 1 of the `N = n1 + n2 + n3` times.** So put all times into 1 sorted array `G` and search over the index `t` of `G` instead. That is about 19 steps, not 30.
2. **We recount `u_h(v)` with a fresh boundary search at every step, for every plan.** But `u_h(G[t])`, "how many runners of the whole heat `h` have time `≤ G[t]`", does not depend on the plan at all. Compute it **once**, for every `t`, into arrays `c1`, `c2`, `c3`. Then a plan's count at `t` is 3 lookups and 3 `min`s: O(1).

**Building `G` and the `c` arrays.** Sort all `N` times into `G`. Then walk `t` from 0 to `N - 1` with 1 finger per heat: before reading `c1[t]`, move heat 1's finger forward while its time is `≤ G[t]`. The finger only moves forward, so all 3 fingers together move at most `N` times. That is O(N) after the sort.

For Example 1, `G = 1 3 5 8 8 8 9 12 15 20 30 31` (`N = 12`):

| t | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G[t] | 1 | 3 | 5 | 8 | 8 | 8 | 9 | 12 | 15 | 20 | 30 | 31 |
| c1[t] | 0 | 1 | 1 | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 4 |
| c2[t] | 0 | 0 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| c3[t] | 1 | 1 | 1 | 1 | 1 | 1 | 2 | 3 | 3 | 3 | 4 | 5 |

Equal values of `G` get equal `c` values, because each `c` counts "`≤ G[t]`", and `G[3] = G[4] = G[5] = 8`.

Read 1 column as a sentence. At `t = 7`, `G[7] = 12`: heat 1 has 3 runners at most 12 (`3 8 8`), heat 2 has 2 (`5 8`) and heat 3 has 3 (`1 9 12`). The plan `(2, 3, 4)` sees `min(2, 3) = 2`, `min(3, 2) = 2` and `min(4, 3) = 3` of them, so 7 of its picked runners are at most 12. The column holds facts about whole heats; the `min` turns them into facts about 1 plan.

**The predicate on `t`.** `good(t)` = "`have(t) ≥ k`" with

```
have(t) = min(p1, c1[t]) + min(p2, c2[t]) + min(p3, c3[t])
```

`G` is sorted, so `c1[t]`, `c2[t]`, `c3[t]` never go down as `t` grows, and neither does `have(t)`. And `good(N - 1)` is always true: `G[N - 1]` is the largest time of all, so `c_h[N - 1] = n_h` and `have(N - 1) = p1 + p2 + p3 ≥ k`. So we search `t` over `[0, N - 1]` with the default `ans = N - 1`, and the answer is `G[ans]`.

**Why `G[ans]` is right, even with ties.** `have(t)` is exactly `count(G[t])` from the better idea. Let `t*` be the first true. If `t* > 0` and `G[t* - 1] = G[t*]`, then `have(t* - 1) = have(t*)`, which would make `t* - 1` true too: impossible for the **first** true. So either `t* = 0` or `G[t* - 1] < G[t*]`. In both cases every time below `G[t*]` is at most `G[t* - 1]` (or there is none), so fewer than `k` picked runners are faster than `G[t*]`, while at least `k` are at most `G[t*]`. That is exactly the statement that place `k` holds `G[t*]`. The search over the index finds the same `v*` as the search over values, just in fewer steps.

Let's run plan 1 of Example 1: `p = (2, 3, 4)`, `k = 4`. `lo = 0`, `hi = 11`, `ans = 11`.

- `mid = 5`, `G[5] = 8`: `have = min(2, 3) + min(3, 2) + min(4, 1) = 2 + 2 + 1 = 5 ≥ 4`. True: `ans = 5`, `hi = 4`.
- `mid = 2`, `G[2] = 5`: `have = 1 + 1 + 1 = 3`. False: `lo = 3`.
- `mid = 3`, `G[3] = 8`: `have = 2 + 2 + 1 = 5`. True: `ans = 3`, `hi = 2`.
- `lo = 3 > hi = 2`: stop. The answer is `G[3] = 8`.

And plan 2, Example 3: `p = (4, 0, 2)`, `k = 5`.

- `mid = 5`, `G[5] = 8`: `have = min(4, 3) + min(0, 2) + min(2, 1) = 3 + 0 + 1 = 4`. False: `lo = 6`.
- `mid = 8`, `G[8] = 15`: `have = 4 + 0 + 2 = 6`. True: `ans = 8`, `hi = 7`.
- `mid = 6`, `G[6] = 9`: `have = 3 + 0 + 2 = 5`. True: `ans = 6`, `hi = 5`.
- Stop. The answer is `G[6] = 9`.

The `min(0, 2) = 0` is where the plan's empty heat 2 enters, and `min(2, ...)` keeps heat 3's runners after the second one out. These are exactly the 2 things the third wrong turn forgot.

Example 2 checks the ties: `G = 4 7 7 7 7 9`, and with all runners taken `have` is `1, 5, 5, 5, 5, 6` for `t = 0..5`. For `k = 2` the first true is `t = 1`, `G[1] = 7`. For `k = 6` it is `t = 5`, `G[5] = 9`. The `c` arrays count `≤`, so all 4 copies of 7 are counted at the first 7.

Example 5, the last place: `G = 1 2 5 10 20 30`, all taken, `k = 6`. `have(t) = t + 1`, so only `t = 5` is true: the default `ans = N - 1 = 5` gives `G[5] = 30`. The search probes `t = 2` (false), `t = 4` (false) and `t = 5` (true), and `ans = 5` is the same index as the default: the last place is reached, never skipped.

**Here is the program's core in C++.** First the precomputation, then 1 plan.

```cpp
vector<int> G;
G.insert(G.end(), L1.begin(), L1.end());
G.insert(G.end(), L2.begin(), L2.end());
G.insert(G.end(), L3.begin(), L3.end());
sort(G.begin(), G.end());
int N = (int)G.size();
vector<int> c1(N), c2(N), c3(N);
int x1 = 0, x2 = 0, x3 = 0;
for (int t = 0; t < N; t++) {
    int v = G[t];
    while (x1 < n1 && L1[x1] <= v) x1++;
    while (x2 < n2 && L2[x2] <= v) x2++;
    while (x3 < n3 && L3[x3] <= v) x3++;
    c1[t] = x1;
    c2[t] = x2;
    c3[t] = x3;
}
// 1 plan (p1, p2, p3, k):
int lo = 0, hi = N - 1, ans = N - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int have = min(p1, c1[mid]) + min(p2, c2[mid]) + min(p3, c3[mid]);
    if (have >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
// the answer is G[ans]
```

**And in Java.**

```java
int N = n1 + n2 + n3;
int[] G = new int[N];
System.arraycopy(L1, 0, G, 0, n1);
System.arraycopy(L2, 0, G, n1, n2);
System.arraycopy(L3, 0, G, n1 + n2, n3);
Arrays.sort(G);
int[] c1 = new int[N], c2 = new int[N], c3 = new int[N];
int x1 = 0, x2 = 0, x3 = 0;
for (int t = 0; t < N; t++) {
    int v = G[t];
    while (x1 < n1 && L1[x1] <= v) x1++;
    while (x2 < n2 && L2[x2] <= v) x2++;
    while (x3 < n3 && L3[x3] <= v) x3++;
    c1[t] = x1;
    c2[t] = x2;
    c3[t] = x3;
}
// 1 plan (p1, p2, p3, k):
int lo = 0, hi = N - 1, ans = N - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int have = Math.min(p1, c1[mid]) + Math.min(p2, c2[mid]) + Math.min(p3, c3[mid]);
    if (have >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
// the answer is G[ans]
```

`Arrays.sort` on an `int[]` is fine here: the times come from the input, and the sort runs once.

> **Note:** The lesson's other way to write first true uses `lo < hi` over a half-open range `[lo, hi)`. In this problem it would search `[0, N)` and could skip the `ans` variable, because the last index is always true. We keep the closed form `lo <= hi` with an explicit `ans = N - 1`, the same template as every other search in this chapter.

**How much work is this?** Sorting `N ≤ 3 · 10^5` times once: about `5.5 · 10^6` steps. The walk for `c1`, `c2`, `c3`: about `N` finger moves. Then about 19 probes of O(1) per plan: about `1.9 · 10^6` probes for `10^5` plans. In total a few million steps, against `1.5 · 10^8` for the better idea and far more than `10^10` for the brute force.

**A partition idea also exists.** For 2 lists we searched the split directly. For 3 lists there is a known "throw away a third" method: compare the `(k/3)`-th picked time of each heat, drop the first `k/3` runners of the heat with the smallest one, lower `k`, and repeat. It is correct and needs about `log_{3/2} k` rounds, but every round must handle heats shorter than `k/3` and equal times, and each case is a chance for a bug. The value search needs no such cases: 1 monotone count and 1 template.

## Writing The Solution

If the count, its `min`s and the default are clear, the code is short. Sanity checks first:

- Is `G` sorted, with all `N = n1 + n2 + n3` times?
- Do the `c` walks move a finger while the time is `≤ G[t]` (not `<`)?
- Does each plan's count use `min(p_h, c_h[t])` for all 3 heats?
- Is the search over `[0, N - 1]` with `ans = N - 1` as the default?
- Do we print `G[ans]`, a time, and not `ans`, an index?
- Does sample 1 give 8 and 9, and sample 2 give 7, 9, 4?

**About memory.** `G` and the 3 `c` arrays are 4 arrays of up to `3 · 10^5` ints, about 4.8 MB. The 3 input lists add 1.2 MB. Far below the 256 MB limit.

**About the input.** Up to `3 · 10^5` times and `4 · 10^5` plan numbers. In C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` and build the output in 1 string; in Java the `In` class and a `StringBuilder`; in Python read everything with `sys.stdin.buffer.read().split()` and write the answers once at the end.

**What each version does.** Python sorts `L1 + L2 + L3` and walks the fingers in plain loops; it writes the 3 `min`s as conditional expressions, which are cheaper than calling `min` in a tight loop. The C version keeps the 3 lists and the 3 `c` arrays in arrays of pointers and sorts with `qsort`. JavaScript uses `Int32Array`, whose `sort` is numeric (a plain array's `sort` would compare the times as strings, and `10` would come before `9`).

**A second check that costs nothing.** The better idea, the value search over `1..10^9`, is slower but uses completely different code: no `G`, no `c` arrays, only 3 boundary searches. Running it next to the optimal program on random tests checks the precomputation: if the `c` walk has a `<` where a `≤` belongs, or an index is shifted by 1, the 2 programs disagree on the first test with a tie.

**Test it against the brute force.** A stress loop with heats of 1 to 6 runners, times from only 3 to 7 values, random plans with some `p = 0`, and `k` from 1 to the total, finds every wrong turn above in a few tries. Use few distinct times on purpose: the `<` versus `≤` bug only shows when times tie.

[[code-tabs]]

All 5 versions sort all times once, build the 3 count arrays with 1 finger walk, and answer every plan with the same closed first true search over the index of `G`.

## Testing / Reflection

Let's run the code on Sample 1 and watch every probe and every answer.

[[visual:three-counters-dry-run]]

Plan 1 probes `G[5] = 8` (5 picked runners at most 8: true), `G[2] = 5` (3: false) and `G[3] = 8` (5: true), and answers `G[3] = 8`. Plan 2 probes `G[5] = 8` (4: false), `G[8] = 15` (6: true) and `G[6] = 9` (5: true), and answers 9. Each probe is 3 lookups and 3 `min`s.

**Time complexity:** O(N log N) once for sorting the `N = n1 + n2 + n3` times, O(N) for the 3 count arrays, then O(log N) per plan: about 19 probes of O(1) each. In total O(N log N + q log N).

**Space complexity:** O(N) for `G`, `c1`, `c2` and `c3`, and O(1) extra per plan.

Interesting observations:

- **With 3 lists the split has 2 free numbers,** so the split search of 2 lists does not carry over. Searching the value has 1 free number again.
- **A count that grows with the value is the whole key.** `count(v)` never goes down, so the k-th smallest is the first `v` with `count(v) ≥ k`.
- **The first true value is always a real element,** because the count only grows at real elements. That is why we may search over `G` instead of `1..10^9`.
- **"Beginnings" make the count cheap.** Because a plan takes the first `p` of a heat, its count is `min(p, c[t])`: a value that does not depend on the plan, cut at the plan's `p`.
- **The same trick would also solve the 2-shelf problem.** In `median-of-two-shelves-segments` each stretch is a block `l..r`, and the count in a block is `clamp(c[t], l - 1, r) - (l - 1)`, still a function of a precomputed `c[t]`. So "search over `G` with precomputed counts" works there too; the split search is simply shorter for 2 lists.
- **Precompute what does not depend on the query.** `c1[t]`, `c2[t]`, `c3[t]` are the same for all `10^5` plans, so computing them once turns 3 boundary searches per probe into 3 lookups.

How we tested it:

- The brute force, copying and sorting, checked every small test.
- Heats with many equal times, inside and across heats (like `2 2 9`, `2 9 9`, `1 2 9`), catch counting with `<`.
- Plans with small `p` on long heats, and plans with 2 of the `p` equal to 0, catch counting whole heats.
- Heats that do not mix, in both orders, put the answer at the end of 1 heat or the start of the next.
- `k = 1` and `k = p1 + p2 + p3` check both ends of the search, and times `1` and `10^9` check the extreme values.
- Tests with `n1 = n2 = n3 = 10^5`, a test with `10^5` plans, and large tests with `2 · 10^4` plans over long beginnings check the limits and catch the copy-and-sort brute force.

Common mistakes:

- Counting the times `< v` (the first index with time `≥ v`) instead of `≤ v`: the answer comes out 1 too high, or 1 distinct time too high.
- Forgetting the `min(p, c[t])`, so unpicked runners join the row.
- Merging 2 heats once and treating every plan as a 2-list problem.
- Searching `t` only up to `N - 2`, or starting `ans` at an index that is not always true.
- Printing the index `ans` instead of the time `G[ans]`.
- In JavaScript, sorting a plain array of numbers without a compare function.

Related problems in this chapter: `median-of-two-shelves-segments` (2 lists, any stretch of each, solved by the split search), `last-affordable-day` (a last true over 1 sorted list), `admission-cutoff-ties` (the k-th of 1 list and its ties) and `first-and-last-roll-call` (the 2 boundaries `≥` and `>`). From the previous chapter, `kth-of-two-sorted-lists` is the 2-list version of this problem.

Interview follow-ups:

- **What if there are `m` lists instead of 3?** The same search works with `m` count arrays: O(m) per probe, O(q · m · log N) in all, and O(m · N) memory. For large `m`, search the value and count with 1 boundary search per list instead, to save memory.
- **What if a plan takes any block `l..r` of each heat, not a beginning?** The count in heat `h` becomes `clamp(c_h[t], l - 1, r) - (l - 1)`: the runners `≤ G[t]` among places `l..r`. It still grows with `t`, so the same search works.
- **What if the k-th largest is wanted?** It is the `(p1 + p2 + p3 - k + 1)`-th smallest.
- **What if the times are huge, up to `10^18`?** The value search then needs about 60 steps and 64-bit types (`long long`, `long`), but the search over `G` stays at about 19 steps.
- **What if all plans are known in advance?** Then they could be sorted by `k`, or answered in any order; it does not help here, because each probe is already O(1). Offline tricks pay off when a probe is expensive.
- **What if the lists change between plans?** The `c` arrays would have to be rebuilt. With rare changes that is fine; with frequent ones, a Fenwick tree over the compressed times answers "how many `≤ v`" after each change.

**Revision card:** the k-th smallest is the first `v` with `count(v) ≥ k`, where `count(v) = Σ min(p_h, c_h(v))`; the answer is always a real time, so search over the sorted array `G` of all times with precomputed `c1`, `c2`, `c3` (counts `≤ G[t]`), default `ans = N - 1`; O(N log N + q log N).

**When a split has too many free numbers to search, search the answer value instead: a count that only grows turns "the k-th element" into "the first value whose count reaches k", and precomputing everything that does not depend on the query makes each probe O(1).**
