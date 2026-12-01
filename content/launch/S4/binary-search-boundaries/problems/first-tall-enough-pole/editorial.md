## Problem

**`n` poles stand along a road with heights `a[1..n]`, in road order and not sorted. For each of `q` requests `h`, print the number of the first pole (the smallest `i`) with `a[i] ≥ h`, or -1 if no pole is that tall.**

```
Input:
6 5
4 9 3 12 7 15
8 4 13 20 10

Output:
2
1
6
-1
4
```

Walk from pole 1. For the request 8, pole 1 (height 4) is too short and pole 2 (height 9) is tall enough: print 2. For 4, pole 1 already works. For 13, only pole 6 (height 15) is tall enough. For 20, no pole is: print -1. For 10, poles 1 to 3 are too short and pole 4 (height 12) works.

## Understand The Problem

Let's read the question slowly, because 2 words in it do all the work: **first** and **tall enough**.

- **Tall enough** means `a[i] ≥ h`. A pole of exactly `h` counts. The statement says "at least", not "taller than".
- **First** means the smallest pole number, the one nearest to the panchayat office. Not the tallest pole, and not the pole whose height is closest to `h`.
- **-1** means every pole is shorter than `h`, which happens exactly when the tallest pole of the whole road is shorter than `h`.

The heights are **not sorted**. They are in the order the poles stand along the road. That is what makes this problem different from the earlier "first value at least `x`" problems of this chapter: we cannot run the search on `a` itself.

Here is Sample 1 as a table, with one more row that we will need soon:

| pole | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| height `a` | 4 | 9 | 3 | 12 | 7 | 15 |
| tallest so far | 4 | 9 | 9 | 12 | 12 | 15 |

The row "tallest so far" says, for each pole `i`, the tallest height among poles 1 to `i`. Look at how it behaves: 4, 9, 9, 12, 12, 15. It never goes down. A short pole after a tall one, like pole 3 after pole 2, does not lower it. Keep that in mind.

> **Note:** A fair question for the interviewer is "the first pole, or the best pole?". If the worker wanted the shortest pole that is still tall enough, the answer would come from sorting the heights. Here the worker walks from pole 1 and stops at the first pole that works, so the road order matters and must be kept.

The shape of the solution, before we know it:

```
read n, q and a[1..n] -> prepare something in O(n) -> answer each h with a fast search -> print q lines
```

### Questions about the input

- How many poles? **From 1 to 2 · 10^5.**
- How many requests? **From 1 to 2 · 10^5.**
- How tall is a pole, and how big is a request? **From 1 to 10^9.** Both fit in an `int`.
- Are the heights sorted? **No.** They are in road order, and 2 poles may have the same height.
- Can 2 requests be the same? **Yes.** Each gets its own line.

### Questions about the output

- How many lines? **1 per request, `q` lines.**
- What numbers can appear? **A pole number from 1 to `n`, or -1.**
- Is the answer ever 0? **No.** Poles are numbered from 1, and "none" is written as -1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few requests by hand.

**Example 1:** Sample 1, heights `4 9 3 12 7 15` with requests `8 4 13 20 10` → `2 1 6 -1 4`.

**Why this example?** It has short poles after tall ones (pole 3 after pole 2, pole 5 after pole 4), a request that pole 1 answers, a request that only the last pole answers, a request that no pole answers, and a request whose answer is in the middle. It also has the dry run of this page.

**Example 2:** Sample 2, heights `2 7 1 1 6` with requests `6 3 7` → `2 2 2`.

**Why this example?** Every answer is pole 2, because pole 2 is tall and comes early. For the request 6 there is also a pole of exactly 6, pole 5, further down the road, and it is the shortest pole that is tall enough. A program that looks for the "best fitting" pole prints 5. A program that binary searches the raw heights also goes wrong here, as we will see.

**Example 3:** Sample 3, heights `10 10 10 10` with requests `10 11 1` → `1 -1 1`.

