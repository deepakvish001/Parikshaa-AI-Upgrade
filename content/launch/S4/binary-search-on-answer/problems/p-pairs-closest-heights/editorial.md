## Problem

**Given `n` altitudes and a number `p` with `2 · p ≤ n`, choose `p` pairs of satellites, each satellite in at most 1 pair, so that the largest difference inside a pair is as small as possible. Print that smallest possible largest difference.**

```
Input:
8 3
41 12 30 27 55 19 33 60

Output:
7
```

Sorted, the altitudes are `12 19 27 30 33 41 55 60`. The pairs `12-19`, `27-30` and `55-60` have climbs 7, 3 and 5, so the largest climb is 7. No choice does better: with a limit of 6, the satellite at 12 is 7 away from its only neighbour, the satellite at 19 is 7 and 8 away from its 2 neighbours, the satellite at 41 is 8 and 14 away from its neighbours, and from `27 30 33` only 1 pair can be made, plus `55-60`. That is only 2 pairs.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem. The final program is about 20 lines, but its check is a greedy, and a greedy is only as good as its proof. We will prove 2 facts that make the short program correct. Let's read the statement 1 piece at a time.

- **Exactly `p` pairs.** Not more, not fewer. But since more pairs can only make things harder, "exactly `p`" and "at least `p`" give the same answer.
- **Every satellite in at most 1 pair.** This is important: a satellite cannot dock twice. 2 pairs that share a satellite are not 2 pairs.
- **Some satellites take part in no test.** We choose `p` pairs out of `n` satellites, so `n − 2p` satellites stay out. Choosing who stays out is part of the problem.
- **The climb of a pair is the difference of the 2 altitudes.** It does not matter which satellite climbs; only the difference counts. Equal altitudes give a climb of 0.
- **We minimise the largest climb, and print only that number.** Not the sum of the climbs, and not the pairs themselves.

> **Note:** In an interview, the phrase "at most 1 pair" is where you should stop and ask. "Can a satellite be in 2 tests?" (no), "Must every satellite be paired?" (no, only `p` pairs), "Can 2 satellites have the same altitude?" (yes). The second answer is the difference between this problem and the easier one where all `n` satellites are paired: there you just pair neighbours after sorting, 1st with 2nd, 3rd with 4th. Here you must also decide whom to leave out.

The shape of the program:

```
read n, p and the altitudes
find the smallest x such that p separate pairs with climbs <= x exist
print x
```

### What a plan looks like

It helps to draw the altitudes on a line. Here is Example 1 after sorting, with the best plan marked:

```
12   19        27  30  33        41             55   60
[-----]        [-----]                          [-----]
  7               3     (out)    (out)            5
```

3 pairs, climbs 7, 3 and 5; 2 satellites stay out. Seen like this, a pair is a short stretch of the line, and the question is how to pick `p` stretches that do not share an end point, so that the longest of them is as short as possible. Notice that every chosen pair in the picture joins 2 satellites that are **next to each other** on the line. That is not luck, and we will prove that a best plan can always be drawn like that.

### Questions about the input

- How many satellites? **From 2 to `10^5`.**
- How many pairs? **At least 1, and `2 · p ≤ n`.** So `p` pairs can always be made.
- Are the altitudes sorted? **No, they come in any order.** Sorting is our job.
- Can altitudes repeat? **Yes.** Then a climb of 0 is possible.
- How big is an altitude? **From 1 to `10^9`.** A difference is at most `10^9 − 1`, which fits in a 32-bit `int`.

### Questions about the output

- What is printed? **1 integer: the smallest possible largest climb.**
- Can it be 0? **Yes,** when `p` pairs of equal altitudes exist (sample 2).
- Is there always an answer? **Yes,** because `2 · p ≤ n`.

Now we have a basic understanding of the problem. Let's work towards the solution.

## Coming Up With The Solution

Let's take a few examples, and for each ask what it teaches.

**Example 1:** `8 3`, altitudes `41 12 30 27 55 19 33 60`. The answer is 7.

**Why this example?** It is unsorted, so it reminds us to sort. Its 2 smallest gaps, `27-30` and `30-33`, both 3, share the satellite at 30, so the "obvious" pairs overlap. And 2 satellites, 33 and 41, must stay out. Every trap of the problem is in it, and it is small enough to keep in your head.

