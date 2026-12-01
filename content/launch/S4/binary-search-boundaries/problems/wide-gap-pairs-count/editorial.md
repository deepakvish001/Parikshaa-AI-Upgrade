## Problem

**Given `n` joining days in non-decreasing order and a gap `d`, count the pairs of students `i < j` whose days differ by at least `d`: `a[j] - a[i] ≥ d`.**

```
Input:
6 3
1 2 4 4 7 9

Output:
10
```

The student of day 1 pairs with the 4 students of days 4, 4, 7 and 9. The student of day 2 pairs with days 7 and 9. Each of the 2 students of day 4 pairs with days 7 and 9, because a gap of exactly 3 counts. Days 7 and 9 have nobody 3 days after them. `4 + 2 + 2 + 2 = 10`.

## Understand The Problem

Let's not jump to code. Counting pairs sounds like "2 loops", and at 2 · 10^5 students that is far too slow. The sorted order is the hint, so let's see what it gives us.

Read the statement again and mark the key parts:

- The days are **sorted**, `a[1] ≤ a[2] ≤ ... ≤ a[n]`, and **repeats are allowed**.
- A pair is `i < j`, so each pair of students is counted **once**. In a sorted list the later index is the newer (or same-day) student, so `a[j] - a[i]` is never negative.
- The test is **`a[j] - a[i] ≥ d`**, with `≥`. **This is important:** a gap of exactly `d` counts.
- `d` can be **0**. Then every pair counts, and the answer is `n(n - 1) / 2`.
- We print **1 number**, the count.

Here is Sample 1 with its indexes (0-based, as in the code):

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 1 | 2 | 4 | 4 | 7 | 9 |

> **Note:** In an interview, ask "is a gap of exactly `d` enough?", "can `d` be 0?" and "how big can the answer get?" before you write code. The first decides `>` against `≥`, the second hides a self-pair bug, and the third decides the type of the counter.

The shape of the solution, before we know it:

```
read n, d and the days -> for each i: find how many j > i are far enough -> add them up in 64 bits -> print 1 number
```

### Questions about the input

- How many students? **From 1 to 2 · 10^5.**
- How big is `d`? **From 0 to 10^9.**
- How big is a day? **From 0 to 10^9.** So `a[i] + d` can be about `2 · 10^9`, past the `int` limit of `2,147,483,647`.
- Is the list sorted? **Yes, non-decreasing.**
- Can 2 students share a day? **Yes**, even many of them.

### Questions about the output

- How many numbers? **1.**
- Can it be 0? **Yes**, for example with 1 student, or when `d` is larger than `a[n] - a[1]`.
- How big can it be? At most all pairs, `n(n - 1) / 2`. For `n = 2 · 10^5` that is `19,999,900,000`, about `2 · 10^10`. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few by hand.

**Example 1:** Sample 1, days `1 2 4 4 7 9` with `d = 3` → `10`.

**Why this example?** It has a repeated day (4, 4), gaps that are exactly `d` (1 to 4 and 4 to 7), gaps below `d` (1 to 2, 2 to 4, 7 to 9), and students at the end with no partner. Every piece of the rule shows up once.

**Example 2:** days `5 5 5 8` with `d = 0` → `6`.

**Why this example?** With `d = 0` every pair counts, including 2 students of the same day. The answer is `4 · 3 / 2 = 6`. It is the case that breaks a search over the whole list, as we will see.

**Example 3:** days `2 6 6 10 13` with `d = 4` → `8`.

**Why this example?** The gap from 2 to 6 is exactly 4, twice. The gap from 10 to 13 is 3, just below `d`. So both sides of the boundary of `≥` are tested.

**Example 4:** days `1 3 5 9` with `d = 9` → `0`.

**Why this example?** The whole span is `9 - 1 = 8 < 9`, so no pair works. The answer 0 is a real answer, and every search must handle "no partner" without breaking.

Let's start from index 0 and count Example 1 by hand, the slow way: every pair.

