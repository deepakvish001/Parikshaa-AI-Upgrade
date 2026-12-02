## Problem

**Each of `m` logged mistakes, logged on day `d`, comes back for review on days `d + 1`, `d + 3`, `d + 7` and `d + 21`. Answer `q` questions: how many reviews fall on the days `l` to `r`, both included?**

```
Input:
3 3
4 1 4
5 7
12 21
4 22

Output:
4
0
9
```

The 2 mistakes of day 4 bring reviews on days 5, 7, 11 and 25 each. The mistake of day 1 brings reviews on days 2, 4, 8 and 22. Days 5 to 7 hold the reviews on 5, 5, 7 and 7: that is 4. Days 12 to 21 hold none. Days 4 to 22 hold 9.

## Understand The Problem

This problem is the review habit of this chapter turned into numbers. You log a mistake on the day it happens, and then you meet it again 1 day later, 3 days later, 1 week later and 3 weeks later. Each meeting is short: you read your note, try the problem again from a blank file, and close it. The mentor of the club wants to know how busy a stretch of days will be, so that enough practice rooms are booked. That is the question: **how many reviews fall inside a window of days?**

Let's not jump to code. First let's be sure what is counted.

- **A mistake is not a review.** A mistake logged on day `d` produces 4 reviews, on `d + 1`, `d + 3`, `d + 7` and `d + 21`. The day `d` itself holds no review of that mistake. Sample 2 says this on purpose: its question "days 1 to 1000000000" ends exactly on the log day and the answer is 0.
- **Reviews are counted, not days.** In Sample 1, 2 mistakes are logged on day 4, so day 5 holds 2 reviews and day 7 holds 2 reviews. The answer for days 5 to 7 is 4, not 2.
- **Both ends are included.** A review on day `l` or on day `r` counts. Sample 3 asks for days 2 to 23, and its first review is on day 2 and its last on day 23. The answer is all 8.

Here is Sample 1 as a table of the 12 reviews:

| log day | review 1 | review 2 | review 3 | review 4 |
|---|---|---|---|---|
| 4 | 5 | 7 | 11 | 25 |
| 1 | 2 | 4 | 8 | 22 |
| 4 | 5 | 7 | 11 | 25 |

The shape of the solution, before we know it:

```
read m, q and the m log days -> prepare something -> answer each (l, r) fast -> print q lines
```

### Questions about the input

- How many mistakes? **From 1 to 5 · 10^4.** So there are at most `4 · 5 · 10^4 = 2 · 10^5` reviews.
- How many questions? **From 1 to 5 · 10^4.**
- Are the log days sorted? **No.** They come in any order, and the same day can appear many times.
- How large is a day? **A log day is at most 10^9, so a review day is at most `10^9 + 21`.** The questions go up to `2 · 10^9`.
- Is `l ≤ r` always? **Yes.** A question is never an empty range, but it can hold 0 reviews.

### Questions about the output

- How many lines? **1 per question.**
- How large can an answer be? **At most `4m = 2 · 10^5`,** when every review lies inside the window.
- Can it be 0? **Yes,** often: windows between the reviews, before the first or after the last.

Do we need 64 bits? The days fit in an `int` (`10^9 + 21` is below `2,147,483,647`), and so does `r = 2 · 10^9`, but only just. We store days as `long long` (C++) and `long` (Java) anyway, so that nothing near the edge of `int` can surprise us. The counts are small.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, days `4 1 4`, questions `(5, 7)`, `(12, 21)`, `(4, 22)` → `4`, `0`, `9`.

**Why this example?** It has 2 mistakes on the same day, so some review days hold 2 reviews. It has a window with no review at all, between day 11 and day 22. And its last question starts on a review day (day 4) and ends on one (day 22), so both ends must be included.

**Example 2:** Sample 2, 1 mistake on day `1000000000`, questions `(1000000001, 1000000001)`, `(1, 1000000000)`, `(1000000004, 1000000021)` → `1`, `0`, `2`.