**Example 2:** `6 2`, altitudes `5 9 5 1 9 7`. The answer is 0.

**Why this example?** Repeated altitudes give a climb of 0. Any code that assumes "a climb is at least 1" gets it wrong. It also shows that the chosen pairs need not be close to each other: `5-5` is in the lower half of the list and `9-9` is at the very top, with 7 left out between them, and 1 left out below.

**Example 3:** `5 2`, altitudes `1 1000000000 3 999999990 999999999`. The answer is 2.

**Why this example?** The satellite that must stay out is in the middle of the upper group, not at an end. Pairing the 4 highest or the 4 lowest gives a much worse answer. It also uses the largest altitudes, `10^9`.

**Example 4:** `4 2`, altitudes `1 3 4 6`. The answer is 2.

**Why this example?** Its smallest gap, `3-4`, is a trap: if you grab it first, the remaining pair is `1-6`, a climb of 5. The best plan, `1-3` and `4-6`, does not use the smallest gap at all.

Some observations:

- **Only differences matter, so sort.** After sorting, "close altitudes" means "close positions".
- **The answer is a difference between 2 altitudes,** so it lies between 0 and `highest − lowest`.
- **Grabbing small gaps can block better pairs,** as Example 4 shows. We need something more careful than "take the smallest gap first".
- **If a limit `x` is possible, any bigger limit is possible.** This is the shape that binary search on the answer needs.

### From "smallest largest climb" to "can it be done with x?"

We are asked to minimise a maximum. That is the first pattern of this chapter, "minimise the maximum", and the trick is always the same: fix the maximum and ask whether it can be respected.

**Decision question: can we choose `p` separate pairs so that every pair has a climb of at most `x`?**

Call it `can(x)`. The answer to the problem is the smallest `x` for which `can(x)` is yes.

### Monotonicity in plain words

**If `p` pairs with climbs of at most `x` exist, the same pairs have climbs of at most `x + 1`.** Nothing about the pairs changes; only the limit is looser. So once `can(x)` is yes, every larger `x` is yes, and once `can(x)` is no, every smaller `x` is no. The answers look like `no, no, ..., no, yes, yes, ...`, and we want the first yes: the chapter's "first true".

### Why we still need a search

The walk that we will build below answers "how many separate pairs can we make with limit `x`?" Call that number `f(x)`. For Example 1 it grows like this:

```
x      0  1  2  3  4  5  6  7  8  9 ... 14
f(x)   0  0  0  1  1  2  2  3  4  4 ...  4
```

`f` never goes down as `x` grows: that is the monotonicity above, in numbers. It also jumps only at the neighbour gaps (3, 5, 7, 8) and stops at `n / 2 = 4`. The answer is the first `x` with `f(x) ≥ p = 3`, which is 7. So the walk gives us `f(x)` for 1 value of `x` at a time, and the binary search finds where `f` first reaches `p` with at most 30 walks instead of trying every `x`.

### Choosing lo and hi

- **`lo = 0`.** A climb can be 0 when 2 altitudes are equal, so 0 is a real candidate. Starting at 1 would skip it.
- **`hi = highest − lowest`.** With this limit every pair of satellites is allowed, and `p` pairs exist because `2 · p ≤ n`. So `can(hi)` is surely yes, and we can start with `ans = hi`.
- **No overflow worries here.** Both ends are at most `10^9 − 1`, so even `lo + hi` stays below `2^31 − 1`. We still write `mid = lo + (hi − lo) / 2`, the chapter's template, because it is the habit that saves you in the problems where the range is wider.

### Start from index 0: the check by hand

Now the real question: how do we answer `can(x)`? Let's try Example 1 by hand with `x = 7`, starting from the lowest satellite, index 0 of the sorted list `12 19 27 30 33 41 55 60`.

- Index 0, altitude 12. Its next neighbour is 19: `19 − 12 = 7 ≤ 7`. Pair them. Pairs: 1. Move to index 2.
- Index 2, altitude 27. Next is 30: `30 − 27 = 3 ≤ 7`. Pair them. Pairs: 2. Move to index 4.
- Index 4, altitude 33. Next is 41: `41 − 33 = 8 > 7`. 33 cannot pair with 41. Can it pair with anyone above? Everyone above is even farther. And everyone below is already used. So 33 stays out. Move to index 5.
- Index 5, altitude 41. Next is 55: `55 − 41 = 14 > 7`. 41 stays out. Move to index 6.
- Index 6, altitude 55. Next is 60: `60 − 55 = 5 ≤ 7`. Pair them. Pairs: 3.

