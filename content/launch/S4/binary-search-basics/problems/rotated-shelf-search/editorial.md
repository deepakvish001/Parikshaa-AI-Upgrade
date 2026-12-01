## Problem

**A sorted list of distinct building numbers has been turned at 1 unknown point: it rises, drops once, and rises again (or is not turned at all). For each asked number `x`, print its 1-based position on the sheet, or `-1` if it is not there.**

```
Input:
7 3
30 41 57 68 9 15 22
15 68 40

Output:
6
4
-1
```

The sheet rises from 30 to 68, drops to 9, and rises again to 22. 15 is at position 6, 68 at position 4, and no building has the number 40.

## Understand The Problem

Let's not jump to code. The words "sorted" and "turned" carry the whole problem, so let's make them exact.

- **Before the turn, the list was sorted.** Going round the loop from the smallest number, the numbers grow: 9, 15, 22, 30, 41, 57, 68.
- **The sheet starts somewhere in the middle of that order** and wraps round: 30, 41, 57, 68, then 9, 15, 22. So the sheet has **2 rising runs**, and every number of the second run is smaller than every number of the first.
- **It may not be turned at all.** Then there is only 1 run, and the sheet is plainly sorted. This case is easy to forget.
- **All numbers are different.** So a number is at 1 position at most, and "the position" is well defined.
- **The answer is a position on the sheet, 1-based.** Not the place in sorted order. 15 is the 2nd smallest number, but it is at position 6 on the sheet.

Here is Sample 1 drawn as heights:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| number | 30 | 41 | 57 | 68 | 9 | 15 | 22 |
| run | first | first | first | first | second | second | second |

The drop is between positions 4 and 5. The smallest number, 9, is right after the drop. If we knew where it is, we would know how the sheet is put together.

> **Note:** In an interview, ask "can the list be not turned at all?" and "can numbers repeat?" before you start. With repeats, a turned list can look like `2 2 2 0 2`, and no binary search can tell which side the 0 is on without looking at many numbers. This problem promises distinct numbers, and that promise is what makes an O(log n) search possible.

The shape of the solution, before we know it:

```
read n, q, the sheet -> prepare something once -> answer each x fast -> print q lines
```

### Questions about the input

- How many buildings? **From 1 to 10^5.**
- How many questions? **From 1 to 2 · 10^5.** That is more questions than buildings, which is a hint that each question must be cheap.
- How big is a number? **From 1 to 10^9.** It fits in a 32-bit `int`; we still read it as 64-bit to be safe.
- Are the numbers distinct? **Yes.**
- Is the sheet always turned? **No.** It can start at the smallest number.
- Can an asked number be outside all numbers? **Yes,** below the smallest, above the largest, or in a gap.
- Can the same number be asked twice? **Yes.** Each question gets its own line.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Which position? **1-based**, the first building on the sheet is position 1.
- What if it is not there? **Print `-1`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1: `30 41 57 68 9 15 22`, questions `15 68 40` → `6 4 -1`.

**Why this example?** It is turned in the middle, so both runs have several numbers. 15 is in the second run, 68 is the largest number and sits just before the drop, and 40 is missing but falls inside the first run's range.

**Example 2:** `2 4 6 8 10`, questions `2 10 1 11` → `1 5 -1 -1`.

**Why this example?** It is not turned at all. Any method that assumes "there is a drop somewhere" has to cope with a sheet that has none. It also asks the first and last numbers, and 2 numbers outside the whole range.

**Example 3:** `50 10 20 30 40`, questions `50 10 35` → `1 2 -1`.

**Why this example?** The first run has only 1 number. The drop is right after position 1, the most lopsided turn. Many hand-made "which half is sorted?" tests break on tiny runs.

Let's start from position 1 and answer Example 1 by hand, the way anyone would: read the sheet until we see the number.

- Looking for 15: `30 ≠ 15`, `41 ≠ 15`, `57 ≠ 15`, `68 ≠ 15`, `9 ≠ 15`, `15 = 15`. Position 6.
- Looking for 68: `30`, `41`, `57`, `68`. Position 4.
- Looking for 40: we read all 7 numbers and never see it. `-1`.

That is the brute force. Now the observations:

- **The sheet is 2 sorted runs.** The first run is `a[0..piv-1]` and the second `a[piv..n-1]`, where `piv` is the index of the smallest number (0-based in code). If the sheet is not turned, `piv = 0` and the first run is empty.
- **The second run is entirely below the first.** So `a[n - 1]`, the last number, is smaller than every number of the first run and at least every number of the second run.
- **So "is `a[i] <= a[n - 1]`?" tells which run `i` is in.** False on the first run, true on the second. That is false, false, ..., true, true: a **monotone** yes/no test, the exact thing binary search needs.
- **Once `piv` is known, the sorted order is a known shuffle of the sheet.** The 1st smallest is `a[piv]`, the 2nd is `a[piv + 1]`, and so on, wrapping round to `a[0]` after `a[n - 1]`. In general, **sorted place `s` is sheet index `(s + piv) % n`**.

**A wrong turn first.** The sheet "is sorted, just turned", so a plain binary search feels close enough. Let's try a lower-bound search for 15 on `30 41 57 68 9 15 22` as if it were sorted. The middle is index 3, `68 ≥ 15`, so the search keeps the left half `30 41 57 68`. Every number there is at least 15, so it ends at index 0, sees 30 and prints `-1`. **But this gives the wrong answer!** 15 is at position 6, in the half the search threw away. **Lesson: binary search throws away half the list based on 1 comparison. That is only safe when the comparison really tells which half holds the answer. On a turned list, "the middle is bigger than `x`" does not.**

**A second wrong turn.** A popular fix is to decide, at each step, which half is sorted: "if `a[lo] < a[mid]` the left half `lo..mid` is sorted, else the right half is". On Example 3, look for 10 in `50 10 20 30 40`. `lo = 0`, `hi = 4`, `mid = 2`, `a[2] = 20`. `a[0] = 50 < 20` is false, so the right half `20 30 40` counts as sorted, and 10 is not in `20 < x ≤ 40`, so `hi = 1`. Now `lo = 0`, `hi = 1`, `mid = 0`. `a[0] = 50 < a[0] = 50` is false again, so the code trusts `a[0..1] = 50 10` to be "sorted from `mid`", checks `50 < 10 ≤ 10` (false), and sets `hi = -1`. It prints `-1`. **But this gives the wrong answer!** 10 is at position 2. With `lo == mid` the left half is 1 number, always sorted, and `<` should have been `<=`. **Lesson: a binary search with hand-made half rules has many small cases (`lo == mid`, a run of length 1, no turn). Prefer a version where 1 monotone test does all the work.**

### Brute force

The plain way is the hand run: walk the sheet from the start for each question.

```
for each question x:
    ans = -1
    for i = 0 .. n - 1:
        if a[i] == x: ans = i + 1, stop
    print ans
```

It is clearly correct: it looks at every number until it finds `x`, and if `x` is not there it looks at all of them and prints `-1`. It does not care about the turn at all.

How slow is it? A missing number costs `n` steps, and so does a number near the end. With `n = 10^5` and `q = 2 · 10^5` that is up to `2 · 10^10` steps. In our largest tests (78000 buildings and 2 · 10^5 questions, almost all missing) it is about `1.5 · 10^10` steps, and the C++ version runs for about 6 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Every question walks over numbers whose order we already know. The sheet never changes between questions, so whatever we learn about its shape, we should learn once.

### Optimal

We do 2 binary searches, both with the chapter's "first true" template.

**Step 1, once: find the drop.** Let `piv` be the first index `i` in `[0, n - 1]` with `a[i] <= a[n - 1]`. The test is false on the first run and true on the second run, and it is true at `i = n - 1` for sure. So:

```
lo = 0, hi = n - 1
while lo < hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= a[n - 1]: hi = mid
    else: lo = mid + 1
piv = lo
```

Why `a[n - 1]` and not `a[0]`? Because it handles the "not turned" sheet with no special case. On `2 4 6 8 10` every number is at most `a[4] = 10`, so the first true index is 0, and `piv = 0` is right: the smallest number is first. A test like "the first `i` with `a[i] < a[0]`" has no true index at all on that sheet, and a search for it stops at the wrong place.

