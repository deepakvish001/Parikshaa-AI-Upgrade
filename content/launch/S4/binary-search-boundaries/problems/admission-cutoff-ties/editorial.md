## Problem

**The merit list has `n` scores in non-increasing order, highest first, and scores may repeat. For each question `k`, print the cutoff `a[k]` (the score at rank `k`) and how many students have exactly that score.**

```
Input:
8 4
95 92 92 88 88 88 70 61
1 3 5 8

Output:
95 1
92 2
88 3
61 1
```

With 1 seat, the cutoff is 95 and nobody else has 95. With 3 seats, the cutoff is 92, and ranks 2 and 3 both have it. With 5 seats, the cutoff is 88, and ranks 4, 5 and 6 all have it: 1 of them is above rank 5, 1 is below it. With 8 seats, the cutoff is 61, held by the last student alone.

Why would an admission office care? Because a college cannot admit half of a tie. If the cutoff for 5 seats is 88 and 3 students have 88, the office must either take all 3 (and ask for 1 extra seat) or take none of them (and leave seats empty). The count of tied students is the number that decides it.

## Understand The Problem

Break the statement into parts:

- **The list goes down, not up.** `a[1] ≥ a[2] ≥ ... ≥ a[n]`. Most binary search code you have seen, and every library bound, assumes a list that goes up. Here it is the other way round, and that changes which comparisons we write.
- **The cutoff is just a lookup.** For `k` seats the cutoff is `a[k]`. No search is needed for that number.
- **Equal scores sit together.** Because the list is sorted, all students with the cutoff score form 1 **block** of neighbours: no other score can sit between 2 equal scores.
- **The count is the length of that block.** If the block runs from rank `L` to rank `R`, the answer is `R - L + 1`.
- **Rank `k` can be anywhere inside the block.** At its start, in its middle or at its end. The block can reach above rank `k` and below it.

Sample 1 as a table, with ranks and 0-based indexes:

| rank | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| score | 95 | 92 | 92 | 88 | 88 | 88 | 70 | 61 |

The question `k = 5` looks at rank 5, index 4, score 88. The block of 88 is indexes 3 to 5, ranks 4 to 6, so the count is `6 - 4 + 1 = 3`.

> **Note:** Fix early whether you think in ranks (1 to `n`) or in indexes (0 to `n - 1`). The statement speaks in ranks; the code below stores the list from index 0, so rank `k` is `a[k - 1]`. Every off-by-one in this problem comes from mixing the 2.

The shape of the solution:

```
read n, q and the scores -> for each k: cut = a[k - 1], find both ends of the block of cut -> print cut and the block length
```

### Questions about the input

- How many students? **From 1 to 2 · 10^5.**
- How many questions? **From 1 to 2 · 10^5.** So the work per question must be small: a full walk of the list for every question is up to `4 · 10^10` steps.
- How big is a score? **From 0 to 10^9.** That fits in a 32-bit `int`. We never add scores, so nothing overflows. Indexes are below `2 · 10^5`, so `mid = lo + (hi - lo) / 2` is safe, and we write it that way by habit.
- Is `k` always a valid rank? **Yes,** `1 ≤ k ≤ n`. So the student at rank `k` always exists.
- Can the same `k` come twice? **Yes.** Each copy gets its own line.

### Questions about the output

- How many lines? **1 per question, `q` lines,** each with 2 numbers.
- Can the count be 0? **No.** The student at rank `k` has the cutoff score, so the count is at least 1.
- How big can the count be? **Up to `n`,** when every student has the same score.

## Coming Up With The Solution

Let's answer some questions by hand first.

**Example 1:** Sample 1, the scores `95 92 92 88 88 88 70 61` and the question `k = 5` → `88 3`.

**Why this example?** Rank 5 sits in the middle of its block. The block reaches 1 rank above it (rank 4) and 1 rank below it (rank 6). A solution that only looks below rank `k`, or only above it, gets this wrong.