**Why this example?** The days are near the top of the range. A window of exactly 1 day holds exactly 1 review. A window that ends on the log day holds 0, which checks that the log day is not counted. The last window ends exactly on the 4th review.

**Example 3:** Sample 3, days `1 2`, questions `(1, 1)`, `(2, 23)`, `(8, 9)` → `0`, `8`, `2`.

**Why this example?** The reviews of the 2 mistakes interleave: 2, 3, 4, 5, 8, 9, 22, 23. Sorting them by log day does not sort the reviews; we must sort the reviews themselves. The window 2 to 23 touches the first and the last review exactly.

Let's start from the first mistake and answer Example 1 by hand. We list the reviews:

- Mistake 1, day 4: reviews on 5, 7, 11, 25.
- Mistake 2, day 1: reviews on 2, 4, 8, 22.
- Mistake 3, day 4: reviews on 5, 7, 11, 25.

Now each question, by checking all 12 reviews:

- `(5, 7)`: 5 yes, 7 yes, 11 no, 25 no, 2 no, 4 no, 8 no, 22 no, 5 yes, 7 yes, 11 no, 25 no. That is 4.
- `(12, 21)`: none of the 12 is between 12 and 21. That is 0.
- `(4, 22)`: all except 2, 25 and 25. That is `12 - 3 = 9`.

This hand run is already the brute force. Let's see what is slow about it, and what the 3 answers have in common.

Observations:

- **Once the reviews exist, the mistakes do not matter.** A question only asks about review days. It does not care which mistake a review came from. So we can throw all `4m` review days into 1 list and forget the rest.
- **The list does not change between questions.** No mistake is added or removed after the input. So we may spend time once to prepare it, and then answer every question quickly.
- **In a sorted list, a window of values is a block of neighbours.** Sorted, Example 1 is `2 4 5 5 7 7 8 11 11 22 25 25`. The reviews between 5 and 7 are the 4 numbers `5 5 7 7`, standing side by side. The reviews between 4 and 22 are the 9 numbers from the 2nd to the 10th. We only need to find where the block starts and where it ends.
- **Equal values stay.** The two 5s are 2 reviews. The sorted list keeps both, so the count is right without any extra work.

**A wrong turn first.** A tempting shortcut: "a review is near its log day, so count the mistakes logged between `l` and `r` and multiply by 4". On Example 1, question `(5, 7)`, no mistake is logged on days 5 to 7, so this prints 0. **But this gives the wrong answer!** The answer is 4: the reviews of the 2 mistakes from day 4 fall on days 5 and 7. **Lesson: answer the question that was asked. The window is about review days, and a review lies 1 to 21 days after its log day, so the log days and the review days of a window are different sets.** In the mistake log of this chapter, this is a **misread**.

**A second wrong turn.** Someone puts the review days in a set, "to keep them sorted". On Example 1, question `(5, 7)`, the set holds `5` and `7` once each, and the count is 2. **But this gives the wrong answer!** The answer is 4. A set merges equal values, and here equal values are different reviews. **Lesson: when you pick a container, ask what happens to duplicates. Counting things needs a multiset or a sorted array, not a set.** This one is also a **misread**: the statement says every review counts on its own.

### Brute force

The plain way follows the hand run: for each question, look at every mistake and its 4 review days, and count those inside the window.

```
for each question (l, r):
    cnt = 0
    for each mistake day d:
        for off in 1, 3, 7, 21:
            if l <= d + off <= r: cnt += 1
    print cnt
```

It is clearly correct: it looks at every review exactly once per question and counts it when it is inside.

How slow is it? Each question costs `4m` checks. With `m = 5 · 10^4` and `q = 5 · 10^4`, that is `4 · 5 · 10^4 · 5 · 10^4 = 10^10` checks. In our largest tests (5 · 10^4 mistakes and about 4 · 10^4 questions), the C++ version takes about 8 seconds against a 1 second limit. It is a fine checker for small tests, and we use it that way.

