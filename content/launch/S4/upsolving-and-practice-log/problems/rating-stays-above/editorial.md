## Problem

**Given the ratings `rating[1..n]` after `n` contests in order, answer `q` targets: for a target `t`, print the first contest `i` such that `rating[i]`, `rating[i + 1]`, ..., `rating[n]` are all at least `t`, or `-1` if `rating[n] < t`.**

```
Input:
6 4
1200 1350 1280 1420 1390 1510
1300 1500 1600 1390

Output:
4
6
-1
4
```

For 1300: the rating reaches 1350 after contest 2, but falls to 1280 after contest 3. From contest 4 on it is 1420, 1390, 1510, never below 1300, so the answer is 4. For 1500, only the last rating is high enough: 6. For 1600, even the latest rating 1510 is lower: -1. For 1390, the rating 1390 after contest 5 is equal to the target, which is allowed: 4.

## Understand The Problem

This chapter says: pick your practice problems at your rating plus 100 to plus 200. But "your rating" moves after every contest. A good contest pushes it up, a bad one pulls it down. So when can you say you are a 1400 coder? Not on the day you first touch 1400, because the next contest may take you back to 1330. A fair answer is: **from the contest after which you never went below 1400 again.** That is what Tanvi's tracker computes for every target she types in.

Let's not jump to code. Let's be exact about the condition.

- **Contest `i` works for `t` when every rating from `rating[i]` to `rating[n]` is at least `t`.** It is about the rating after contest `i` and all later ones. Earlier ratings do not matter.
- **Equal is fine.** A rating of exactly `t` is not a drop. Sample 1 asks for 1390, and the rating after contest 5 is exactly 1390; contest 4 still works.
- **We want the smallest working `i`.** If `i` works, then `i + 1` also works, because it checks fewer ratings. So the working contests form a block at the end: `i`, `i + 1`, ..., `n`. We want where the block starts.
- **If `rating[n] < t`, nothing works.** Even contest `n` alone fails, so the block is empty, and we print `-1`.

Here is Sample 1 with a mark for "at least 1300":

| contest | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| rating | 1200 | 1350 | 1280 | 1420 | 1390 | 1510 |
| at least 1300? | no | yes | no | yes | yes | yes |

The answer for 1300 is where the last run of "yes" starts: contest 4. Contest 2 is a "yes" too, but a "no" comes after it.

The shape of the solution, before we know it:

```
read n, q and the ratings -> prepare something in O(n) -> answer each target fast -> print q lines
```

### Questions about the input

- How many contests? **From 1 to 2 · 10^5.**
- How many targets? **From 1 to 2 · 10^5.**
- How big is a rating? **From 0 to 4000.** A target is from 1 to 4000.
- Are the ratings sorted? **No.** They go up and down in any way.
- Can targets repeat, or be in any order? **Yes.** Each one gets its own line.

### Questions about the output

- What does a line hold? **A contest number from 1 to `n`, or `-1`.**
- When is the answer 1? **When every rating is at least `t`,** that is, when `t` is at most the smallest rating.
- When is it `-1`? **Exactly when `rating[n] < t`.** If the latest rating is at least `t`, contest `n` works, so there is always an answer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few targets by hand.

**Example 1:** Sample 1, ratings `1200 1350 1280 1420 1390 1510`, targets `1300`, `1500`, `1600`, `1390` → `4`, `6`, `-1`, `4`.

**Why this example?** Target 1300 is first reached at contest 2 but then lost at contest 3, so "the first time the rating reaches `t`" is not the answer. Target 1600 is above the latest rating, so the answer is `-1`. Target 1390 equals a rating, so it tests "at least" against "more than".

**Example 2:** Sample 2, ratings `1500 1400 1300 1200 1100`, targets `1100`, `1101`, `1000` → `1`, `-1`, `1`.

**Why this example?** The rating falls after every contest. Every target at most 1100 is passed by the whole history, so the answer is 1. A target 1 point above the latest rating gives `-1`, even though the first 4 ratings are far above it.

**Example 3:** Sample 3, ratings `1000 1000 999 1000`, targets `1000`, `999`, `1001` → `4`, `1`, `-1`.