**Why this example?** All poles are equal. A request equal to that height must count pole 1, so `≥` and not `>` is tested. A request just 1 above the height gives -1, and the smallest possible request, 1, is answered by pole 1.

Let's start from pole 1 and answer Example 1 by hand, the way the worker walks.

- Request 8: pole 1 is 4, too short. Pole 2 is 9, and `9 ≥ 8`. Print 2.
- Request 4: pole 1 is 4, and `4 ≥ 4`. Print 1.
- Request 13: poles 1 to 5 are 4, 9, 3, 12, 7, all below 13. Pole 6 is 15. Print 6.
- Request 20: we walk all 6 poles and none is 20 or more. Print -1.
- Request 10: 4, 9 and 3 are too short; pole 4 is 12. Print 4.

Observations:

- **"Some pole among 1 to `i` is tall enough" is the same as "the tallest of poles 1 to `i` is tall enough".** If the tallest of them is `≥ h`, that tallest pole itself works; if the tallest is `< h`, every one of them is `< h`.
- **The tallest so far never goes down.** Call it `pm[i] = max(a[1], ..., a[i])`. Then `pm[i + 1] = max(pm[i], a[i + 1]) ≥ pm[i]`.
- **So the test "`pm[i] ≥ h`" is false, false, ..., false, then true, true, ..., true.** Once the tallest so far reaches `h`, it stays at or above `h` for every later pole. That is exactly the shape a "first true" search needs.
- **The first `i` where `pm[i] ≥ h` is the answer.** At that `i`, `pm[i - 1] < h ≤ pm[i]`. The maximum jumped at pole `i`, so the tallest of poles 1 to `i` is pole `i` itself: `a[i] = pm[i] ≥ h`. And no earlier pole works, because all of them are at most `pm[i - 1] < h`.

**A wrong turn first.** This chapter is about "first true", and the request is "the first pole with `a[i] ≥ h`", so the hand writes the template straight on `a`. On Example 2, heights `2 7 1 1 6` and request 6: `lo = 0, hi = 4`, `mid = 2` has height 1, too short, so `lo = 3`; `mid = 3` has height 1, so `lo = 4`; `mid = 4` has height 6, true, so `ans = 5`. It prints 5. **But this gives the wrong answer!** Pole 2 (height 7) is tall enough and comes first. The search looked at pole 3, saw a short pole, and threw away poles 1 to 3, including pole 2. **Lesson: a binary search is only allowed when the test is false-then-true along the array. On unsorted heights "`a[i] ≥ h`" can be true, then false, then true again. Find an array on which the test is monotone, and search that array.**

**A second wrong turn.** "The heights are not sorted? Then sort them!" Someone sorts the poles by height, keeping each pole's number, and finds the first sorted height `≥ h`. On Example 2 the sorted heights are `1 (pole 3), 1 (pole 4), 2 (pole 1), 6 (pole 5), 7 (pole 2)`, and the first height `≥ 6` is 6, pole 5. It prints 5. **But this gives the wrong answer!** Sorting forgets the road order, and "first along the road" is all about the road order. Sorting finds the shortest pole that is tall enough, which is a different question. **Lesson: before you sort, ask whether the answer depends on the original order. Here it does, so we need a sorted view that keeps the order: the running maximum.**

### Brute force

The plain way does what the worker does: for each request, walk from pole 1 and stop at the first pole that is tall enough.

```
for each request h:
    ans = -1
    for i = 1 .. n:
        if a[i] >= h: ans = i, stop
    print ans
```

It is clearly correct: it checks the poles in road order and stops at the first one that works, or reaches the end and prints -1.

How slow is it? A request may walk all `n` poles: whenever the answer is far down the road, or -1. With `n = q = 2 · 10^5`, that is up to `4 · 10^10` steps. In our largest tests (about 1.5 · 10^5 poles and 1.2 · 10^5 requests whose answers are spread along the road) it is about `10^10` steps, and the C++ version runs for 3 to 9 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Every request walks over the same short poles at the start of the road again and again. What each walk really learns is "the tallest so far is still below `h`", and that fact can be prepared once for every pole.

