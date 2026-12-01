## Problem

**Given the runs of `n` innings, find the largest level `h` such that at least `h` innings have a score of at least `h` runs.**

```
Input:
7
12 3 0 6 1 5 4

Output:
4
```

Which innings have at least 4 runs? 12, 6, 5 and 4. That is 4 innings, so level 4 is earned. For level 5 we would need 5 innings of at least 5 runs, but only 12, 6 and 5 qualify, which is 3. So the answer is 4.

## Understand The Problem

Let's not jump to code. The definition has the letter `h` in two places, and that is exactly where people get confused. Let's read it slowly.

Level `h` asks for **two things at once**:

1. A **count**: at least `h` innings.
2. A **size**: each of those innings has at least `h` runs.

The same number `h` controls both. A batter with 1 innings of 500 runs earns only level 1: the size is huge, but the count is 1. A batter with 50 innings of 2 runs earns only level 2: the count is huge, but the size is 2. The level rewards being **good often**, which is why the coach calls it a form badge.

Now the details that decide the output:

- **"At least" means `≥`, on both sides.** A score of exactly `h` counts for level `h`. With scores `4 4 4 4`, level 4 is earned.
- **Level 0 is always earned.** "At least 0 innings with at least 0 runs" is true for anyone. So the answer is never undefined.
- **The answer is at most `n`.** Level `n + 1` would need `n + 1` innings, and there are only `n`.
- **Scores can be 0** and can be as large as `10^9`.

The shape of the solution, before we know it:

```
read n and the n scores -> find the largest h with count(scores >= h) >= h -> print h
```

> **Note:** When a definition uses one variable for two roles (here, both "how many" and "how big"), write out a tiny example for 2 or 3 values of that variable by hand. It is the fastest way to be sure you read it right.

### Questions about the input

- How many innings? **From 1 to 10^5.**
- Can a score be 0? **Yes.**
- How large can a score be? **Up to 10^9.** Much larger than `n`, which matters for a count array.
- Are the scores sorted? **No.**
- Can scores repeat? **Yes.**

### Questions about the output

- What is the range of the answer? **From 0 to `n`.**
- Is there always an answer? **Yes,** at least level 0.
- Does anything overflow? **No.** The answer and every count are at most `10^5`, and a score fits in an `int`. This problem's trap is an index, not a sum.

Short questions, but each one shapes the code: the answer range tells us how big a count array must be, and the score range tells us we cannot index by the raw score.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7`, scores `12 3 0 6 1 5 4` → `4`.

**Why this example?** It is a random mix: a big score, a zero, values below and above the answer. Level 4 holds and level 5 fails, and both checks are easy to do by hand.

**Example 2:** `n = 4`, scores `0 0 0 0` → `0`.

**Why this example?** It shows that the answer can be 0. A loop that only looks at levels from 1 up, and never sets a default, has nothing to print here.

**Example 3:** `n = 5`, scores `100 100 100 100 100` → `5`.

**Why this example?** Every score is much bigger than `n`. The answer is `n` itself, the largest possible. It catches 2 bugs at once: a loop that never tries `h = n`, and a count array indexed by the raw score 100 when it only has `n + 1 = 6` boxes.

Let's hand check Example 1 for every level, from index 0:

- `h = 0`: always earned.
- `h = 1`: scores ≥ 1 are 12, 3, 6, 1, 5, 4. That is 6, and 6 ≥ 1. Earned.
- `h = 2`: scores ≥ 2 are 12, 3, 6, 5, 4. That is 5 ≥ 2. Earned.
- `h = 3`: 12, 3, 6, 5, 4. That is 5 ≥ 3. Earned.
- `h = 4`: 12, 6, 5, 4. That is 4 ≥ 4. Earned.
- `h = 5`: 12, 6, 5. That is 3, and 3 < 5. Not earned.
- `h = 6`: 12, 6. That is 2 < 6. Not earned.
- `h = 7`: 12. That is 1 < 7. Not earned.

The answer is 4.

Observations:

- **The levels that work form a prefix: 0, 1, ..., 4, then nothing.** If level `h` is earned, level `h - 1` is too: the same `h` innings have at least `h > h - 1` runs, and `h ≥ h - 1` of them is enough. So "earned" is **monotone**. Once a level fails, every higher level fails too.
- **As `h` goes up, the count of scores ≥ `h` goes down,** while the requirement `h` goes up. The answer is where the falling count meets the rising requirement.
- **A score above `n` behaves exactly like a score of `n`.** Every level we ever check is at most `n`, and for each of them "score ≥ `h`" is true for 12 just as for 7. This is the key to an O(n) count array.

### Brute force

Try every level from 0 to `n`, count the scores that are at least `h`, and remember the largest level that works.

```
best = 0
for h = 0 to n:
    c = number of scores with s >= h
    if c >= h: best = h
