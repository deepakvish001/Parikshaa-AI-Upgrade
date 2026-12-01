## Problem

**Given `n` bus stop marks in increasing order and `q` people standing at marks `p`, print for every person the mark of the nearest stop. If 2 stops are equally near, print the smaller mark.**

```
Input:
6 3
-40 -12 0 15 37 60
20 -26 75

Output:
15
-40
60
```

The person at 20 stands between the stops 15 and 37. 15 is 5 metres away, 37 is 17 metres away, so the answer is 15. The person at -26 stands between -40 and -12, and both are 14 metres away: a tie, so we print the smaller mark, -40. The person at 75 is beyond the last stop, so the only choice is 60.

## Understand The Problem

Let's not jump to code. Let's first be sure what "nearest" means and where it can be.

The road is a line. Each stop is 1 number, its mark. A person is 1 number too. The distance between them is **`|a[i] - p|`**, the gap on the line. We want the stop with the smallest gap.

The most useful fact in the statement is easy to miss: **the marks are given in increasing order**. That is what this chapter is about. On a sorted line, the stops to the left of `p` get farther the more left you go, and the stops to the right of `p` get farther the more right you go. So the nearest stop is not just anywhere. It is one of **2 stops**: the last stop before `p`, or the first stop at or after `p`.

Now the details that decide the output:

- **A person can stand on a stop.** Then the gap is 0 and that stop wins.
- **A person can be left of every stop or right of every stop.** Then there is only 1 neighbour.
- **Ties go to the smaller mark.** If `p` is exactly in the middle of 2 stops, the left one is printed.
- **Marks can be negative.** The depot is 0 and the Bengaluru side is negative. The code must not assume `p ≥ 0`.
- **We print a mark, not an index.** The answer is the position of the stop on the road, like `-40`, not "stop number 1".

The shape of the solution, before we know it:

```
read the stops -> for every p: find the stops around p -> compare their distances -> print the nearer mark
```

> **Note:** Before you write a search, say in 1 sentence what index it returns. Here it is "the first stop whose mark is at least `p`". Every later decision, the 2 candidates and the edge cases, follows from that sentence.

### Questions about the input

- How many stops? **From 1 to 10^5.** There is always at least 1 stop.
- Are the marks sorted? **Yes, strictly increasing.** No 2 stops share a mark.
- Can a mark be negative? **Yes, down to -10^9.**
- How many people? **From 1 to 10^5.**
- Can a person stand outside the range of the stops? **Yes.** `p` can be anything from -10^9 to 10^9.

### Questions about the output

- Is there always an answer? **Yes.** With at least 1 stop, there is always a nearest one.
- Can 2 answers be right? **No.** The tie rule picks the smaller mark.
- How big is a distance? **Up to `2 · 10^9`,** from -10^9 to 10^9. That just fits in a 32-bit `int`, but only just, so we keep the marks in 64-bit (`long long`, `long`) out of habit.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** stops `-40 -12 0 15 37 60`, people `20 -26 75` → `15 -40 60`.

**Why this example?** It has a normal case (20, between 2 stops, one clearly nearer), a tie (-26, exactly in the middle), and a person past the last stop (75). It has negative marks and 0. It is small enough to keep in your head.

**Example 2:** 1 stop at `100`, people `-5 100 2000` → `100 100 100`.

**Why this example?** With 1 stop, the answer is always that stop. It tests the 2 sides where there is no neighbour: a person left of everything and a person right of everything, plus a person standing on the stop.

**Example 3:** stops `10 20 30`, people `15 25 0 30` → `10 20 10 30`.

**Why this example?** 2 ties in a row. 15 is 5 from 10 and 5 from 20, so 10. 25 is 5 from 20 and 5 from 30, so 20. A program that gives ties to the right prints `20 30` here and is caught at once.

Let's start from index 0 on Example 1 for the person at 20, and measure every stop:

- `a[0] = -40`: `|-40 - 20| = 60`.
- `a[1] = -12`: `|-12 - 20| = 32`.
- `a[2] = 0`: `|0 - 20| = 20`.
- `a[3] = 15`: `|15 - 20| = 5`.
- `a[4] = 37`: `|37 - 20| = 17`.
- `a[5] = 60`: `|60 - 20| = 40`.