**Example 2:** Sample 2, `50 50 50 50 50` with `k = 1`, `k = 3`, `k = 5` → `50 5` each time.

**Why this example?** The whole list is 1 block. The block starts at the very first index and ends at the very last one, so both searches must reach the ends of the list. It is also the worst case for any solution that walks the block step by step.

**Example 3:** Sample 3, `100 0 0 0` with `k = 2` → `0 3`.

**Why this example?** The cutoff is 0, the smallest possible score. A cutoff of 0 is still a real score, and the 3 students who have it are tied. A solution that treats 0 as "no answer" prints the wrong thing.

**Example 4:** `9 9 9 1 1 1` with `k = 3` and `k = 4` → `9 3` and `1 3`.

**Why this example?** Ranks 3 and 4 are neighbours, but they sit in different blocks. Rank 3 is the last rank of the block of 9, and rank 4 is the first rank of the block of 1. The 2 searches must stop exactly at the border between blocks, not 1 step too far.

Let's work Example 1 by hand, starting from index 0. The cutoff is `a[4] = 88`. Now walk the list and mark each score:

- index 0, score 95: higher than 88.
- index 1, score 92: higher.
- index 2, score 92: higher.
- index 3, score 88: equal. **The block starts here.**
- index 4, score 88: equal.
- index 5, score 88: equal. **The block ends here.**
- index 6, score 70: lower.
- index 7, score 61: lower.

So the block is indexes 3 to 5, and the count is 3.

Observations:

- **The list splits into 3 zones:** higher than the cutoff, equal to it, lower than it. In that order, because the list goes down.
- **The start of the block is the first index whose score is not higher,** that is, the first index with `a[i] ≤ cut`.
- **The end of the block is the last index whose score is not lower,** that is, the last index with `a[i] ≥ cut`.
- **Both questions are about a predicate that flips only once.** "Is `a[i] ≤ cut`?" reads false, false, false, true, true, true, true, true on Example 1. "Is `a[i] ≥ cut`?" reads true, true, true, true, true, true, false, false. A predicate that flips once is exactly what binary search is for.

**A wrong turn first.** We know the library bounds from earlier chapters: `lower_bound` and `upper_bound` in C++, `bisect_left` and `bisect_right` in Python. The count of a value is `upper_bound - lower_bound`. So the hand writes `bisect_right(a, cut) - bisect_left(a, cut)`. On Example 1 with `cut = 88` that prints 8, not 3. **But this gives the wrong answer!** Those functions assume the list goes **up**. Inside, `bisect_left` asks "is `a[mid] < cut`? then go right". On our list a small score means we are already too far right, so the search runs the wrong way and lands anywhere. Nothing crashes; the numbers are just wrong. **Lesson: a library bound has a direction built in. On a list that goes down, either tell the library (C++ takes a comparator) or write the predicate yourself and check which way it flips.**

**A second wrong turn.** Someone finds the end of the block with a good binary search and then prints `last - (k - 1) + 1`, counting from rank `k` down to the end of the block. On Example 1 with `k = 5`, that is indexes 4 to 5, a count of 2. **But this gives the wrong answer!** Rank 4 also has 88, and it is above rank 5. Rank `k` is not the start of its block in general. **Lesson: the block has 2 ends, and rank `k` tells you neither of them. Find both.**

### Brute force

The plain way follows the definition: take the cutoff, then count the equal scores.

```
for each question k:
    cut = a[k - 1]
    count = 0
    for each score v in a:
        if v == cut: count += 1
    print cut, count
```

A slightly smarter version starts at rank `k` and walks up while the score is still `cut`, then walks down while it is still `cut`. That only visits the block, not the whole list.

Both are clearly correct. How slow are they? The first is `n` steps per question: with `n = q = 2 · 10^5` that is `4 · 10^10` steps. The second is "block length" steps per question, which sounds better, but the block can be the whole list. In our hardest tests 2 · 10^5 students share 1 score and 6.5 · 10^4 questions come in: that is about `1.3 · 10^10` steps, and the C++ version runs for many seconds against a 1 second limit.