- `i = 0` (day 1): with day 2, gap 1, no. Day 4, gap 3, yes. Day 4, yes. Day 7, yes. Day 9, yes. **4 pairs.**
- `i = 1` (day 2): day 4, gap 2, no. Day 4, no. Day 7, gap 5, yes. Day 9, yes. **2 pairs.**
- `i = 2` (day 4): day 4, gap 0, no. Day 7, gap 3, yes. Day 9, yes. **2 pairs.**
- `i = 3` (day 4): day 7, yes. Day 9, yes. **2 pairs.**
- `i = 4` (day 7): day 9, gap 2, no. **0 pairs.**
- `i = 5` (day 9): nobody after it. **0 pairs.**

Total `4 + 2 + 2 + 2 + 0 + 0 = 10`.

Look at each row. For `i = 0` the answers were no, yes, yes, yes, yes. For `i = 1`: no, no, yes, yes. Always some "no" first, then only "yes". That is not luck.

Observations:

- **For a fixed `i`, the good partners are a suffix.** The days grow with `j`, so `a[j] - a[i]` grows (or stays the same) with `j`. Once it reaches `d`, it stays at least `d`. The test "is `j` a partner of `i`?" is false, ..., false, true, ..., true over `j = i + 1, ..., n - 1`.
- **So we only need the first partner.** If `j` is the first `j > i` with `a[j] - a[i] ≥ d`, then `i` has exactly `n - j` partners: `j, j + 1, ..., n - 1`.
- **Finding that first `j` is "first true".** The test `a[j] ≥ a[i] + d` is monotone over `j`, so a binary search finds the first true in O(log n). If there is no true, use the default `j = n`, which gives `n - n = 0` partners.
- **The search starts after `i`.** Pairs are `i < j`. Searching from index 0 can return `i` itself or a student before it, and then the count is wrong. It only matters when `d = 0`, which makes this bug easy to miss.
- **Add everything up in 64 bits.** Each `n - j` is small, but the sum can be about `2 · 10^10`.

**Recap so far.** (1) For a fixed `i`, the partners form a suffix of the list. (2) The start of that suffix is a first true over `i + 1..n - 1`. (3) Student `i` adds `n - j`. (4) The sum of all those needs 64 bits. That is the whole algorithm; the rest is getting the range and the comparison exactly right.

**A wrong turn first.** A first-true search over a sorted list is `lower_bound`, so the hand writes `j = lower_bound(a, a + n, a[i] + d)` over the **whole** list and adds `n - j`. On Example 1 it works: for `d > 0`, the first day `≥ a[i] + d` is always after `i`, because `a[i] + d > a[i]`. On Example 2 (`5 5 5 8`, `d = 0`) it does not: for `i = 1` (day 5), the first day `≥ 5` is index 0, so it adds `4 - 0 = 4` instead of 2. The total comes out `4 + 4 + 4 + 1 = 13`. **But this gives the wrong answer!** The answer is 6. The search counted student 1 with itself, and with student 0, who is already counted in the pair `(0, 1)`. **Lesson: when the problem says `i < j`, the search range is `i + 1..n - 1`. A range that "usually" works because the test happens to exclude the other indexes breaks on the 1 input where it does not.**

**A second wrong turn.** Someone reads "at least `d` days apart" and writes the test as `a[j] - a[i] > d`. On Example 1, the pairs (day 1, day 4), (day 1, day 4), (day 4, day 7) and (day 4, day 7) have a gap of exactly 3 and are dropped, so it prints 6. **But this gives the wrong answer!** The answer is 10. **Lesson: turn each word of the statement into the exact comparison before you code. "At least" is `≥`; and a boundary case in the samples (a gap of exactly `d`) is there to check it.**

### Brute force

The plain way is the hand count: check every pair.

```
cnt = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if a[j] - a[i] >= d: cnt += 1
print cnt
```

It is clearly correct: every pair `i < j` is looked at once. It uses a 64-bit `cnt`.

How slow is it? It checks `n(n - 1) / 2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10` checks, and the C++ version takes more than 10 seconds against a 1 second limit. Even `n = 1.1 · 10^5` takes almost 4 seconds. It is a fine checker for small tests.

Where is the waste? For each `i` it checks every `j`, but we just saw that the answers for `j` are "no, no, ..., yes, yes, ...". Checking the "yes" part 1 by 1 is pointless: once we know where it starts, we know its length.

### Optimal

For each `i`, find the first partner with a binary search, and add the length of the suffix.

**Step 1: the target day.** Student `i` needs a partner on day `need = a[i] + d` or later. Compute it in 64 bits: `a[i] + d` can be `2 · 10^9`.