3 pairs, so `can(7)` is yes. Now `x = 6`:

- Index 0, 12: `19 − 12 = 7 > 6`. 12 stays out. Index 1.
- Index 1, 19: `27 − 19 = 8 > 6`. 19 stays out. Index 2.
- Index 2, 27: `30 − 27 = 3 ≤ 6`. Pair. Index 4.
- Index 4, 33: `41 − 33 = 8 > 6`. Out. Index 5, 41: `55 − 41 = 14 > 6`. Out. Index 6, 55: `60 − 55 = 5 ≤ 6`. Pair.

Only 2 pairs, so `can(6)` is no, and the answer is 7.

That walk is the whole check:

```
can(x):
    sort h (once, outside)
    i = 0, pairs = 0
    while i + 1 < n:
        if h[i + 1] - h[i] <= x:
            pairs = pairs + 1     # pair i with i + 1
            i = i + 2
        else:
            i = i + 1             # i stays out
    return pairs >= p
```

It looks almost too simple. It only ever pairs **neighbours** in sorted order, and it always pairs **as early as it can**. Both choices need a proof; otherwise we might be throwing away better plans. The next 2 sections are the heart of this ⭐ problem.

### Proof 1: there is a best plan that pairs only sorted neighbours

Take any plan with `p` pairs, all climbs at most `x`. We will turn it into a plan of `p` pairs, all climbs still at most `x`, in which every pair is 2 neighbours of the sorted list.

**Step 1: pair the chosen satellites in order.** Let the `2p` satellites that the plan uses be, sorted, `s1 ≤ s2 ≤ ... ≤ s(2p)`. Make the new pairs `(s1, s2)`, `(s3, s4)`, and so on. Is each new climb at most `x`? Look at the new pair `(s(2j − 1), s(2j))`. The satellites `s1, ..., s(2j − 1)` are an odd number, `2j − 1`, so the old plan cannot pair them only among themselves: at least 1 of them is paired with a satellite from `s(2j), ..., s(2p)`. That old pair has its lower end at most `s(2j − 1)` and its upper end at least `s(2j)`, so its climb is at least `s(2j) − s(2j − 1)`. And its climb is at most `x`. So the new climb is at most `x` too.

**Step 2: close the holes.** Now each new pair is 2 satellites that are next to each other among the chosen ones, but there may be unchosen satellites between them in the full list. Say a pair is `(h[i], h[k])` with `k > i + 1`. The satellites `h[i + 1], ..., h[k − 1]` are not used by any pair (otherwise they would be chosen and lie between `h[i]` and `h[k]` in the sorted order of the chosen ones). Replace the pair by `(h[i], h[i + 1])`. Its climb is `h[i + 1] − h[i] ≤ h[k] − h[i] ≤ x`, and `h[i + 1]` was free. Do this for every pair.

Now every pair is `(h[i], h[i + 1])` for some `i`, the pairs are still separate, there are still `p` of them, and every climb is at most `x`. So **`can(x)` is yes exactly when we can choose `p` separate neighbour pairs with gap at most `x`.**

Let's see Step 1 on Example 4. The plan `(1, 6)` and `(3, 4)` has climbs 5 and 1, largest 5. The chosen satellites sorted are `1 3 4 6`, so the new pairs are `(1, 3)` and `(4, 6)`, climbs 2 and 2: never worse, and here much better.

### Proof 2: pairing as early as possible is never a mistake

Now the problem is: in the row `h[0], h[1], ..., h[n − 1]`, some neighbour pairs `(i, i + 1)` are **allowed** (gap at most `x`). Choose as many separate allowed pairs as possible. Separate means no 2 chosen pairs share an index, so we cannot take both `(i, i + 1)` and `(i + 1, i + 2)`.

Look at the lowest satellite, `h[0]`. In a neighbour plan it can only be in the pair `(0, 1)`.