### Optimal

Build the running maximum once, then search it for each request.

**Step 1: the tallest so far.** `pm[1] = a[1]` and `pm[i] = max(pm[i - 1], a[i])`. With 0-based code, `pm[0] = a[0]`; it is easiest to keep a variable `best` that starts at 0 (every height is at least 1) and do `best = max(best, a[i]); pm[i] = best`.

**Step 2: for each request, first true on `pm[mid] >= h`.** Start with `ans = -1`, the answer when no pole is tall enough.

```
lo = 0, hi = n - 1, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pm[mid] >= h: ans = mid + 1, hi = mid - 1    // pole mid + 1 works; look for an earlier one
    else: lo = mid + 1                               // the tallest so far is still short; go right
print ans
```

`ans = mid + 1` turns the 0-based index into the 1-based pole number of the statement, at the one place where an answer is saved.

Let's walk Example 1. `pm = 4 9 9 12 12 15` (0-based indexes 0 to 5).

- Request 8: `mid = 2`, `pm = 9 ≥ 8`, `ans = 3`, `hi = 1`; `mid = 0`, `pm = 4 < 8`, `lo = 1`; `mid = 1`, `pm = 9 ≥ 8`, `ans = 2`, `hi = 0`. The loop ends. Print 2.
- Request 4: `mid = 2` true (`ans = 3`), `mid = 0` true (`ans = 1`), loop ends. Print 1.
- Request 13: `mid = 2` false (`lo = 3`), `mid = 4` false (`pm = 12`, `lo = 5`), `mid = 5` true (`ans = 6`). Print 6.
- Request 20: every probe is false and `lo` runs past `hi`; `ans` is still -1. Print -1.
- Request 10: `mid = 2` false (`lo = 3`), `mid = 4` true (`ans = 5`, `hi = 3`), `mid = 3` true (`ans = 4`, `hi = 2`). Print 4.

All 5 match the walk by hand. And Example 2, where both wrong turns failed: heights `2 7 1 1 6` give `pm = 2 7 7 7 7`. For the request 6: `mid = 2`, `pm = 7 ≥ 6`, `ans = 3`, `hi = 1`; `mid = 0`, `pm = 2 < 6`, `lo = 1`; `mid = 1`, `pm = 7`, `ans = 2`. Print 2. The short pole 3 no longer misleads the search, because in `pm` its place holds 7, the height of pole 2 that came before it.

**Why is it correct?** We showed above that the first index where `pm[i] ≥ h` is exactly the first pole with `a[i] ≥ h`, and that `pm` makes the test false-then-true. The "first true" template then finds that index: it saves every index where the test holds and keeps searching to the left, and it drops every index where the test fails together with everything to its left. When the loop ends, `ans` is the first true index plus 1, or -1 if the test never held, which means even `pm[n - 1]`, the tallest pole of the road, is shorter than `h`.

**A smaller array: only the records.** A pole is a **record** when it is taller than every pole before it. In Sample 1 the records are pole 1 (4), pole 2 (9), pole 4 (12) and pole 6 (15). The value of `pm` changes only at a record and stays flat in between, so `pm` is really a staircase whose steps start at the records. That gives a second way to write the same idea: keep 2 short lists, the record heights `4 9 12 15` (strictly increasing) and their pole numbers `1 2 4 6`, and run "first true" on the record heights. For the request 10 the first record height `≥ 10` is 12, whose pole number is 4. Same answer, smaller array. On random heights a road of `n` poles has only about `ln n` records, about 12 for `n = 2 · 10^5`, so this version searches a tiny list. On a road whose heights only grow, every pole is a record and the 2 versions do the same work. We keep the full `pm` in the code because it has 1 array instead of 2 and its indexes are the pole numbers directly, but the record view explains why the answer is always a real pole: every step of the staircase starts at one.