**Step 2: first true over `i + 1..n - 1`.** The test `a[mid] ≥ need` is false, then true. Use the chapter's template with the default `j = n`:

```
lo = i + 1, hi = n - 1, j = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= need: j = mid, hi = mid - 1
    else: lo = mid + 1
cnt += n - j
```

When `i = n - 1`, the range is `lo = n, hi = n - 1`, empty; the loop does not run, `j = n`, and 0 is added. No special case.

Let's walk Example 1 (`n = 6`, `d = 3`).

- `i = 0`, `need = 4`. Range 1..5: `mid = 3`, `a[3] = 4 ≥ 4`, `j = 3`, `hi = 2`. `mid = 1`, `a[1] = 2`, no, `lo = 2`. `mid = 2`, `a[2] = 4`, yes, `j = 2`, `hi = 1`. Done: `j = 2`, add `6 - 2 = 4`. `cnt = 4`.
- `i = 1`, `need = 5`. Range 2..5: `mid = 3` (4, no, `lo = 4`), `mid = 4` (7, yes, `j = 4`, `hi = 3`). Add `6 - 4 = 2`. `cnt = 6`.
- `i = 2`, `need = 7`. Range 3..5: `mid = 4` (7, yes, `j = 4`, `hi = 3`), `mid = 3` (4, no, `lo = 4`). Add 2. `cnt = 8`.
- `i = 3`, `need = 7`. Range 4..5: `mid = 4` (7, yes, `j = 4`). Add 2. `cnt = 10`.
- `i = 4`, `need = 10`. Range 5..5: `mid = 5` (9, no). `j` stays 6. Add 0.
- `i = 5`, `need = 12`. Range 6..5, empty. Add 0.

`cnt = 10`, the same as the hand count. Notice that for `i = 2` and `i = 3`, the 2 students of day 4, the search found the same `j = 4`: same day, same partners. And for `i = 2` the search did not count `i = 3` (day 4 as well), because the gap 0 is below `d`.

Example 3 (`2 6 6 10 13`, `d = 4`) checks the boundary of `≥`. For `i = 0`, `need = 6`, and the search over 1..4 stops at `j = 1`, the first day 6: the gap is exactly 4 and it counts, so add `5 - 1 = 4`. For `i = 1` and `i = 2` (day 6), `need = 10`, `j = 3`, add 2 each. For `i = 3` (day 10), `need = 14`, nobody, add 0. For `i = 4`, the range is empty. Total `4 + 2 + 2 = 8`. With `>` in place of `≥`, the search for `i = 0` would skip both days 6 and stop at `j = 3`, adding only 2.

Now Example 2 (`5 5 5 8`, `d = 0`): `need = a[i]`. For `i = 0` the range is 1..3 and every day is `≥ 5`, so `j = 1`, add 3. For `i = 1`, `j = 2`, add 2. For `i = 2`, `j = 3`, add 1. For `i = 3`, the range is empty, add 0. Total 6. Because the search starts at `i + 1`, `d = 0` simply gives "everyone after `i`".

> **Note:** The default `j = n` is the answer to "no partner at all". It makes `n - j = 0` without an `if`. In the first-true template the default is always "the value that means no true was found", and choosing it so that the formula still works is the neat way.

**C++.**

```cpp
long long cnt = 0;
for (int i = 0; i < n; i++) {
    long long need = a[i] + d;
    int lo = i + 1, hi = n - 1, j = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= need) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cnt += n - j;
}
```

`a` is a `vector<long long>`, so `a[i] + d` is computed in 64 bits. With `int` days, `a[i] + d` could pass `2^31 - 1` and overflow, which is undefined behaviour in C++.

**Java.**

```java
long cnt = 0;
for (int i = 0; i < n; i++) {
    long need = a[i] + d;
    int lo = i + 1, hi = n - 1, j = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= need) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cnt += n - j;
}
```

In Java an `int` overflow does not crash: it wraps around. With `int cnt`, the test with 2 · 10^5 students and `d = 0` has the answer 19999900000, and the `int` prints a wrapped, wrong number. That is why `cnt` is `long` from the start.