Where is the waste? Every question walks through the same `4m` review days, in the same messy order, from scratch. Nothing learned from 1 question helps the next one. If the days were sorted, a question would not need to look at most of them.

### Optimal

**Step 1: build the list.** For every mistake `d`, append `d + 1`, `d + 3`, `d + 7`, `d + 21` to 1 array `days`. It has `total = 4m` values.

**Step 2: sort it once.** Now equal days stand together and a window `[l, r]` is a block of neighbours.

**Step 3: for each question, find the 2 ends of the block with binary search.**

- `first` = the first index with `days[i] ≥ l`. Every index before it holds a day smaller than `l`.
- `last` = the last index with `days[i] ≤ r`. Every index after it holds a day larger than `r`.
- The answer is `last - first + 1`, the number of indexes from `first` to `last`.

Both searches use the closed template of this course: `lo = 0`, `hi = total - 1`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, and an answer variable that we update and never return early.

"First index with `days[i] ≥ l`" is a **first true** search. The test `days[mid] >= l` is false, false, ..., then true, true, ... along the sorted array. When it is true at `mid`, `mid` is a candidate: save it in `first` and look further left with `hi = mid - 1`. When it is false, the answer is to the right: `lo = mid + 1`. Start `first = total`, which means "no such index": every day is smaller than `l`.

"Last index with `days[i] ≤ r`" is a **last true** search, the mirror. The test `days[mid] <= r` is true, true, ..., then false, false, .... When it is true, save `mid` in `last` and look right with `lo = mid + 1`. When it is false, `hi = mid - 1`. Start `last = -1`, which means "no such index": every day is larger than `r`.

Let's walk Example 1. Sorted, the 12 days are:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| day | 2 | 4 | 5 | 5 | 7 | 7 | 8 | 11 | 11 | 22 | 25 | 25 |

- `(5, 7)`: the first day `≥ 5` is at index 2, the last day `≤ 7` is at index 5. The answer is `5 - 2 + 1 = 4`.
- `(12, 21)`: the first day `≥ 12` is at index 9 (day 22), the last day `≤ 21` is at index 8 (day 11). The answer is `8 - 9 + 1 = 0`.
- `(4, 22)`: the first day `≥ 4` is at index 1, the last day `≤ 22` is at index 9. The answer is `9 - 1 + 1 = 9`.

All 3 match the hand run. Look at the middle one closely: `last` is 1 less than `first`, and the formula gives 0 without any `if`.

Let's trace 1 search step by step, the first true search for `l = 5`, so that the template is not magic:

- `lo = 0`, `hi = 11`, `first = 12`. `mid = 5`, `days[5] = 7 ≥ 5`: true, so `first = 5`, `hi = 4`.
- `lo = 0`, `hi = 4`. `mid = 2`, `days[2] = 5 ≥ 5`: true, so `first = 2`, `hi = 1`.
- `lo = 0`, `hi = 1`. `mid = 0`, `days[0] = 2 ≥ 5`: false, so `lo = 1`.
- `lo = 1`, `hi = 1`. `mid = 1`, `days[1] = 4 ≥ 5`: false, so `lo = 2`.
- `lo = 2 > hi = 1`: stop. `first = 2`.

The search found a true value at index 5 first, but it did not stop there. It kept looking left, and it found the leftmost true at index 2. Stopping at the first match is the most common binary search slip in counting problems: it finds **a** 5, not **the first** 5.

**Why is `last - first + 1` never negative?** Since `l ≤ r`, every index before `first` holds a day `< l ≤ r`, so all those indexes also pass `days[i] ≤ r`. That means `last ≥ first - 1`, and the answer is at least 0. When the window holds no review, `last = first - 1` exactly, as in the middle question.