- **Case 1: the gap `h[1] − h[0]` is more than `x`.** Then `h[0]` cannot be in any pair: its only possible pair is not allowed. Dropping it loses nothing. This is the "stays out" step of the walk.
- **Case 2: the gap is at most `x`.** Take any best plan. If it uses `(0, 1)`, fine. If it does not, then `h[0]` is free. Either `h[1]` is free too, and then adding `(0, 1)` gives 1 more pair, so that plan was not the best (impossible); or `h[1]` is in the pair `(1, 2)`, and then replacing `(1, 2)` by `(0, 1)` keeps the same number of pairs and keeps them separate, because index 0 was free. Either way, some best plan uses `(0, 1)`. This is the "pair them" step.

After either step, what is left is the same problem on a shorter row: from index 1 in case 1, from index 2 in case 2. By the same argument on the shorter row, and so on to the end, **the walk finds the largest number of separate allowed pairs.** So `pairs ≥ p` is exactly `can(x)`.

> **Note:** This "the first element's best move is safe" proof is an **exchange argument**, the main tool for proving greedy algorithms. You take any best solution, change it a little so that it agrees with the greedy's first choice, and show it is still best. Then the greedy's first choice is safe, and you repeat on the rest. Whenever a binary search on the answer has a greedy check, the check needs a proof like this one.

### Why start from the lowest satellite?

The walk starts at the lowest altitude for a reason: an end of the sorted list is the easiest satellite to decide. The lowest satellite has only 1 neighbour, so it has only 1 possible pair in a neighbour plan, and Proof 2 can say for sure whether to take it. A satellite in the middle has 2 possible pairs, left and right, and choosing between them is exactly the hard decision we want to avoid.

The walk could just as well start from the highest satellite and go down: the same proofs, mirrored, show that it finds the same number of pairs. What would be wrong is to start from the middle, or from the smallest gap (the third wrong turn below shows why). **Greedy algorithms on sorted data usually start from an end, where an item has only 1 choice.**

### A wrong turn: count every small gap

A natural first check is: "count the neighbour gaps that are at most `x`; if there are at least `p`, say yes". Run it on Example 1 with `x = 5`: the gaps `27-30` (3), `30-33` (3) and `55-60` (5) are at most 5, so it counts 3 and says yes. The search goes down to 5 and the program prints **5. But this gives the wrong answer!** The answer is 7: the 2 gaps of 3 share the satellite at 30, so they are only 1 pair.

**Lesson: "separate" must be in the check.** When you count pairs, skip both ends of a pair you take. That is the `i = i + 2` in the walk.

### A second wrong turn: the p-th smallest gap

A shortcut without binary search: sort the neighbour gaps and print the `p`-th smallest. In Example 1 the sorted gaps are `3 3 5 7 8 8 14`, so it prints **5. But this gives the wrong answer!** The answer is 7. It is the same mistake as the first wrong turn, hidden inside a sort: the `p` smallest gaps are not always `p` separate pairs.

**Lesson: a binary search on the answer often looks avoidable, until you notice that the check has to respect a rule (here, "no shared satellite") that a plain sort cannot see.**

### A third wrong turn: take the smallest gap first

Another greedy: repeatedly take the pair with the smallest climb among the satellites still free. On Example 4, `1 3 4 6` with `p = 2`, it takes `3-4` first (climb 1), and the only satellites left are 1 and 6, a climb of 5. The program prints **5. But this gives the wrong answer!** The answer is 2.

**Lesson: a greedy that looks locally best can be globally bad.** Our walk is also a greedy, but it is one we proved. When you invent a greedy, try to break it on 4 numbers before you trust it.

### A fourth wrong turn: start at lo = 1

Some learners think "a climb is a difference, so it is at least 1" and start the search at `lo = 1`. On Example 2 the search never tries 0, and the program prints **1. But this gives the wrong answer!** The answer is 0: `5-5` and `9-9`.

**Lesson: justify `lo` from the data.** Equal altitudes are allowed, so 0 is a possible answer, and `lo` must include it.

### A fifth wrong turn: pair 1st with 2nd, 3rd with 4th

If every satellite had to be paired, the answer would be the largest of `h[1] − h[0]`, `h[3] − h[2]`, and so on. Applying that here to the lowest `2p` satellites, Example 3 gives the pairs `1-3` and `999999990-999999999`, a climb of 9. The program prints **9. But this gives the wrong answer!** The answer is 2: leave out 999999990 and pair 999999999 with 1000000000.