Let's also run Example 3, where all heights are equal, through the search. `pm = 10 10 10 10`. For the request 10: `mid = 1` is true, `ans = 2`, `hi = 0`; `mid = 0` is true, `ans = 1`, `hi = -1`. Print 1. The search keeps moving left as long as the test holds, so among equal values it reaches the first one, exactly as "first true" promises. For the request 11: `mid = 1` false, `mid = 2` false, `mid = 3` false, and `lo` passes `hi`. Print -1. With the strict test `pm[mid] > h`, the request 10 would also print -1, which is the bug Sample 3 is there to catch.

A quick shortcut follows from this: if `h > pm[n - 1]`, the answer is -1 without any search. The template handles it anyway, in about 18 steps, so we do not need a special case.

> **Note:** The search above is the closed form of this chapter: `lo = 0, hi = n - 1`, `while (lo <= hi)` and an answer variable saved on success. You may also see the half-open form `lo = 0, hi = n, while (lo < hi)` that returns `lo`; it finds the same index, but then `lo = n` stands for "none" and must be turned into -1 by hand. With the answer variable, -1 is written once, at the start.

**C++.**

```cpp
vector<int> pm(n);
int best = 0;
for (int i = 0; i < n; i++) {
    best = max(best, a[i]);
    pm[i] = best;
}
// for each request h:
int lo = 0, hi = n - 1, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pm[mid] >= h) { ans = mid + 1; hi = mid - 1; }
    else lo = mid + 1;
}
```

C++ also offers `lower_bound(pm.begin(), pm.end(), h)`, because `pm` is sorted (non-decreasing). It returns an iterator to the first `pm` value `≥ h`, which is the same index. Both pass; we write the loop so that the step from "running maximum" to "first true" is visible.

**Java.**

```java
int[] pm = new int[n];
int best = 0;
for (int i = 0; i < n; i++) {
    best = Math.max(best, a[i]);
    pm[i] = best;
}
// for each request h:
int lo = 0, hi = n - 1, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (pm[mid] >= h) { ans = mid + 1; hi = mid - 1; }
    else lo = mid + 1;
}
```

Java has no `lower_bound` for arrays. `Arrays.binarySearch(pm, h)` returns some index with the value `h` if there is one, not the first one, and `pm` is full of repeats (the tallest so far stays the same for long stretches). So write the "first true" yourself.

**Complexity boxes.** The brute force is O(n · q). What could be better? We cannot sort, because the road order matters. Building `pm` is O(n), once. Each request is then 1 binary search over `pm`, O(log n), about 18 steps for `n = 2 · 10^5`. Could each request be O(1)? Only if the requests were known and sorted in advance (then 1 sweep with 2 pointers answers them all), or if the heights were small enough for a table from every height to its first pole. With heights up to 10^9 and requests in any order, O(log n) per request is the natural goal.

## Writing The Solution

If `pm` and the search are clear, the code is short. Sanity checks first:

- Is `pm` built from left to right, as a running maximum, before any request is read?
- Does the search run on `pm`, not on `a`?
- Is the test `pm[mid] >= h`, with `>=`, so a pole of exactly `h` counts?
- Does `ans` start at -1, and is it set to `mid + 1`, the 1-based pole number?
- On success does the search move `hi = mid - 1` (look for an earlier pole), and on failure `lo = mid + 1`?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 2 · 10^5 poles and 2 · 10^5 requests, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A short stress loop catches the 2 wrong turns at once: random heights in road order with `n` up to 10, random requests, and a comparison with the walk from pole 1. The raw binary search fails on most random inputs, because random heights are rarely sorted. The sorted-heights idea fails whenever a tall pole comes early and a shorter but still tall enough pole comes later, which is common too.

[[code-tabs]]

All 5 programs build the running maximum in 1 pass and answer each request with the same "first true" loop. The C version does not even store `a`: it reads each height, updates `best`, and stores only `pm`. JavaScript keeps `pm` in an `Int32Array`, which holds every height up to 10^9 exactly.

## Testing / Reflection