**Step 2, per question: search the sorted order through the shift.** Sorted place `s` (0 for the smallest) is sheet index `(s + piv) % n`. The values at sorted places 0, 1, ..., n - 1 are increasing, so the ordinary lower bound works on them: find the first `s` in `[0, n]` with `value(s) >= x`, where `value(s) = a[(s + piv) % n]`.

```
lo = 0, hi = n
while lo < hi:
    mid = lo + (hi - lo) / 2
    if a[(mid + piv) % n] >= x: hi = mid
    else: lo = mid + 1
if lo < n and a[(lo + piv) % n] == x: answer = (lo + piv) % n + 1
else: answer = -1
```

`hi = n` means "past the largest number": if every number is below `x`, the search ends at `lo = n`, and we print `-1` without reading outside the array.

Let's walk Example 1. **Step 1:** `n = 7`, `a[6] = 22`.

| step | lo | hi | mid | a[mid] | a[mid] <= 22? |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 68 | no, lo = 4 |
| 2 | 4 | 6 | 5 | 15 | yes, hi = 5 |
| 3 | 4 | 5 | 4 | 9 | yes, hi = 4 |

So `piv = 4`, and `a[4] = 9` is the smallest number. The sorted order is sheet indexes `4 5 6 0 1 2 3`: `9 15 22 30 41 57 68`.

**Step 2, `x = 15`:** `lo = 0`, `hi = 7`.

| lo | hi | mid | (mid + 4) % 7 | value | value >= 15? |
|---|---|---|---|---|---|
| 0 | 7 | 3 | 0 | 30 | yes, hi = 3 |
| 0 | 3 | 1 | 5 | 15 | yes, hi = 1 |
| 0 | 1 | 0 | 4 | 9 | no, lo = 1 |

`lo = 1`, sheet index `(1 + 4) % 7 = 5` holds 15, so the answer is position `5 + 1 = 6`.

**`x = 68`:** the search reads 30 (place 3), 57 (place 5) and 68 (place 6) and ends at `lo = 6`. Sheet index `(6 + 4) % 7 = 3` holds 68: position 4.

**`x = 40`:** it reads 30 (place 3), 57 (place 5) and 41 (place 4) and ends at `lo = 4`. Sheet index `(4 + 4) % 7 = 1` holds 41, which is not 40: `-1`. The lower bound found where 40 would go, between 30 and 41, and it is not there.

Example 3, `50 10 20 30 40`: step 1 has `a[4] = 40`. `mid = 2`, `20 <= 40`, `hi = 2`; `mid = 1`, `10 <= 40`, `hi = 1`; `mid = 0`, `50 <= 40` is false, `lo = 1`. So `piv = 1`. Looking for 50: the lower bound ends at sorted place 4, the largest, which is sheet index `(4 + 1) % 5 = 0`: position 1. The first run of length 1 needed no special care.

Example 2, `2 4 6 8 10`: step 1 finds `piv = 0`, so `(s + 0) % 5 = s` and step 2 is just the ordinary lower bound. For 1 it ends at `lo = 0` with value 2: `-1`. For 11 it ends at `lo = 5 = n`: `-1` without reading `a[5]`.

> **Note:** The `% n` is the whole trick. It turns "sorted place" into "sheet index" in 1 step, so the second search is the same lower bound as on any sorted array. The other popular way, a single search that decides at each step which half is sorted, also works when written carefully, but it has to get `lo == mid`, runs of length 1 and the unturned sheet right every time.

**The 1-search version, done right.** It is worth seeing once, because interviewers often expect it. Keep a closed range `[lo, hi]` and look at `mid`. If `a[mid] == x`, stop. Otherwise 1 of the 2 parts `lo..mid` and `mid..hi` is sorted, and the test for the left part is `a[lo] <= a[mid]`, with `<=`:

```
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == x: answer = mid + 1, stop
    if a[lo] <= a[mid]:                      # lo..mid is sorted
        if a[lo] <= x < a[mid]: hi = mid - 1
        else: lo = mid + 1
    else:                                    # mid..hi is sorted
        if a[mid] < x <= a[hi]: lo = mid + 1
        else: hi = mid - 1
```