print best
```

It follows the definition word by word, so it is clearly correct. How slow is it? For each of the `n + 1` levels it scans all `n` scores: about `n^2` steps. For `n = 10^5` that is `10^10` steps, far beyond 1 second. On small tests it is our checker, `brute.py`.

### Better

Sort the scores from largest to smallest. Call the sorted list `a`, so `a[0] ≥ a[1] ≥ ... ≥ a[n - 1]`.

Now "at least `h` scores are ≥ `h`" has a simple test: **the `h`-th largest score, `a[h - 1]`, is at least `h`.** If it is, then `a[0], ..., a[h - 1]` are all at least `h`, which is `h` scores. If it is not, then at most `h - 1` scores are ≥ `h`, because everything from `a[h - 1]` onwards is smaller than `h`.

Example 1 sorted descending is `12 6 5 4 3 1 0`:

- `h = 1`: `a[0] = 12 ≥ 1`. Yes.
- `h = 2`: `a[1] = 6 ≥ 2`. Yes.
- `h = 3`: `a[2] = 5 ≥ 3`. Yes.
- `h = 4`: `a[3] = 4 ≥ 4`. Yes.
- `h = 5`: `a[4] = 3 < 5`. No, and by monotonicity we can stop.

Answer 4. This costs O(n log n) for the sort and O(n) for the scan. That already passes easily. But this chapter is about counting sort, and there is an O(n) way that also teaches a useful trick.

### Optimal

Counting sort needs a small value range. The scores go up to `10^9`, so a count array indexed by score is impossible. But remember the observation: **a score above `n` acts like a score of `n`**. So we **cap** every score at `n`:

```
cnt[0..n] = 0
for each score s: cnt[min(s, n)] += 1
```

Now `cnt` has only `n + 1` boxes, and box `v` holds how many scores are exactly `v` (for `v < n`) or at least `n` (for `v = n`).

Then walk `h` from `n` down to 1 and keep a running total `atleast` = how many scores are ≥ `h`. When we step from `h + 1` to `h`, the scores that become "≥ `h`" are exactly the ones in box `h`. So:

```
atleast = 0
for h = n down to 1:
    atleast += cnt[h]
    if atleast >= h: answer = h, stop