Let's run the code on Sample 1. First we watch the tallest-so-far row grow pole by pole, then each request is answered by 1 search on it.

[[visual:tall-pole-dry-run]]

`pm` becomes 4, 9, 9, 12, 12, 15. The requests 8, 4, 13, 20 and 10 end with the answers 2, 1, 6, -1 and 4.

**Time complexity:** O(n) to build `pm`, and O(log n) per request, so O(n + q log n) in all. For `n = q = 2 · 10^5` that is about `4 · 10^6` steps, against up to `4 · 10^10` for the brute force.

**Space complexity:** O(n) for `pm`. The heights themselves are not needed after `pm` is built.

Interesting observations:

- **A running maximum turns an unsorted array into a sorted one, without losing the order.** `pm` is non-decreasing, and its indexes are still the road positions.
- **The first place where `pm` reaches `h` is a real pole that reaches `h`.** The maximum can only jump at a pole that sets a new record.
- **Only the record poles can ever be answers.** In Sample 1 they are poles 1, 2, 4 and 6 (heights 4, 9, 12, 15). A pole shorter than an earlier pole is never the first tall enough pole.
- **The same trick answers "first day the score reached `h`" or "first shop with stock at least `h`".** Any "first position with value `≥ h`" over a fixed unsorted list.

How we tested it:

- The brute force, walking from pole 1, checked every small test.
- Unsorted random heights catch the binary search on the raw heights.
- Tall poles early and a pole of exactly the request later catch the sorted-heights idea.
- Requests equal to a pole's height catch `>` instead of `≥`.
- Requests above the tallest pole check the -1; requests of 1 check pole 1.
- All poles equal, sorted heights, and heights going down check the edges of the search.
- Up to 2 · 10^5 poles and 2 · 10^5 requests with answers spread along the road catch the O(n · q) walk.

Common mistakes:

- Binary searching `a` directly, as if it were sorted.
- Sorting the heights and printing the position of the shortest pole that is tall enough.
- Testing `pm[mid] > h`, which skips a pole of exactly `h`.
- Printing the 0-based index, or 0 instead of -1 for "no pole".
- Using `Arrays.binarySearch` in Java on `pm`, which has long runs of equal values, and getting some index of the run instead of the first.

Related problems in this chapter: `last-affordable-day` (a "last true" on a list that is already sorted), `farthest-stop-on-pass` (a monotone array built first, there a prefix sum, then searched for each query) and `which-slot-is-booked` (a "last true" on sorted starts, then a check).

Interview follow-ups:

- **What if the worker walks from the far end, pole `n` towards pole 1?** Build the running maximum from the right (a suffix maximum) and use "last true" on it.
- **What if he must start at pole `s`, not at pole 1?** A prefix maximum from pole 1 no longer works. Use a sparse table of range maximums and binary search on the end of the range, O(log n) per request after O(n log n) building, or a segment tree that descends to the first position `≥ h` after `s`.
- **What if a pole's height can change between requests?** `pm` would need rebuilding. Use a segment tree of maximums and walk down to the leftmost leaf `≥ h`, O(log n) per update and per request.
- **What if each request also says how many loudspeakers it needs, `c`, and wants the first `c` poles that are tall enough?** The first one comes from the search on `pm` as before. The next ones need "the next pole after position `p` with height `≥ h`", which a prefix maximum cannot answer; a segment tree of maximums can, by walking down from the right of `p` to the leftmost leaf `≥ h`, once per loudspeaker.
- **What if all requests are given first?** Sort them, then sweep the poles once while a pointer moves through the sorted requests. That is O(n + q log q) and needs no binary search on `pm`.

**Revision card:** `pm[i] = max(a[0..i])` is non-decreasing; first true on `pm[mid] >= h` gives the first pole tall enough; answer `mid + 1` or -1; O(n + q log n); never binary search unsorted heights, never sort them away.

**When a binary search needs a sorted array and the data is not sorted, look for a running value, like a maximum, that is sorted and still keeps the positions you must report.**