**Why is it correct?** Fix `i`. The days after `i` are sorted, so the set of `j > i` with `a[j] ≥ a[i] + d` is a suffix `j0, j0 + 1, ..., n - 1` (maybe empty). The first-true template over `i + 1..n - 1` returns exactly `j0`, or `n` when the suffix is empty. So `n - j` is the number of partners of `i` with a larger index. Every pair `i < j` is counted exactly once, under its smaller index `i`. Adding over all `i` gives the answer.

**Two pointers also pass.** As `i` grows, `a[i] + d` grows (or stays), so the first partner `j` never moves left. Keep `j` from the previous `i`, make sure `j ≥ i + 1`, and move it right while `a[j] < a[i] + d`. `j` moves at most `n` times in all, so this is O(n) after the input. It gives the same answers. We use binary search because this chapter is about it, and because it works even when you only need the count for a few `i`, not all of them.

Here is the two-pointer version as pseudocode:

```
j = 1, cnt = 0
for i = 0 .. n - 1:
    if j < i + 1: j = i + 1
    while j < n and a[j] < a[i] + d: j += 1
    cnt += n - j
```

On Example 1 (`1 2 4 4 7 9`, `d = 3`): for `i = 0`, `j` walks from 1 to 2 (day 4 is the first `≥ 4`), add 4. For `i = 1`, `j` walks from 2 to 4 (day 7 is the first `≥ 5`), add 2. For `i = 2` and `i = 3`, `j` stays at 4, add 2 and 2. For `i = 4`, `j` walks to 5 and then to 6 (nobody is `≥ 10`), add 0. For `i = 5`, `j` is already 6, add 0. Total 10, and `j` moved only 6 times in all. The line `if j < i + 1` matters when `d = 0`: then `j` must still stay after `i`, and without it the first wrong turn comes back.

**Counting the other way.** You can also fix the newer student `j` and count the older ones: the `i < j` with `a[i] ≤ a[j] - d`. Over `i = 0..j - 1` that test is true, ..., true, false, ..., so the last true `i` gives `i + 1` partners (or 0 when there is no true). It is the same count, seen from the other end. It is a good check on your understanding: the range is again "only the indexes on the correct side", now `0..j - 1`, and `a[j] - d` can be negative, which is fine because then nobody qualifies.

**Library note.** In C++, `lower_bound(a.begin() + i + 1, a.end(), a[i] + d) - a.begin()` is exactly our `j`, and in Python `bisect_left(a, a[i] + d, i + 1)`. Note the start argument: without it you get the first wrong turn. Both pass here.

**Complexity boxes.** The brute force is O(n²). What could be better? An O(n log n) means "a sort, or a binary search per element": the list is already sorted, so 1 binary search per `i` is the natural fit. O(n) means 1 pass with O(1) per step: the two pointers above. We cannot go below O(n), because we must read every day.

## Writing The Solution

If the "suffix of partners" picture is clear, the code is short. Sanity checks first:

- Does the search start at `lo = i + 1`, not at 0?
- Is the test `a[mid] ≥ need` (with `≥`), and is `need = a[i] + d` in 64 bits?
- Is the default `j = n`, so that "no partner" adds 0?
- Is `cnt` 64-bit, and is `n - j` added for every `i`, including the last ones?
- Are `lo`, `hi` and `j` set again for every `i`?
- Is the input read fast? There are up to 2 · 10^5 numbers.

**About the input size.** A test with 2 · 10^5 days of up to 10 digits would be over 2 MB, more than the judge allows, so the largest tests use days below 1000 with many repeats. The `int` traps are still tested: the count passes `2^31 - 1` on those large tests, and `a[i] + d` passes it on tests with days near `10^9` and `d = 10^9`.

**What overflow looks like.** In the test where all 2 · 10^5 students joined on the same day and `d = 0`, the answer is 19999900000. A Java solution with `int cnt` prints -1474936480 instead: the true value minus 5 times 2^32. Nothing crashes and nothing warns. Each single step `cnt += n - j` adds less than 2 · 10^5, so no one step looks dangerous; it is the sum of 2 · 10^5 such steps that passes the limit. That is the usual way a counter overflows, and the reason to ask "how big can the total get?" for every counter, not only for the values you read.

**Test it against the brute force.** A stress test with random sorted lists of up to 10 days, values in a small range (so repeats and exact gaps are common), and `d` from 0 to the span plus 1, finds the strict `>` bug at once and the whole-list search as soon as `d = 0` comes up. Make sure `d = 0` is in the mix on purpose.