**Why this example?** A drop of just 1 point, to 999 after contest 3, rules out contests 1 to 3 for the target 1000. The ratings are almost flat, so only the exact comparison decides.

Let's start from the last contest and answer Example 1 by hand, for the target 1300. We walk back while the rating is at least 1300:

- Contest 6: 1510, at least 1300. Keep going.
- Contest 5: 1390, yes. Keep going.
- Contest 4: 1420, yes. Keep going.
- Contest 3: 1280, below 1300. Stop.

The run of "yes" from the end is contests 4 to 6, so the answer is 4. For 1500: contest 6 has 1510, yes; contest 5 has 1390, no. The answer is 6. For 1600: contest 6 has 1510, no, right away, so `-1`.

Observations:

- **Only the smallest rating of the tail matters.** Contest `i` works when all of `rating[i..n]` are at least `t`, which is the same as: the minimum of `rating[i..n]` is at least `t`. 1 number per contest decides everything.
- **That minimum can only grow as `i` grows.** `rating[i + 1..n]` is `rating[i..n]` with 1 value removed. Removing a value from a set can keep its minimum or raise it, never lower it.
- **So the "works" column is no, no, ..., then yes, yes, ....** That is the shape binary search loves: a first true search finds where the yes part starts.
- **The minimums do not depend on `t`.** We can compute them once, before the targets, and reuse them for every target.

**A wrong turn first.** The quickest idea: "find the first contest whose rating is at least `t`". On Example 1, target 1300, that is contest 2 with 1350. **But this gives the wrong answer!** The answer is 4, because contest 3 drops to 1280. The first time you reach a rating is not the time you hold it. **Lesson: read the condition word by word. "Never again went below" is a condition on every later contest, not on 1 contest.** In the mistake log, this is a **misread**.

**A second wrong turn.** Someone knows the answer is a binary search, and runs the first true search straight on the ratings: "first `i` with `rating[i] >= t`". On Example 1, target 1300: `lo = 1`, `hi = 6`, `mid = 3`, `rating[3] = 1280`, false, so `lo = 4`; `mid = 5`, `rating[5] = 1390`, true, `ans = 5`, `hi = 4`; `mid = 4`, `rating[4] = 1420`, true, `ans = 4`, `hi = 3`. It prints 4, which is right by luck. On target 1340 it goes `mid = 3` (1280, false), `mid = 5` (1390, true), `mid = 4` (1420, true) and prints 4 again, also right. Now try Example 3 with target 1000: `mid = 2`, `rating[2] = 1000`, true, `ans = 2`, `hi = 1`; `mid = 1`, true, `ans = 1`. It prints 1. **But this gives the wrong answer!** Contest 3 drops to 999, so the answer is 4. **Lesson: binary search needs a monotone test. The raw ratings go up and down, so `rating[mid] >= t` jumps between true and false and the search lands anywhere. Make the array monotone first, here with suffix minimums.** In the mistake log, this is an **algorithm** error.

### Brute force

The plain way follows the hand run: for each target, walk back from the last contest while the rating is at least `t`.

```
for each target t:
    j = n
    while j >= 1 and rating[j] >= t: j -= 1
    if j == n: print -1        (even the last rating is below t)
    else: print j + 1          (the run of "yes" starts after j)
```

It is clearly correct: it finds the last contest with a rating below `t`, and the answer is the contest right after it. If there is none, `j` reaches 0 and the answer is 1.

How slow is it? A target can make it walk all `n` contests, when the whole history passes. With `n = q = 2 · 10^5` that is `4 · 10^10` steps. In our largest tests (1.1 · 10^5 contests and 1.1 · 10^5 low targets) it is about `1.2 · 10^10` steps, and the C++ version takes more than 4 seconds against a 1 second limit. An even plainer brute force tries every `i` from 1 and checks the whole tail, O(n²) per target; we use that one, in Python, as the checker for small tests.

Where is the waste? Every target walks the same ratings from the end and computes, step by step, whether the tail is all at least `t`. The minimum of each tail is the same for every target. We can compute all of them once.

### Optimal

**Step 1: suffix minimums.** Let `sufmin[i] = min(rating[i], rating[i + 1], ..., rating[n])`. Build it from the back in 1 pass:

```
sufmin[n] = rating[n]
for i = n - 1 down to 1:
    sufmin[i] = min(rating[i], sufmin[i + 1])
```

**Step 2: each target is a first true search on `sufmin`.** Contest `i` works exactly when `sufmin[i] >= t`. Since `sufmin` never decreases, the test is false, ..., false, true, ..., true along `i = 1..n`. We use the closed template of this course:

```
lo = 1, hi = n, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if sufmin[mid] >= t: ans = mid, hi = mid - 1
    else: lo = mid + 1
print ans
```

When the test is true at `mid`, `mid` works, so it is a candidate: save it and look left for a smaller one. When it is false, `mid` and everything left of it fail, so look right. We start `ans` at `-1` instead of the usual `hi + 1`, so a target with no working contest prints `-1` with no extra `if`.

Let's walk Example 1. Built from the back:

| i | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| rating[i] | 1200 | 1350 | 1280 | 1420 | 1390 | 1510 |
| sufmin[i] | 1200 | 1280 | 1280 | 1390 | 1390 | 1510 |

- `sufmin[6] = 1510`. `sufmin[5] = min(1390, 1510) = 1390`. `sufmin[4] = min(1420, 1390) = 1390`. `sufmin[3] = min(1280, 1390) = 1280`. `sufmin[2] = min(1350, 1280) = 1280`. `sufmin[1] = min(1200, 1280) = 1200`.
- Target 1300: `mid = 3`, `1280 >= 1300` false, `lo = 4`. `mid = 5`, `1390` true, `ans = 5`, `hi = 4`. `mid = 4`, `1390` true, `ans = 4`, `hi = 3`. Stop: 4.
- Target 1500: `mid = 3` false, `lo = 4`; `mid = 5`, `1390` false, `lo = 6`; `mid = 6`, `1510` true, `ans = 6`, `hi = 5`. Stop: 6.
- Target 1600: every test is false, `lo` moves right past 6, and `ans` stays `-1`.
- Target 1390: `mid = 3` false, `lo = 4`; `mid = 5`, `1390 >= 1390` true, `ans = 5`, `hi = 4`; `mid = 4`, `1390` true, `ans = 4`, `hi = 3`. Stop: 4.

All 4 match the hand run. Look at the row `sufmin`: `1200 1280 1280 1390 1390 1510` never goes down, while the row `rating` goes up and down. The suffix minimum turned a bumpy history into a staircase.

**Why is it correct?** By definition, contest `i` works for `t` exactly when `sufmin[i] >= t`. `sufmin[i] = min(rating[i], sufmin[i + 1]) ≤ sufmin[i + 1]`, so `sufmin` is non-decreasing, and the set of working contests is a suffix `ans..n` of the indexes (possibly empty). The closed first true search keeps the invariant "every index left of `lo` fails, and `ans` is the smallest working index found so far", and it ends when `lo > hi`, with `ans` the smallest working index, or `-1` if none was found.

**The same answer from the other side.** There is a second way to see the answer. Contest `i` fails exactly when some rating from `i` to `n` is below `t`. So the answer is "the last contest with a rating below `t`, plus 1". If no rating is below `t`, that last contest does not exist and the answer is 1; if `rating[n]` itself is below `t`, the last such contest is `n` and the answer would be `n + 1`, which means `-1`. This view explains the brute force: walking back from the end finds exactly that last contest below `t`. It also shows why the raw ratings cannot be searched: "the last index with `rating[i] < t`" is not a boundary of a monotone test, because ratings below `t` can be scattered anywhere. The suffix minimum gathers that scattered information into 1 staircase, so the boundary becomes searchable.

**How many steps does a search take?** For `n = 6` the loop runs at most 3 times, because each step halves the range `lo..hi`: 6, then 3, then 1, then empty. For `n = 2 · 10^5` it runs at most 18 times, because `2^18 = 262144` is larger than `n`. That is why 2 · 10^5 targets cost only a few million steps in total. Compare this with the walk from the end, which can take `2 · 10^5` steps for 1 target alone.