Run it on Example 3 for 10: `lo = 0`, `hi = 4`, `mid = 2` reads 20. `a[0] = 50 <= 20` is false, so `20 30 40` is the sorted part; 10 is not in `20 < x ≤ 40`, so `hi = 1`. Now `mid = 0` reads 50. `a[0] = 50 <= a[0] = 50` is **true**, so `lo..mid` is the sorted part (just `50`); 10 is not in `50 ≤ x < 50`, so `lo = 1`. Now `mid = 1` reads 10: found, position 2. The only change from the broken version is 1 character, and that is exactly why we prefer the 2-search plan: there, each search is the plain template with 1 monotone test, and there is no character like that to get wrong.

**C++.**

```cpp
int lo = 0, hi = n - 1;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) hi = mid;
    else lo = mid + 1;
}
int piv = lo;
// for each question x:
lo = 0, hi = n;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    int idx = (mid + piv) % n;
    if (a[idx] >= x) hi = mid;
    else lo = mid + 1;
}
int ans = -1;
if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
```

`mid + piv` is at most `2n`, far below the `int` limit, so `% n` is safe. In C++, `lo = 0, hi = n;` with a comma is 2 assignments in 1 statement; it is legal, but in Java you write them as 2 statements.

**Java.**

```java
int lo = 0, hi = n - 1;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) hi = mid;
    else lo = mid + 1;
}
int piv = lo;
// for each question x:
lo = 0;
hi = n;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    int idx = (mid + piv) % n;
    if (a[idx] >= x) hi = mid;
    else lo = mid + 1;
}
int ans = -1;
if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
```

The same program. Java has no `lower_bound`, and `Arrays.binarySearch` needs a sorted array, which the sheet is not; the shift makes our own lower bound the natural choice.

**Why is it correct?** Step 1: the numbers of the first run are all greater than `a[n - 1]` (every first-run number is greater than every second-run number), and the numbers of the second run are all at most `a[n - 1]` (it is the largest of the second run). So the test is false exactly on the first run, and the first true index is the start of the second run, the smallest number. If there is no first run, that index is 0. Step 2: sorted place `s` maps to `(s + piv) % n` because the sorted order starts at `piv`, runs to `n - 1`, and continues at 0. Along the places the values increase, so the lower bound finds the first place with a value at least `x`; `x` is on the sheet exactly when that value equals `x`.

**Complexity boxes.** The brute force is O(n) per question. O(1) per question would need a hash map from number to position, which is also a fine answer here (O(n) to build, O(1) per question on average). O(log n) per question is what a binary search gives, and it uses only the sheet itself, no extra memory. This chapter is about the binary search, but in an interview it is worth saying that the hash map exists and what it costs.

## Writing The Solution

If the 2 searches are clear, the code is short. Sanity checks first:

- Does step 1 compare with `a[n - 1]`, and search in `[0, n - 1]`?
- Does step 2 search in `[0, n]`, so that "bigger than every number" ends at `n`?
- Is the shift `(mid + piv) % n` used in the test, and `(lo + piv) % n` for the final check?
- Is the printed position `index + 1`?
- Is `n = 1` fine? Step 1 skips its loop with `piv = 0`; step 2 reads `a[0]` at most.
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 2 · 10^5 questions. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class, and both build the output in 1 string. With 2 · 10^5 lines, printing each line separately with `System.out.println` costs real time in Java.

**Test it against the brute force.** A stress loop with random sorted lists of length 1 to 10, every turn from 0 to `n - 1`, and questions that are on the sheet, just above, just below and outside, compares the 2 searches with the scan. Make sure the loop includes turn 0 and turn `n - 1`; those are the sheets where hand-made half rules usually break.

**Why not build a sorted copy?** You could: store pairs `(number, position)`, sort them, and binary search the copy for each question. That also passes here, in O(n log n + q log n), with a second array of `n` pairs. It is a good fallback when you cannot see the structure of the input. But it throws away the 1 fact the problem gives us for free, that the sheet is already sorted except for 1 turn, and it costs a sort and extra memory to rebuild what the shift `(s + piv) % n` reads directly. In an interview, the copy is an honest first answer; the shift is the answer the question is really about.

[[code-tabs]]