**Why is it correct?** In the sorted array, the indexes with `days[i] ≥ l` are a suffix starting at `first`, and the indexes with `days[i] ≤ r` are a prefix ending at `last`. A review is inside the window when both hold, which is the overlap of the suffix and the prefix: the indexes `first` to `last`. Each index is 1 review, equal days included, so the size of the overlap is the answer.

> **Note:** Ask "do equal values count separately?" before you choose a container. Here the answer is yes, so we keep a sorted array with duplicates. With a set, the 2 reviews on day 5 of Example 1 would become 1, and every busy day would be undercounted.

**C++.**

```cpp
sort(days.begin(), days.end());
int lo = 0, hi = total - 1, first = total;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] >= l) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = total - 1;
int last = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] <= r) { last = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = last - first + 1;
```

The 2 loops differ in only 3 places: the test (`>= l` against `<= r`), which side moves after a true (`hi` against `lo`), and the start value of the answer (`total` against `-1`). In C++ the same 2 answers are `lower_bound(days.begin(), days.end(), l) - days.begin()` and `upper_bound(days.begin(), days.end(), r) - days.begin() - 1`. They are fine to use once you can write the loops yourself.

**Java.**

```java
Arrays.sort(days);
int lo = 0, hi = total - 1, first = total;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] >= l) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = total - 1;
int last = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (days[mid] <= r) { last = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = last - first + 1;
```

`days` is a `long[]`, and `Arrays.sort` on a primitive array is fast. Do not reach for `Arrays.binarySearch` here: with duplicates it returns the index of **some** equal value, not the first or the last, so it cannot count. Writing the 2 loops is shorter than fixing that.

**Complexity boxes.** The brute force is O(m · q). Can we do better? The days are fixed, so a one-time sort is affordable: O(m log m) for `4m` values. After that each question costs 2 searches of about 18 steps each, because `2^18 > 2 · 10^5`. Could a prefix count array do it in O(1) per question? Only if the days were small, because it would need 1 cell per day, and days go up to `10^9 + 21`. Sorting plus binary search works for any day size, and that is why it is the tool here.

## Writing The Solution

If the sorted table is clear, the code is short. Sanity checks first:

- Does the array hold `4m` values, 4 per mistake, with the offsets 1, 3, 7 and 21?
- Is the array sorted before the first question?
- Does the first search use `>= l` and start `first` at `total`?
- Does the second search use `<= r` and start `last` at `-1`?
- Do both loops run `while (lo <= hi)`, and do they keep going after a match?
- Are duplicates kept (an array, not a set)?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have 5 · 10^4 log days and about 4 · 10^4 questions, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both collect the answers in 1 string before printing.

**What the tests cover.** The hidden tests have windows that start or end exactly on a review day (they catch `> l` written instead of `>= l`), many mistakes on the same day (they catch a set), windows that cover only log days (they catch counting the mistakes in the window), windows between reviews (answer 0), a window with all `2 · 10^5` reviews, days near `10^9`, and 3 tests large enough that the brute force runs out of time.

[[code-tabs]]

The C++ and Java code match step by step: read the log days, build `days` with 4 values per mistake, sort, then answer each question with the 2 loops. The C version sorts with `qsort` and a comparator that returns `(x > y) - (x < y)`, which never overflows, unlike `x - y` on large values. JavaScript keeps the days in a `Float64Array`: its `sort()` compares numbers, while a plain array's `sort()` would compare them as strings and put `100` before `25`. The Python reference writes the same 2 loops by hand, which keeps the code the same as the others; `bisect_left` and `bisect_right` would give the same indexes faster.

## Testing / Reflection

Let's run the code on Sample 1. We watch the review days being added, the array sorted once, and each question answered by its 2 indexes.

[[visual:reviews-due-dry-run]]

The 3 mistakes add 12 review days. Sorted, they are `2 4 5 5 7 7 8 11 11 22 25 25`. The questions take the blocks from index 2 to 5, from 9 to 8 (empty) and from 1 to 9, giving 4, 0 and 9.