**Lesson: when only some items are used, choosing which ones stay out is part of the problem.** The walk makes that choice one satellite at a time.

### A sixth wrong turn: forget to sort

The walk compares `h[i + 1] − h[i]` with `x`. On the unsorted input of Example 1, `41 12 30 27 55 19 33 60`, the first difference is `12 − 41 = −29`, which is "at most" any `x`, even 0. With `x = 0` the walk pairs `41-12`, `30-27` and `55-19` (differences `−29`, `−3` and `−36`), finds 3 pairs, and the search ends at 0. The program prints **0. But this gives the wrong answer!** The answer is 7.

**Lesson: the walk is correct only on sorted input, because both proofs talk about neighbours in sorted order.** When a check relies on order, sort first, and sort once, outside the binary search, not inside every check.

### Brute force

The simplest correct way to use our check is to try every limit from 0 upward:

```
sort h
for x = 0, 1, 2, ...:
    if can(x):
        print x
        stop
```

It is correct, because `can(x)` turns from no to yes exactly at the answer. But how many limits does it try? The answer itself plus 1. If the answer is near `10^9`, which happens when 2 groups of satellites are far apart and some pair must cross the gap, that is `10^9` checks of up to `7 · 10^4` steps each: about `7 · 10^13` steps. Even a tiny answer like `2 · 10^5`, normal for random altitudes when almost everyone must be paired, gives `2 · 10^5 · 7 · 10^4 = 1.4 · 10^10` steps, far too slow for 1 second.

There is also a different brute force that does not trust our proofs at all: try every way to choose `p` separate pairs and take the best. It looks at the lowest-numbered free satellite and tries 2 things: it stays out, or it pairs with each of the other free satellites in turn; then it solves the rest the same way and remembers results for each set of free satellites. With `n` satellites that is exponential, fine for `n = 12`, hopeless for `10^5`. We use exactly that program to test the fast one on small inputs: if Proof 1 or Proof 2 had a hole, the 2 programs would disagree.

### Optimal

Sort once, then binary search the first `x` with `can(x)` yes, with the template, "first true":

```
sort h
lo = 0, hi = h[n - 1] - h[0], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if can(mid):
        ans = mid          # mid works; try a smaller limit
        hi = mid - 1
    else:
        lo = mid + 1       # mid fails; so does every smaller limit
print ans
```

Inside, `can(mid)` is the walk. It also stops early once it has `p` pairs, because more pairs do not change the answer: this is the chapter's advice to put a cap in the check. The loop condition `i + 1 < n` makes sure that `h[i + 1]` exists; when only 1 satellite is left, it cannot form a pair, and the walk ends.

Here it is in C++ and Java, with the walk written inline so that the whole search is in 1 place:

```cpp
sort(h.begin(), h.end());
int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int cnt = 0;
    int i = 0;
    while (i + 1 < n && cnt < p) {
        if (h[i + 1] - h[i] <= mid) {
            cnt++;
            i += 2;
        } else {
            i++;
        }
    }
    if (cnt >= p) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

```java
Arrays.sort(h);
int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int cnt = 0;
    int i = 0;
    while (i + 1 < n && cnt < p) {
        if (h[i + 1] - h[i] <= mid) {
            cnt++;
            i += 2;
        } else {
            i++;
        }
    }
    if (cnt >= p) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Time complexity.** Sorting is `O(n log n)`. The range `0..hi` has at most `10^9` values, so the search makes at most `floor(log2(10^9)) + 1 = 30` checks, and each check is 1 walk of `O(n)`. In the chapter's words: **log(range) × check** = `O(n · log(range))`, about `30 · 10^5 = 3 · 10^6` steps at the limits, plus the sort. **Space:** `O(n)` for the altitudes.

### Both proofs at work on Example 3

Let's see the 2 proofs act on Example 3, sorted `1 3 999999990 999999999 1000000000`, `p = 2`, limit `x = 9`. Suppose a friend proposes the plan `(1, 3)` and `(999999990, 999999999)`, climbs 2 and 9. It respects `x = 9`. The walk takes `(1, 3)`, then looks at `999999990`: its next neighbour `999999999` is 9 away, at most 9, so the walk pairs them too, and it agrees with the friend.