Where is the waste? Every question walks the same block again, one student at a time, even though the list is sorted and could tell us where the block ends in a few looks.

### Optimal

Find each end of the block with 1 binary search. We use the closed template from the previous chapter, with an answer variable that we save whenever the predicate is true.

**The start of the block: first true of `a[i] ≤ cut`.** On a non-increasing list, if `a[mid] ≤ cut`, then every index to the right of `mid` also has a score `≤ cut`. So `mid` is a candidate, and the first true is at `mid` or to its left: save `mid` and go left. If `a[mid] > cut`, the first true is to the right.

```
lo = 0, hi = n - 1, first = k - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= cut: first = mid, hi = mid - 1
    else: lo = mid + 1
```

**The end of the block: last true of `a[i] ≥ cut`.** If `a[mid] ≥ cut`, then every index to the left of `mid` also has a score `≥ cut`. So save `mid` and go right. Otherwise go left.

```
lo = 0, hi = n - 1, last = k - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= cut: last = mid, lo = mid + 1
    else: hi = mid - 1
```

**The answer** is `last - first + 1`.

Why do we start `first` and `last` at `k - 1`? The default of an "ans" variable is what you print when the predicate is never true. Here the predicate is always true at index `k - 1` (the score there is exactly `cut`), so the searches always save something, and `k - 1` is a safe default that is never printed by accident. Starting at `-1` or `n` would also work; `k - 1` just says what we know.

Let's run the first search on Example 1, `cut = 88`, by hand:

- `lo = 0`, `hi = 7`, `mid = 3`. `a[3] = 88 ≤ 88`: true. Save `first = 3`, `hi = 2`.
- `lo = 0`, `hi = 2`, `mid = 1`. `a[1] = 92 ≤ 88`: false. `lo = 2`.
- `lo = 2`, `hi = 2`, `mid = 2`. `a[2] = 92 ≤ 88`: false. `lo = 3`.
- `lo = 3 > hi = 2`: stop. `first = 3`.

And the second search:

- `lo = 0`, `hi = 7`, `mid = 3`. `a[3] = 88 ≥ 88`: true. Save `last = 3`, `lo = 4`.
- `lo = 4`, `hi = 7`, `mid = 5`. `a[5] = 88 ≥ 88`: true. Save `last = 5`, `lo = 6`.
- `lo = 6`, `hi = 7`, `mid = 6`. `a[6] = 70 ≥ 88`: false. `hi = 5`.
- `lo = 6 > hi = 5`: stop. `last = 5`.

The count is `5 - 3 + 1 = 3`, and we looked at 7 scores in total instead of walking the list.

Now Example 4, `9 9 9 1 1 1` with `k = 4`, `cut = 1`. First true of `a[i] ≤ 1`: `mid = 2` gives 9, false, `lo = 3`; `mid = 4` gives 1, true, `first = 4`, `hi = 3`; `mid = 3` gives 1, true, `first = 3`, `hi = 2`; stop with `first = 3`. Last true of `a[i] ≥ 1`: `mid = 2` true, `lo = 3`; `mid = 4` true, `lo = 5`; `mid = 5` true, `last = 5`, `lo = 6`; stop. Count `5 - 3 + 1 = 3`. The first search stops exactly at the border between the 9s and the 1s, because the 9s are "higher than the cutoff" and fail `a[i] ≤ 1`.

**What a strict sign does.** Suppose the first search used `a[mid] < cut` instead of `a[mid] <= cut`. On Example 1 with `cut = 88`, the predicate "is `a[i] < 88`?" is true only from index 6 (score 70). So `first` becomes 6, while `last` is still 5, and the count is `5 - 6 + 1 = 0`. The search did its job perfectly; it just answered a different question, "where does the lower zone start?". That is why it pays to say the predicate in words before you write the sign: "the first score that is **not higher** than the cutoff" is `<=`, and "the first score that is **lower**" is `<`.