**What the target values tell us.** Notice that `sufmin[1]` is the smallest rating of the whole history. Any target at most `sufmin[1]` is answered by 1 at once, and any target above `sufmin[n] = rating[n]` by `-1`. Every other target lands strictly inside, on 1 of the steps of the staircase. In Example 1 the steps are 1200 (contest 1), 1280 (contests 2 and 3), 1390 (contests 4 and 5) and 1510 (contest 6). A target between 1201 and 1280 gives 2, between 1281 and 1390 gives 4, and between 1391 and 1510 gives 6. So the whole answer table has only as many different values as there are steps.

> **Note:** Before writing a binary search, write down the test and check that it is monotone: false, ..., false, true, ..., true. If you cannot say why it is monotone, the search is a guess. Here the reason is 1 line: a shorter tail has a minimum that is the same or larger.

**C++.**

```cpp
vector<int> sufmin(n + 2, 0);
sufmin[n] = rating[n];
for (int i = n - 1; i >= 1; i--)
    sufmin[i] = min(rating[i], sufmin[i + 1]);
// for each target t:
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`mid = lo + (hi - lo) / 2` is the course habit. Here `lo + hi` would fit in an `int` anyway, but the habit costs nothing and protects you on problems where the range is large.

**Java.**

```java
int[] sufmin = new int[n + 2];
sufmin[n] = rating[n];
for (int i = n - 1; i >= 1; i--)
    sufmin[i] = Math.min(rating[i], sufmin[i + 1]);
// for each target t:
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

The array is 1-based, with index 0 unused, so contest numbers in the code are the contest numbers of the statement and the answer is printed as it is.

**Complexity boxes.** The brute force is O(n · q). The suffix minimums cost O(n) once. Each target then costs O(log n), about 18 steps for `n = 2 · 10^5`. That is O(n + q log n). With ratings only up to 4000, there is also an O(n + 4000) way: a table with the answer for every possible target, filled by 1 sweep. We describe it in the follow-ups; the binary search works for any size of ratings, which is why it is the main method.

## Writing The Solution

If the staircase of `sufmin` is clear, the code is short. Sanity checks first:

- Is `sufmin[n] = rating[n]`, and is the loop running from `n - 1` down to 1?
- Does each step take `min(rating[i], sufmin[i + 1])`, and not the maximum?
- Is the test `sufmin[mid] >= t`, with `>=`?
- Does the search start at `lo = 1`, `hi = n`, `ans = -1`?
- After a true, does it move `hi = mid - 1` and keep going, not stop?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have 1.1 · 10^5 ratings and 1.1 · 10^5 targets, close to 800 KB of input, and up to 2 · 10^5 targets in another test. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**What the tests cover.** The hidden tests have ratings that rise and then drop in the last tenth (they catch "first rating at least `t`"), targets equal to a rating (they catch `>`), zigzag histories (they make the raw-rating search land wrong), flat histories, a latest rating below many targets (answer `-1`), ratings of 0, the top target 4000, and low targets over long histories, where every answer is 1 and the walk from the end has to cross the whole history.

**Test it against the brute force.** A short stress loop finds each slip here fast: random histories of 5 to 8 ratings between 995 and 1005, so that equal values and 1-point drops are common, and targets in the same band. The raw-rating search fails within a few tries, because small bumpy histories are exactly where it guesses wrong. The strict `>` fails as soon as a target equals the minimum of a tail. And "first rating at least `t`" fails on any history with a late dip. Narrow value bands are the trick: with ratings spread over 0 to 4000, a random target rarely equals a rating, and the strict `>` slip would survive many random tests.

[[code-tabs]]

The C++ and Java code match step by step: read the ratings, build `sufmin` from the back, then answer each target with the closed first true search. The C version is the same with plain arrays. JavaScript uses `Int32Array` for the ratings and the minimums, and `(hi - lo) >> 1` for the halving; the numbers are small, so the shift is safe. The Python reference writes the search by hand too, so that its marked lines match the C++ and Java ones.

## Testing / Reflection

Let's run the code on Sample 1. We watch the suffix minimums being built from the back, and then each target answered by 1 binary search.

[[visual:rating-stays-dry-run]]