Now take `x = 2`. The friend's plan breaks the limit, but is there another? The walk: `(1, 3)` is allowed (gap 2), pair. Next, `999999990` and `999999999` are 9 apart: `999999990` stays out. Then `999999999` and `1000000000` are 1 apart: pair. 2 pairs, so `can(2)` is yes. With `x = 1`: `1` and `3` are 2 apart, so `1` stays out; `3` and `999999990` are far apart, so `3` stays out; `999999990` stays out; `999999999-1000000000` pairs. Only 1 pair, so `can(1)` is no, and the answer is 2.

Notice what Proof 2 promised in the `x = 2` walk: when the walk reached `999999990`, its only possible pair `(999999990, 999999999)` was not allowed, so dropping `999999990` lost nothing (Case 1); then the pair `(999999999, 1000000000)` was allowed, so taking it was safe (Case 2). Each step of the walk is 1 case of the proof.

### How many checks, exactly?

The range `lo..hi` has `hi + 1` values. Each step of the "first true" template keeps at most half of the current range: if the range has `w` values, the left part `lo..mid − 1` has `(w − 1) / 2` and the right part `mid + 1..hi` has `w / 2`, both rounded down. So after `k` steps at most `w / 2^k` values are left, and the search ends after at most `floor(log2 w) + 1` checks. For `w = 49` (Example 1) that is `5 + 1 = 6`, exactly what the hand run below uses. For `w = 10^9` it is `29 + 1 = 30`.

### Hand run of the optimal search

Example 1: sorted `12 19 27 30 33 41 55 60`, `p = 3`, so `lo = 0`, `hi = 60 − 12 = 48`, `ans = 48`.

- `mid = 0 + (48 − 0) / 2 = 24`. The walk pairs `12-19`, `27-30` and `33-41`, and stops at 3 pairs. Yes: `ans = 24`, `hi = 23`.
- `mid = 11`. Again `12-19`, `27-30`, then `33-41` (8): 3 pairs. Yes: `ans = 11`, `hi = 10`.
- `mid = 5`. `27-30` and `55-60` only: 2 pairs. No: `lo = 6`.
- `mid = 6 + (10 − 6) / 2 = 8`. `12-19`, `27-30`, `33-41`: 3 pairs. Yes: `ans = 8`, `hi = 7`.
- `mid = 6`. 2 pairs, as in the hand run. No: `lo = 7`.
- `mid = 7`. `12-19`, `27-30`, `55-60`: 3 pairs. Yes: `ans = 7`, `hi = 6`.
- `lo = 7 > hi = 6`: stop. Print 7.

6 checks for a range of 49 values. For a range of `10^9` it is at most 30.

## Writing The Solution

The program has 3 parts:

1. Read `n`, `p` and the altitudes, and sort them.
2. Run the "first true" search over `x` in `0..h[n − 1] − h[0]`, with `ans` starting at the top of the range.
3. Inside, the walk: pair `i` with `i + 1` when their gap is at most `mid` and jump by 2, otherwise jump by 1; stop when `p` pairs are found or the list ends.

2 small details are worth a sentence each. First, `ans` starts at `hi`, not at some "impossible" value like `-1`: we proved that `can(hi)` is always yes, so `hi` is a valid answer from the start, and `ans` holds a limit that works at every moment of the search. Second, the walk stops as soon as `cnt` reaches `p`. On a big test where most limits allow many pairs, this cap often ends the walk after a few thousand steps instead of `10^5`, and it costs nothing: once `p` pairs exist, the answer to `can(mid)` is already known.

A few language notes:

- **Python** sorts the list once; the walk is a plain `while` loop. 30 walks over `10^5` altitudes run in well under a second.
- **C++** and **Java** use `int` everywhere: altitudes and differences are below `10^9`. The Java version sorts an `int[]` with `Arrays.sort`, which is fast for primitive arrays.
- **C** sorts with `qsort`; its comparator returns `(x > y) - (x < y)`, because `x - y` could overflow for values near `±10^9` in other problems.
- **JavaScript** sorts an `Int32Array`. A plain array's `sort()` without a comparator sorts numbers **as text**, so `100` would come before `20`; a typed array sorts by value.