**C++.**

```cpp
int cut = a[k - 1];
int lo = 0, hi = n - 1, first = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= cut) {
        first = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
lo = 0;
hi = n - 1;
int last = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= cut) {
        last = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int tied = last - first + 1;
```

**Java.**

```java
int cut = a[k - 1];
int lo = 0, hi = n - 1, first = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= cut) {
        first = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
lo = 0;
hi = n - 1;
int last = k - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= cut) {
        last = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int tied = last - first + 1;
```

The 2 loops look alike, and that is the point: only the comparison and the direction you move after a "true" change. If you remember "first true: save and go left; last true: save and go right", the rest writes itself.

**Why is it correct?** Take the 3 zones again: higher, equal, lower. The predicate `a[i] ≤ cut` is false on the "higher" zone and true on the other 2, so its first true is the first index of the "equal" zone. The predicate `a[i] ≥ cut` is true on "higher" and "equal" and false on "lower", so its last true is the last index of the "equal" zone. The "equal" zone is never empty, because index `k - 1` is in it. So `first ≤ k - 1 ≤ last`, and `last - first + 1` is the length of the zone. Each search is correct by the invariant of the template: everything left of `lo` is known false (for first true) or known true (for last true), everything right of `hi` the opposite, and `first`/`last` always holds the best true seen so far.

> **Note:** C++ can do this with the library if you tell it the direction: `lower_bound(a.begin(), a.end(), cut, greater<int>())` and `upper_bound(a.begin(), a.end(), cut, greater<int>())` treat the list as sorted by `>`, and their difference is the count. Python's `bisect` takes a `key` but no reverse order, so there you would search on negated scores. Writing the 2 predicates yourself avoids both tricks, and it is what an interviewer wants to see.

**Complexity boxes.** The brute force is O(n) per question. Can we beat O(log n) per question? Not with only comparisons on a sorted list in general. But there is a different trick: the blocks do not change between questions, so we could precompute, for every index, where its block starts and ends, in 1 pass of O(n). Then every question is O(1). That is a fine answer too, and we discuss it at the end. The binary search version is the one this chapter trains, and it also works when the list is too big to preprocess or when the questions ask about scores that are not in the list.

## Writing The Solution

If the 3 zones are clear, the code is short. Sanity checks first:

- Is rank `k` read as index `k - 1`?
- Does the first search use `<=` and move left after a true (`hi = mid - 1`)?
- Does the second search use `>=` and move right after a true (`lo = mid + 1`)?
- Are `lo` and `hi` reset before the second search?
- Is the count `last - first + 1`, with the `+ 1`?
- Is the output collected in 1 string and printed once?

**About the input size.** The largest tests have 2 · 10^5 scores and up to 2 · 10^5 questions. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output before printing it. With up to 2 · 10^5 output lines, printing them one at a time wastes a lot of time for nothing.

**Test it against the brute force.** A stress test is the quickest way to trust a pair of boundary searches. Make random lists with `n` up to 10 and scores from 0 to 3 (so ties are everywhere), sort them in non-increasing order, pick random `k`, and compare your answer with the "count the equal scores" brute force. Small score ranges matter: with scores up to 10^9, random lists almost never have ties, and a wrong boundary would pass. This loop finds the "count only downwards" bug and a swapped `<=`/`<` within a few tries.

[[code-tabs]]

The C++ and Java code match line by line: read the list, and for each question take the cutoff, run the 2 searches, and append 1 line. The Python code is the same program; it is the one that writes the expected outputs, and it stays well under its time limit because each question costs only about 36 comparisons. The C version prints with `sprintf` into 1 big buffer, and the JavaScript version reads all numbers at once and joins the lines at the end.

## Testing / Reflection

Let's run the code on Sample 1. For each question we watch the cutoff, then the 2 ends of its block.

[[visual:cutoff-ties-dry-run]]