[[code-tabs]]

The C++, Java and Python code match step by step: read the days, then for each `i` compute `need`, run first true over `i + 1..n - 1`, and add `n - j`. The C version is the same with `scanf`. JavaScript numbers hold whole numbers exactly up to about `9 · 10^15`, so a plain number is safe for a count of about `2 · 10^10`.

## Testing / Reflection

Let's run the code on Sample 1. We watch, for each student, the target day `need`, the first partner `j` that the search finds, and the running count.

[[visual:mentor-gap-dry-run]]

The searches end at `j = 2, 4, 4, 4, 6, 6`, so the students add `4, 2, 2, 2, 0, 0` and the count is 10.

**Time complexity:** 1 binary search of O(log n) steps for each of the `n` students, so O(n log n). For `n = 2 · 10^5` that is about `3.6 · 10^6` search steps, against `2 · 10^10` checks for the brute force. Two pointers bring it to O(n).

**Space complexity:** O(n) for the days. The counter and the search variables are O(1).

Interesting observations:

- **A monotone test over `j` turns "count the `j`" into "find the first `j`".** Counting a suffix only needs its start.
- **The default of first true does real work.** `j = n` makes "no partner" give 0 with the same formula.
- **`d = 0` is a different problem in disguise.** It is just `n(n - 1) / 2`, and it is the one input where a wrong search range shows.
- **Same day, same partners.** Students who joined on the same day get the same `j`, which is what makes two pointers possible too.
- **The answer is much bigger than the input.** 2 · 10^5 small numbers can give an answer near `2 · 10^10`.

How we tested it:

- The brute force, checking every pair, checked every small test.
- `d = 0` with repeated and with different days catches a search that starts at 0.
- Equal gaps of exactly `d` (days 0, 7, 14, ... and `d = 7`) catch `>` in place of `≥`.
- `d` larger than the whole span checks the answer 0 and the default `j = n`.
- Days near `10^9` with `d = 10^9` push `a[i] + d` past `2^31 - 1`.
- 2 · 10^5 students with `d = 0` give 19999900000 pairs, which catches an `int` counter.
- 2 · 10^5 students in the large tests catch the double loop.

Common mistakes:

- Searching the whole list for the first partner, not only after `i`.
- Using `>` instead of `≥`.
- Keeping the count, or `a[i] + d`, in a 32-bit `int`.
- Adding `n - j - 1` or `n - 1 - j` "to skip `i`" when the search already starts after `i`.
- The O(n²) double loop.

Related problems in this chapter: `kth-missing-token` (first true on a value computed from each index, with 64-bit numbers), `farthest-stop-on-pass` (last true over a range that starts at the query's own index) and `register-span-between-names` (2 bounds on a sorted list with repeats, turned into a count).

Interview follow-ups:

- **What if the list is not sorted?** Sort it first. The pairs are unordered pairs of students with `|a[i] - a[j]| ≥ d`, so the order does not change the answer. O(n log n).
- **What if we want pairs with a gap of at most `d`?** For each `i`, count the `j > i` with `a[j] ≤ a[i] + d` (last true), or take all pairs minus the pairs with a gap of at least `d + 1`.
- **What if we want the pairs with a gap between `d1` and `d2`?** Count "at least `d1`" minus "at least `d2 + 1`".
- **What if there are many questions, each with its own `d`?** Each question is a fresh pass: O(n) with two pointers or O(n log n) with the searches, so `q` questions cost O(q · n). Sort the questions by `d` and nothing is shared, because every `i` moves its own `j`. Going faster needs heavier tools than this chapter, so ask about the limits first.
- **What if each student can be in only 1 pair, and we want as many pairs as possible?** That is a greedy matching problem, not a count: the two-pointers chapter has it as `stall-pairs-far-apart`.

**Revision card:** for each `i`: `need = a[i] + d` (64-bit); `j` = first true of `a[j] ≥ need` over `i + 1..n - 1`, default `n`; `cnt += n - j` (64-bit); O(n log n); two pointers also pass in O(n); never search from 0, never use `>`.

**When a test over `j` is false and then true, you never count the true ones 1 by 1: find where they start, and the count is the length of the rest.**