The smallest is 5, at the stop 15. Look at the column of distances: 60, 32, 20, 5, 17, 40. **It goes down, then up.** It goes down while the stops are left of 20 and up once they pass 20. The bottom is always where the stops cross `p`. That is the key observation.

Observations:

- **Left of `p`, the closer stop is the later one.** Right of `p`, the closer stop is the earlier one. So only the last stop before `p` and the first stop at or after `p` can win.
- **"The first stop at or after `p`" is a classic search.** It is the **lower bound** of `p`: the first index `i` with `a[i] ≥ p`. If every stop is left of `p`, it is `n`.
- **The stop before it is `a[i - 1]`,** when `i > 0`.
- **On a tie, the left candidate is the smaller mark,** so the tie rule is just a `<=` in the comparison.

### Brute force

The plain way measures every stop for every person.

```
for each p:
    best = a[0]
    for each stop s in a:
        if |s - p| < |best - p|: best = s
    print best
```

It is clearly correct. It looks at every stop, so it cannot miss the nearest one. It replaces `best` only on a strictly smaller distance, and the stops come in increasing order, so on a tie the earlier, smaller mark stays.

How slow is it? It does `n` steps for each of the `q` people, so `n · q` steps. At the limits that is `10^5 · 10^5 = 10^10` distance checks. A computer does roughly 10^8 to 10^9 simple steps per second, so this needs 10 seconds or more, against a 1 second limit. On small tests it is a perfect checker, and it is our `brute.py`.

> **Note:** The brute force ignores the one fact the statement gives for free: the stops are sorted. When an input is sorted and the brute force does not use it, binary search is the first thing to try.

### Optimal

We need, for every person, the first stop at or after `p`. On a sorted array, ask of every index: **"is `a[index] ≥ p`?"** The answers are `false` for a block of indices on the left and `true` for all the rest, because the marks only grow. The answer is the first `true`. That is exactly what binary search finds by halving.

We use the chapter's one template in its "first true" form, the `lowerBound` of the lesson. The range `[lo, hi]` is **closed**: both ends are still to check. `i` remembers the best answer found so far. The **invariant**, true before every round: every index left of `lo` has `a[index] < p`, every index right of `hi` has `a[index] ≥ p`, and `i` is the first of those right ones (or `n` while there are none). At the start `lo = 0`, `hi = n - 1` and `i = n`: nothing is checked yet, and `n` stands for "past the end".

```
lo = 0, hi = n - 1, i = n           // i = n means "no stop at or after p" so far
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= p:                 // mid is a candidate
        i = mid                     // remember it
        hi = mid - 1                // a smaller candidate can only be left of mid
    else:
        lo = mid + 1                // mid and everything left of it is < p
// now i = the first index with a[i] >= p, or n
```

Each round drops `mid` itself (`hi = mid - 1` or `lo = mid + 1`), so the range gets at least 1 shorter, and the loop ends when `lo = hi + 1`, an empty range. Then every index is either left of `lo` (`< p`) or right of `hi` (`≥ p`), and `i` is the first of the right ones. And `mid = lo + (hi - lo) / 2` never adds 2 big numbers, so it cannot overflow.

> **Note:** Elsewhere you may meet a half-open form of the same search: `hi = n`, `while (lo < hi)`, `hi = mid`, and the answer is `lo`. It finds the same index. This course keeps 1 template, the closed one, so that `lo <= hi`, `mid - 1` and `mid + 1` never have to be thought out again.

Then the 2 candidates:

- If `i == n`, every stop is left of `p`. The answer is `a[n - 1]`.
- If `i == 0`, every stop is at or right of `p`. The answer is `a[0]`.
- Otherwise compare `p - a[i - 1]` (the left gap) with `a[i] - p` (the right gap). If the left gap is **smaller or equal**, print `a[i - 1]`; else print `a[i]`.

Note that we did not need `abs` here. `a[i - 1] < p ≤ a[i]`, so both gaps are already non-negative when written in this order.

Let's walk Example 1 with this. The stops are at indices 0 to 5: `-40 -12 0 15 37 60`.

Person at 20:

- `lo = 0, hi = 5`, `mid = 2`, `a[2] = 0 < 20`, so `lo = 3`.
- `lo = 3, hi = 5`, `mid = 4`, `a[4] = 37 ≥ 20`: a candidate, so `i = 4` and `hi = 3`.
- `lo = 3, hi = 3`, `mid = 3`, `a[3] = 15 < 20`, so `lo = 4`.
- `lo = 4 > hi = 3`, the range is empty, and `i = 4`. The first stop at or after 20 is `a[4] = 37`. Left gap `20 - 15 = 5`, right gap `37 - 20 = 17`. `5 <= 17`, so print 15.

Person at -26:

- `mid = 2`, `a[2] = 0 ≥ -26`: `i = 2`, `hi = 1`.
- `mid = 0`, `a[0] = -40 < -26`, so `lo = 1`.
- `mid = 1`, `a[1] = -12 ≥ -26`: `i = 1`, `hi = 0`. The range is empty.
- `i = 1`. Left gap `-26 - (-40) = 14`, right gap `-12 - (-26) = 14`. `14 <= 14`, a tie, so print the left stop, -40.

Person at 75:

- `mid = 2`, `0 < 75`, so `lo = 3`. `mid = 4`, `37 < 75`, so `lo = 5`. `mid = 5`, `60 < 75`, so `lo = 6`.
- The range is empty and `i` is still `6 = n`. No stop is at or after 75, so print `a[5] = 60`.

The output is `15 -40 60`, as expected. Each person took 3 looks instead of 6. With `n = 10^5`, it takes at most 17 looks instead of 10^5.

**Why is it correct?** The search returns the first `i` with `a[i] ≥ p` because of the invariant: when the range is empty, everything left of `lo` is `< p`, everything from `lo` on is `≥ p`, and `i` is the first of those (or `n`). Any stop left of `a[i - 1]` is farther than `a[i - 1]`, since the marks increase and all of them are below `p`. Any stop right of `a[i]` is farther than `a[i]` for the same reason. So the nearest stop is `a[i - 1]` or `a[i]`, and comparing their gaps with `<=` picks the right one, the smaller mark on a tie.

Now the tempting wrong turns.

The first is to trust `lower_bound` alone. It gives the first stop at or after `p`, and it feels like "the stop where `p` is". **But this gives the wrong answer!** For the person at 20 it returns 37, while 15 is much closer. Half the time the nearest stop is the one before. The lesson: lower bound finds a **position in the order**, not the nearest value. You still have to look at the neighbour on the left.

The second is the tie. Writing `p - a[i - 1] < a[i] - p` looks equally right, and it passes every test without a tie. On -26 in Example 1 it prints -12. The tie rule lives in the operator: `<=` sends ties left, `<` sends them right.

The third is Java's `Arrays.binarySearch`. When the value is missing it returns `-(insertion point) - 1`, not the insertion point. A learner writes `if (i < 0) i = -i;` and forgets the `- 1`. Then `i` is 1 place too far right, and the code compares the wrong 2 stops. On stops `0 10 20` and `p = 4` the true insertion point is 1, but `-i` gives 2, so the code compares 10 and 20 and prints 10, while 0 is nearer. Write your own lower bound, as this chapter suggests, and the problem goes away.

> **Note:** C++ `lower_bound` returns an iterator. Subtract `a.begin()` to get the index. Check `i == n` before you read `a[i]`, and `i == 0` before you read `a[i - 1]`. Those 2 checks are the whole edge-case handling of this problem.

**C++: our own lower bound, then 2 candidates.**

```cpp
int lo = 0, hi = n - 1, i = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= p) { i = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long long ans;
if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
else ans = a[i];
```

The condition is written so that `a[i]` is never read when `i == n`: the `||` stops at `i == n`. And `a[i - 1]` is only read when `i == n` (then `i - 1 = n - 1` is valid) or `i > 0`.

**Java: the same.**

```java
int lo = 0, hi = n - 1, i = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= p) { i = mid; hi = mid - 1; }
    else lo = mid + 1;
}
long ans;
if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
else ans = a[i];
```

Both store the marks in 64-bit. Java collects all the answers in a `StringBuilder` and prints once, because 10^5 separate `println` calls are slow.

## Writing The Solution

If the search and the 2 candidates are clear, this part is short. Sanity checks first:

- Does the search start with `lo = 0`, `hi = n - 1` and `i = n`, so that "past the end" is possible?
- Is the loop `while (lo <= hi)`, is `mid = lo + (hi - lo) / 2`, and does each branch skip `mid` (`hi = mid - 1` or `lo = mid + 1`)?
- Is `i == n` handled before `a[i]` is read?
- Is `i == 0` handled before `a[i - 1]` is read?
- Does a tie go to `a[i - 1]`, with `<=`?
- Is the printed value a mark, not an index?
- Are all `q` answers printed, 1 per line, with fast output?

[[code-tabs]]

All 5 programs run the same lower bound for every person and then compare at most 2 stops. C++, Java and C keep the marks in 64-bit integers. JavaScript numbers hold every value here exactly. Java reads with the `In` reader and prints through a `StringBuilder`; C++ builds the output in a string.

## Testing / Reflection

Let's run the code on Example 1 and watch the range shrink for each person.

[[visual:nearest-stop-dry-run]]

For 20 the search looks at 0, 37 and 15 and ends with `i = 4`. For -26 it looks at 0, -40 and -12 and ends with `i = 1`, where the tie is decided by `<=`. For 75 it looks at 0, 37 and 60, finds no stop at or after 75, and `i` stays at `n = 6`, so the last stop is the answer.

**Time complexity:** O(q · log n), plus O(n) to read the stops. Each search halves a range of `n` stops, so it takes at most about 17 steps for `n = 10^5`. For `q = 10^5` people that is about 1.7 · 10^6 steps, against 10^10 for the brute force.

**Space complexity:** O(n) for the stops. Each search uses only a few variables.

Interesting observations:

- **The distance to a sorted list goes down, then up.** So the minimum sits where the list crosses `p`, and only 2 items can win.
- **Lower bound is a position, not an answer.** Many "nearest", "floor" and "ceiling" questions start with lower bound and then look 1 place left.
- **The 2 ends are the edge cases.** `i == 0` and `i == n` are where the out-of-range bugs hide.
- **The tie rule is 1 character.** `<=` or `<` decides which side wins.
- **Sorted order is free information.** Using it cut 10^5 looks per person down to 17.

How we tested it:

- The brute force, which measures every stop, checked every small test.
- Tests with many exact ties (stops on even marks, people on the odd mark between them) catch `<` instead of `<=`.
- Tests where the stop before `p` is nearer catch a solution that only reads `lower_bound`.
- Tests with people outside the range of stops, on both sides, check `i == 0` and `i == n`.
- Tests with people standing exactly on stops check a gap of 0.
- Tests with marks at -10^9 and 10^9 check negative values and the largest gaps.
- Tests with 10^5 people check that the search, not a scan, is used.

Common mistakes:

- Printing `a[lower_bound]` without checking the stop before it.
- Giving ties to the larger mark with `<`.
- Reading `a[i]` when `i == n`, or `a[i - 1]` when `i == 0`.
- Using Java's `Arrays.binarySearch` and decoding its negative return wrongly.
- Printing the index of the stop instead of its mark.
- Mixing 2 templates: `while (lo <= hi)` with `hi = mid`, which can spin forever when `lo == hi`.

Related problems in this chapter: `best-bid-under-budget` (only the stop at or before `p`: a floor search), `roll-number-lookup` (is `p` exactly a stop, and where), and `k-closest-stalls` (not 1 nearest stop but the `k` nearest, grown outward from the same 2 candidates).

Interview follow-ups:

- **What if ties should go to the larger mark?** Change `<=` to `<`. Nothing else moves.
- **What if the stops are not sorted?** Sort them once in O(n log n), then answer every person as before. For 1 person only, a single O(n) scan is better than sorting.
- **What if stops can open and close during the day?** Keep them in a balanced search tree (`std::set`, `TreeSet`) and use its lower bound; each change and each query is O(log n).
- **What if you need the `k` nearest stops?** Start from the 2 candidates and grow a window outward, or binary search the start of the window. That is `k-closest-stalls`.
- **What if the road is a circle, like a ring road?** Check the gap across the join too: the first stop and the last stop are neighbours across it.

**Revision card:** `i = lowerBound(a, p)`; candidates `a[i - 1]` and `a[i]`; `i == 0` and `i == n` leave 1 candidate; left wins on `p - a[i - 1] <= a[i] - p`; O(log n) per person.

**On a sorted line, the nearest value is always next to where `p` would be inserted: find that place by halving, then look 1 step to each side.**