The suffix minimums come out as `1200 1280 1280 1390 1390 1510`. The 4 searches give 4, 6, -1 and 4.

**Time complexity:** O(n) for the suffix minimums and O(log n) per target, so O(n + q log n) in all. For `n = q = 2 · 10^5` that is about `2 · 10^5 + 2 · 10^5 · 18 ≈ 4 · 10^6` steps, against up to `4 · 10^10` for the walk from the end.

**Space complexity:** O(n) for the ratings and the suffix minimums. The ratings are not needed after `sufmin` is built, so it could even be built in place.

Interesting observations:

- **Make it monotone, then search.** Binary search does not work on raw data that goes up and down. A suffix minimum (or prefix maximum, or prefix sum of non-negative values) turns it into a monotone array, and then the search is safe. This pattern comes back often: "the first time something holds from here on".
- **"From here on" means a suffix.** Conditions about "all later" values are suffix conditions, and suffix minimums or maximums capture them. Conditions about "all earlier" values are prefix conditions.
- **The answer variable handles the empty case.** Starting `ans` at `-1` gives the "no answer" output for free, just as starting it at `hi + 1` gives "past the end".
- **Equal values are the edge.** Most slips in this problem hide in `>` against `>=`. Tests with targets equal to ratings are the ones that tell them apart.

How we tested it:

- The brute force, trying every contest and checking its tail, checked every small test.
- Histories that rise and then dip late catch "first rating at least `t`".
- Targets equal to ratings catch the strict `>`.
- Zigzag and random histories catch the binary search on raw ratings.
- 1.1 · 10^5 contests with 1.1 · 10^5 low targets catch the walk from the end.

Common mistakes, each filed under its mistake-log category:

- **Misread:** printing the first contest whose rating reaches `t`, ignoring later drops. The `wrong-first-reach` solution does this.
- **Edge case:** testing `sufmin[mid] > t`, so a rating equal to `t` counts as a drop. The `wrong-strict-above` solution does this.
- **Algorithm:** binary search on the raw ratings, which are not monotone. The `wrong-search-raw` solution does this.
- **Algorithm:** walking back from the end for every target, O(n · q). The `wrong-scan-from-end` solution does this and runs out of time.
- **Edge case:** forgetting the `-1` case and printing `n + 1`, or 0, when even the latest rating is below `t`.

Related problems in this chapter: `practice-window-picks` (choosing problems at your rating plus 100 to plus 200), `reviews-due-queries` (2 binary searches on a sorted array to count values in a range) and `upsolve-time-budget` (a binary search on prefix sums, another array that is monotone by construction).

Interview follow-ups:

- **Ratings only go up to 4000. Can you answer in O(1) per target?** Yes. For every value `v` from 1 to 4000, the answer is the first `i` with `sufmin[i] >= v`. Sweep `i` from `n` down to 1 and note, for each new minimum, which values it covers; or compute the answers for all 4000 values with 1 pointer that moves right as `v` grows. Then each target is a table lookup.
- **What if new contests keep being added at the end?** A new last rating `x` changes `sufmin[i]` to `min(sufmin[i], x)` for every `i`, which is O(n) per contest. Instead keep a stack of the suffix minimum "steps" (a monotonic stack): adding `x` pops every step with a minimum larger than `x`. Targets then binary search the stack.
- **What if the question is "the first contest after which the rating stayed at most `t`"?** Use suffix maximums and search for the first `i` with `sufmax[i] <= t`.
- **What if the rating must stay at least `t` for exactly the next `k` contests, not forever?** Then it is a sliding window minimum over windows of length `k`, and the answer is the first window whose minimum is at least `t`.
- **What if there are 2 conditions, at least `t` and at most `u`?** Build both suffix minimums and suffix maximums. Both conditions are monotone in `i`, so their "and" is monotone too, and 1 search still works.

**Revision card:** `sufmin[i] = min(rating[i..n])` built from the back; it never decreases; first `i` with `sufmin[i] >= t` by the closed template, `ans` starting at `-1`; O(n + q log n).

**When a condition must hold "from here on", turn it into a suffix minimum or maximum, and the bumpy data becomes a staircase that binary search can climb.**