The cutoffs are 95, 92, 88 and 61. Their blocks are ranks 1 to 1, 2 to 3, 4 to 6 and 8 to 8, so the counts are 1, 2, 3 and 1.

**Time complexity:** O(n) to read the list, and 2 binary searches of O(log n) each per question, so O(n + q · log n) in all. For `n = q = 2 · 10^5`, `log n` is about 18, so about `7 · 10^6` comparisons, against up to `4 · 10^10` for the brute force.

**Space complexity:** O(n) for the list. Each question uses a few variables.

Interesting observations:

- **Equal values in a sorted list form 1 block, and a block is 2 boundaries.** Counting is "find both boundaries", never "walk the block".
- **The direction of the list decides the predicate.** On a list that goes up, the block of `x` starts at the first `a[i] ≥ x`. On a list that goes down, it starts at the first `a[i] ≤ x`. Writing the predicate in words first ("the first score that is not higher") gets the sign right.
- **First true and last true are twins.** Same loop, opposite direction after a true. Learn 1 and the other is a 1-line change.
- **A safe default comes from what you know.** Rank `k` itself is inside the block, so it is a correct starting value for both answers.
- **The library is not wrong, it is just pointed the other way.** `lower_bound` with `greater<int>()` works on a descending list. Without the comparator it gives silent garbage.

How we tested it:

- The brute force, counting the equal scores, checked every small test.
- Lists that are 1 big block (all students with the same score) check that the searches reach both ends of the list, and they make the "walk the block" solution far too slow.
- Lists with all scores different check that every count is 1.
- Questions whose rank is inside its block, never at its start, catch counting only downwards from rank `k`.
- Neighbouring blocks, like `9 9 9 1 1 1` with `k = 3` and `k = 4`, check that each search stops exactly at the border.
- Cutoffs of 0 and of 10^9 check the ends of the score range.
- Almost every test with ties catches the library bounds used without a comparator, since they assume a list that goes up.

Common mistakes:

- Calling `lower_bound`, `upper_bound` or `bisect` on the descending list as if it went up.
- Counting from rank `k` to the end of the block and missing the tied students above rank `k`.
- Using `<` instead of `<=` in the first search (or `>` instead of `>=` in the second), which lands 1 block away and can give 0 or a negative count.
- Forgetting to reset `lo` and `hi` before the second search.
- Using `a[k]` with a 0-based list, which reads the student at rank `k + 1` and runs off the end when `k = n`.

Related problems in this chapter: `first-and-last-roll-call` (the same 2 boundary searches on a list that goes up), `register-span-between-names` (the first position of 1 value and the last position of another) and `last-affordable-day` (a single last true on a sorted list).

Interview follow-ups:

- **What if the questions give a score `s` instead of a rank?** Then `s` may not be in the list. The same 2 searches still work: if `first > last`, nobody has `s` and the count is 0.
- **What if the office asks how many students get in when all tied students are admitted?** That is `last + 1`, the rank where the block ends. You already have it.
- **What if there are many more questions than students, say `q = 10^7`?** Precompute `start[i]` and `end[i]` for every index in 1 pass (a block starts where the score changes) and answer each question in O(1).
- **What if new students are added between questions?** A sorted list no longer works well. Use a balanced tree or a counting structure keyed by score, such as a `map<int, int>` of score to count, plus an order-statistics tree for "the score at rank `k`".
- **What if the list is sorted with ties broken by roll number, and the office wants the roll numbers of the tied students?** The block `[first, last]` is the same; print the roll numbers stored at those indexes.

**Revision card:** cutoff = `a[k - 1]`; on a non-increasing list, `first` = first true of `a[i] <= cut`, `last` = last true of `a[i] >= cut`; count = `last - first + 1`; O(log n) per question; never use the library bounds on a descending list without a comparator, and never count only below rank `k`.

**When equal values sit in a sorted list, a count is always 2 boundaries: write each as a predicate that flips once, in the direction the list really goes, and let binary search find the flip.**