[[code-tabs]]

All 5 versions sort once and then run the same search with the same greedy walk.

## Testing / Reflection

Let's watch the search on Example 1: 6 checks, each with the walk's count of pairs.

[[visual:docking-pairs-dry-run]]

**Sanity checks** for any answer:

- If `p = n / 2` and `n` is even, every satellite is paired, and the answer is the largest of `h[1] − h[0]`, `h[3] − h[2]`, ...: our search must agree with that formula.
- If `p = 1`, the answer is the smallest neighbour gap.
- The answer is always 0 or one of the neighbour gaps `h[i + 1] − h[i]` (by Proof 1, the best plan uses only neighbour pairs).
- Making `p` larger can never make the answer smaller.

**Time complexity:** `O(n log n)` for the sort plus `O(n · log(range))` for at most 30 walks. **Space:** `O(n)`.

**Observations to keep:**

- "Minimise the largest climb" is the "minimise the maximum" pattern: fix the maximum `x`, check it, and search for the first `x` that works.
- Sorting turns "close values" into "close positions", and then the best pairs are neighbours. Proof 1 is a tool you will use again: **an odd block of chosen items must send at least 1 pair across its edge**.
- A greedy check needs its own proof. The exchange argument of Proof 2 is the usual way.
- The 2 proofs split the work: Proof 1 shrinks the set of plans we must consider (only neighbour pairs), and Proof 2 shows that a simple rule finds the best plan in that smaller set. Many greedy proofs have this 2-step shape.
- The answer is always one of the neighbour gaps, so you could also binary search over the sorted list of gaps: about 17 checks instead of 30. Same idea, a different range.

**Common mistakes:**

- Counting overlapping gaps (Example 1 gives 5).
- Printing the `p`-th smallest gap (also 5).
- Taking the smallest gap first (Example 4 gives 5).
- Starting at `lo = 1` (Example 2 gives 1).
- Pairing the lowest `2p` satellites in order, without choosing who stays out (Example 3 gives 9).
- Forgetting to sort: the walk on unsorted altitudes pairs satellites that are far apart.

**How the tests catch each mistake:** sample 1 has 2 small gaps that share a satellite, so counting overlapping gaps and printing the `p`-th smallest gap both give 5; sample 2 has repeated altitudes, so `lo = 1` gives 1; sample 3 needs a middle satellite to stay out; an edge test is Example 4, where taking the smallest gap first fails; and the large tests with 2 far groups have answers near `10^9`, so trying every `x` from 0 never finishes.

**Edge cases the tests cover:** 2 satellites (the answer is their difference, up to `999999999`); all altitudes equal; many repeats; input in falling order; the lowest, the highest or a middle satellite left out; `p = 1` and `p = n / 2`; 2 far groups of odd size, where a pair must cross the gap and the answer is near `10^9`; and large tests with `7 · 10^4` to `10^5` altitudes.

**A self-test you can run:** write the exhaustive brute force from above, generate a few hundred small random inputs (`n` up to 12, altitudes up to 50, so that repeats are common), and compare the 2 programs. Small altitudes matter: with values up to `10^9`, random tests almost never have equal altitudes, and the `lo = 1` mistake would pass all of them.

**Interview follow-ups:**

- *Print the pairs too.* Run the walk once more with `x = ans` and record each `(i, i + 1)` it takes.
- *Minimise the sum of the climbs instead of the largest.* Then binary search does not apply; a DP over the sorted list works: `best[i][j]` = the smallest sum using the first `i` satellites and `j` pairs, where the last satellite either stays out or pairs with its neighbour.
- *Teams of 3 instead of pairs.* After sorting, it is still enough to use groups of 3 consecutive satellites (the proof is a little longer than Proof 1), and the walk checks `h[i + 2] − h[i] ≤ x`, jumping by 3.
- *Given `x`, how many tests can run?* That is exactly our check, the walk, without the binary search around it.
- *Many different values of `p` for the same satellites?* Sort once and run a separate binary search for each `p`; each costs `O(n · log(range))`. The answers never go down as `p` grows, which is a good sanity check on the output.

**Reflection: to minimise a maximum, fix the maximum and check it; and when the check is a greedy, prove it with an exchange argument before you trust it.**