The C++ and Java code match step by step: read the sheet, find `piv` once, then for each question run the shifted lower bound and check the number it lands on. The C version is the same with `scanf` and 1 output buffer. In JavaScript, `Math.floor((hi - lo) / 2)` halves the range; the numbers stay plain `Number`s, which hold every integer up to 10^9 exactly.

## Testing / Reflection

Let's run the code on Sample 1. First the drop search lands on `piv`, then each question is searched through the shift, and we watch which sheet index every probe reads.

[[visual:dabba-loop-dry-run]]

The drop search gives `piv = 4`. 15 reads places 3, 1 and 0 and is found at position 6; 68 reads places 3, 5 and 6 and is found at position 4; 40 lands on 41 and gives `-1`.

**Time complexity:** O(log n) for step 1, and O(log n) per question, so O(n + q · log n) with reading the input. At the limits that is about `10^5 + 2 · 10^5 · 17 ≈ 3.5 · 10^6` simple steps, against up to `2 · 10^10` for the scan.

**Space complexity:** O(n) for the sheet. No extra array: the sorted order is never built, only read through `(s + piv) % n`.

Interesting observations:

- **A turned sorted list is still searchable in O(log n),** because "which run am I in?" is a monotone question.
- **Comparing with the last element handles the unturned case for free.** Comparing with the first element needs a special case.
- **A shift turns one problem into another we already know.** After `piv`, the second search is exactly the lower bound of this chapter.
- **Distinct numbers matter.** With repeats, `a[i] <= a[n - 1]` is no longer monotone (`2 2 2 0 2`), and no O(log n) search can work in the worst case.
- **The questions outnumber the buildings,** so the cost per question decides everything, and the 1 search for `piv` is paid once.

How we tested it:

- The brute force, the scan, checked every small test.
- Sheets turned by 0, by 1 (the largest number first) and by `n - 1` (the smallest number last) check both ends of step 1.
- 2-building sheets, turned and not, catch the `a[lo] < a[mid]` half rule.
- Unturned sheets catch a drop search that compares with `a[0]`.
- Every sample and most random tests catch a plain binary search on the turned sheet.
- Missing numbers below, above and inside the range check the `-1` path and `hi = n`.
- 78000 buildings with 2 · 10^5 mostly missing numbers catch the scan per question.

Common mistakes:

- Running a plain binary search on the turned sheet.
- Writing `a[lo] < a[mid]` instead of `a[lo] <= a[mid]` in the "which half is sorted?" version.
- Searching for "the first `a[i] < a[0]`", which does not exist on an unturned sheet.
- Printing the sorted place `s` or the 0-based index instead of the 1-based sheet position.
- Starting step 2 with `hi = n - 1`, which can never answer "bigger than every number" and needs an extra check.

Related problems in this chapter: `kth-of-two-sorted-lists` (another binary search where the tested condition is not "value vs `x`"), `mountain-peak-index` (rise then fall, and the peak found by a monotone slope test) and `roll-number-lookup` (the plain search on a sorted list that this problem reduces to).

Interview follow-ups:

- **What if numbers can repeat?** Then the worst case needs O(n): on `2 2 2 0 2` the 0 can hide anywhere. A careful search can skip equal ends (`if a[lo] == a[mid] == a[hi]: lo += 1, hi -= 1`) and is fast on most inputs, but not in the worst case.
- **How many times was the list turned?** That is `piv`, or `n - piv` the other way. Step 1 alone answers it.
- **What is the smallest number?** `a[piv]`, in O(log n).
- **Can you do it in 1 search, without finding `piv`?** Yes: at each step one of the 2 halves around `mid` is sorted, check whether `x` lies in it, and keep that half or the other. It is the same cost; it just needs the `<=` and the small cases right.
- **What if the questions come with updates (a building is renamed)?** If the sheet stays a turned sorted list, the 2 searches still work; otherwise you need a balanced tree or a hash map.

**Revision card:** once, `piv` = the first `i` with `a[i] <= a[n - 1]`; per question, a lower bound over sorted places `s` reading `a[(s + piv) % n]`; found if that value is `x`, position `(s + piv) % n + 1`; O(log n) each; never a plain search on the turned list.

**When a sorted list has been turned, find the turn with a monotone test once, and then search it as the sorted list it really is.**