**Time complexity:** O(m log m) to sort the `4m` review days, then O(log m) for each question, so O((m + q) log m) in all. For `m = q = 5 · 10^4` that is about `2 · 10^5 · 18` steps for the sort and `5 · 10^4 · 2 · 18` for the questions, a few million steps, against `10^10` for the brute force.

**Space complexity:** O(m) for the `4m` review days.

Interesting observations:

- **Sort once, search many times.** When the data is fixed and the questions are many, paying O(n log n) once to make every question O(log n) is the standard trade.
- **A count in a range is 2 boundaries.** "How many values lie in `[l, r]`" is always "last index `≤ r`" minus "first index `≥ l`" plus 1. The same 2 searches answer "how many are `< x`" (that is `first` for `x`) and "how many are `> x`" (that is `total - 1 - last` for `x`).
- **The empty answer comes for free.** With `first` starting at `total` and `last` at `-1`, a window with no review gives `last = first - 1` and the answer 0, with no special case.
- **The mistakes vanish.** After step 1 the problem forgets which review came from which mistake. Spotting what the questions do not care about is often the first step of a fast solution.

How we tested it:

- The brute force, checking every review for every question, checked every small test.
- Windows whose ends are exactly review days catch the strict `> l`.
- Many mistakes on 1 day, and reviews of different mistakes meeting on 1 day, catch the set.
- Windows that cover log days but no reviews catch counting the mistakes logged in the window.
- 5 · 10^4 mistakes with about 4 · 10^4 wide questions catch the O(m · q) scan.

Common mistakes, each filed under its mistake-log category:

- **Edge case:** searching the first day `> l` instead of `≥ l` (`bisect_right` where `bisect_left` belongs), which drops the reviews on day `l` itself. The `wrong-strict-first` solution does this.
- **Misread:** putting the days in a set, so 2 reviews on 1 day count once. The `wrong-distinct-days` solution does this.
- **Misread:** counting the mistakes logged in `[l, r]` and multiplying by 4. The `wrong-logged-in-range` solution does this.
- **Algorithm:** scanning every mistake for every question, O(m · q). The `wrong-scan-every-mistake` solution does this and runs out of time.
- **Edge case:** returning at the first `days[mid] == l` inside the search, which finds some equal day, not the first one.

When one of these happens to you in a contest, write it in your own mistake log with its category. Then this very problem tells you when to look at it again: on days 1, 3, 7 and 21 after.

Related problems in this chapter: `review-days-schedule` (the same 4 offsets, but listing every review day with its count), `weakest-category-in-days` (range questions over the log itself, answered with prefix counts) and `rating-stays-above` (a binary search over an array made monotone first).

Interview follow-ups:

- **What if mistakes are added between questions?** A sorted array would need O(m) work per insert. Use an ordered multiset with order statistics, or a Fenwick tree over the compressed days, for O(log m) per insert and per question.
- **What if each mistake has its own list of offsets?** Nothing changes: build the list from whatever offsets each mistake has, sort it, and search. The total size is the sum of the list lengths.
- **What if the days are small, say up to 10^6?** Then a count per day and a prefix sum over days answer each question in O(1), with O(max day) memory. Choose by the size of the days, not by habit.
- **What if the question is "the busiest day in `[l, r]`"?** Counting no longer works with 2 boundaries. Group equal days into (day, count) pairs and use a range maximum structure such as a sparse table over the pairs.
- **What if `q` is huge but all questions are known in advance?** Sort the questions too and sweep both lists with 2 pointers, O((m + q) log) for the sorts and linear after.

**Revision card:** put all `4m` review days in 1 array, sort once; per question, first index `≥ l` and last index `≤ r` with the closed template; answer `last - first + 1`; keep duplicates.

**When many questions ask how many values fall in a range, sort the values once and let 2 binary searches find the 2 ends of the block.**