answer = 0 if the loop never stopped
```

Because we walk from the top, the **first** `h` that works is the **largest**. And by monotonicity we can stop right there.

Let's walk Example 1 with `n = 7`. The scores `12 3 0 6 1 5 4` go into the boxes; 12 is capped to 7:

```
box:   0  1  2  3  4  5  6  7
cnt:   1  1  0  1  1  1  1  1
```

- `h = 7`: `atleast = 0 + 1 = 1`. Is `1 ≥ 7`? No.
- `h = 6`: `atleast = 1 + 1 = 2`. Is `2 ≥ 6`? No.
- `h = 5`: `atleast = 2 + 1 = 3`. Is `3 ≥ 5`? No.
- `h = 4`: `atleast = 3 + 1 = 4`. Is `4 ≥ 4`? Yes. Answer 4.

Example 3: `n = 5`, all scores 100, all capped into box 5: `cnt[5] = 5`. At `h = 5`, `atleast = 5 ≥ 5`. Answer 5, found in the very first step.

Example 2: all scores 0, so `cnt[0] = 4` and boxes 1 to 4 are empty. The loop runs `h = 4, 3, 2, 1` with `atleast = 0` every time and never stops. Box 0 is never added, which is right: a score of 0 never helps a level of 1 or more. The answer stays 0.

This walk is the same running total you met in the lesson's stable counting sort, only taken from the top. There, prefix counts told each value where its block starts in the sorted output. Here, the suffix count `cnt[h] + ... + cnt[n]` tells us how many scores sit at or above `h`, which is the position of `h` in a descending order. So we never build the sorted list at all: we read the one fact we need straight from the counts.

Could we walk upwards instead, from `h = 1`? Yes, but then `atleast` starts at `n - cnt[0]` and shrinks, and we must keep going while the level is earned and remember the last success. Walking down is simpler, because the first success is the answer and the loop can stop at once.

**Why is it correct?** At the moment we test `h`, `atleast` is the sum of `cnt[h] + cnt[h + 1] + ... + cnt[n]`, which is exactly the number of scores ≥ `h` (with capping, a score ≥ `n` sits in box `n` and is counted for every `h ≤ n`, which is correct). So the test `atleast ≥ h` is the definition of "level `h` is earned". The first `h` from the top that passes is the largest earned level.

Now the tempting wrong turns.

The first is the **missing cap**. You learnt counting sort with "make an array as big as the largest value", so you write `cnt = new int[n + 1]` and then `cnt[s]++`. On Example 1 the score 12 goes to box 12 of an array with 8 boxes. **But this gives a crash!** In Java it is an `ArrayIndexOutOfBoundsException`, in C++ it silently writes into memory that is not yours. The fix is one `min(s, n)`, and the lesson is bigger: a count array only needs the **range that matters for the answer**, not the range of the input.

The second is **strict instead of at least**. Writing `if (a[h - 1] > h)` feels natural ("more than h"). On `4 4 4 4` it rejects level 4, because `4 > 4` is false, and prints 3. Read the statement's "at least" as `≥`, every time.

The third is **forgetting `h = n`**. In the sorted version, some people loop `h` from 1 to `n - 1`, worried that `a[h - 1]` with `h = n` is out of range. It is not: `a[n - 1]` is the last element. Skipping it breaks Example 3, which prints 4 instead of 5. Always try both ends of the answer range, 0 and `n`.

> **Note:** "Cap at `n`" is a general trick. Whenever the answer can never exceed some bound `B`, any input value above `B` can be treated as `B`. That turns a huge value range into a small one, and a small range is where counting sort shines.

**C++: count with a cap, then walk down.**

```cpp
vector<int> cnt(n + 1, 0);
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    cnt[min<long long>(x, n)]++;
}
int atleast = 0, ans = 0;
for (int h = n; h >= 1; h--) {
    atleast += cnt[h];
    if (atleast >= h) { ans = h; break; }
}
cout << ans << "\n";
```

`min<long long>(x, n)` makes both arguments the same type; plain `min(x, n)` with `long long x` and `int n` does not compile.

**Java: the same with `int[]`.**

```java
int[] cnt = new int[n + 1];
for (int i = 0; i < n; i++) {
    int x = in.nextInt();
    cnt[Math.min(x, n)]++;
}
int atleast = 0, ans = 0;
for (int h = n; h >= 1; h--) {
    atleast += cnt[h];
    if (atleast >= h) { ans = h; break; }
}
System.out.println(ans);
```

A score up to `10^9` fits in an `int`, so `in.nextInt()` is safe here.

## Writing The Solution

If the counting idea is clear, the code is short. Sanity checks first:

- Does the count array have `n + 1` boxes, 0 to `n`?
- Is every score capped with `min(s, n)` before it is used as an index?
- Does the loop start at `h = n` and go down to 1?
- Is the test `atleast >= h`, not `>`?
- Does the answer default to 0 when no level from 1 to `n` works?

[[code-tabs]]

All 5 programs build the capped count array in 1 pass and then walk down from `n` with a running count. No sort is needed, so the work is O(n). Java reads with the `In` reader; `Scanner` would be slow for 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the running count meet the level.

[[visual:badge-count-dry-run]]

The boxes are `1 1 0 1 1 1 1 1`, with 12 capped into box 7. Walking down, the count grows 1, 2, 3, 4, while the level falls 7, 6, 5, 4. They meet at 4.

**Time complexity:** O(n). 1 pass fills the count array, and the walk down visits at most `n` boxes. For `n = 10^5` that is about `2 · 10^5` steps, against `10^10` for the brute force and about `1.7 · 10^6` comparisons for the sort.

**Space complexity:** O(n) for the count array, and we do not even need to store the scores.

Interesting observations:

- **The answer is monotone.** Every level below the answer is earned, every level above is not. That is why walking from the top and stopping at the first success is correct.
- **The answer is bounded by `n`, so the values can be capped at `n`.** A huge value range shrank to `n + 1` boxes.
- **Sorted descending, the test is one comparison:** `a[h - 1] ≥ h`.
- **The running count is a suffix sum** of the count array: `cnt[h] + ... + cnt[n]`.

How we tested it:

- The brute force, which checks every level from the definition, checked every small test.
- Tests with scores far above `n`, and tests where every score is at least `n`, catch a missing cap and a loop that skips `h = n`.
- Tests with many scores exactly equal to the answer catch `>` instead of `≥`.
- Tests of all zeros check that the answer 0 is printed.
- Tests with `n = 10^5` check the speed, and tests with scores near `10^9` check reading large values.

Common mistakes:

- Indexing the count array by the raw score.
- Using `>` where the statement says "at least".
- Looping `h` only up to `n - 1`.
- Starting the walk at `h = 0` and going up, but then printing the **first** success (0) instead of the last.
- Forgetting that the answer can be 0.

Related problems in this chapter: `exam-marks-counting-sort` (the plain counting sort on a small range), `dense-rank-scoreboard` (ranks from a sorted order), and `sort-by-menu-order` (sorting by a key that is not the value).

Interview follow-ups:

- **What if the scores are already sorted?** Then the level can be found with a binary search on `h`, in O(log n), because "level `h` is earned" is monotone.
- **What if new innings keep arriving?** The level never goes down when a score is added, and it goes up by at most 1. Keep a count of scores above the current level and raise it when that count passes the level.
- **What if we want the level for every prefix of the season?** Use the same idea online, or a Fenwick tree over capped scores.
- **Why not just sort?** Sorting is fine and simpler to explain. The count array shows that the bound on the answer can beat the O(n log n) of sorting.

**Revision card:** `cnt[min(s, n)]++`; for `h = n` down to 1: `atleast += cnt[h]`, stop when `atleast ≥ h`; else 0. Or sort descending and find the largest `h` with `a[h - 1] ≥ h`. O(n).

**When the answer can never pass a bound, cap the values at that bound: a huge range becomes a small count array, and counting sort does the rest.**
