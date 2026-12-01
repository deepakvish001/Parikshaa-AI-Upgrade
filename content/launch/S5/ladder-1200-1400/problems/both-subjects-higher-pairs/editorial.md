## Problem

**Each student has a maths mark and a science mark. Student `B` beats student `A` when `B` is strictly higher in both. Count the pairs `(A, B)` where `B` beats `A`. Write it as `higherPairs(marks)`.**

```text
Input       Output
4           5
10 10
20 20
20 20
30 30
```

Both `(20, 20)` students beat `(10, 10)`: 2 pairs. `(30, 30)` beats the other three: 3 pairs. The two `(20, 20)` students are equal, so neither beats the other. Total 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that matter are "does a tie in one subject count?" (no, both must be strictly higher) and "how big can the answer be?" (bigger than `int`).

Let's break the statement into its **key parts**:

- Each student is a **pair of marks** `(m, s)`.
- `B` beats `A` when `m[B] > m[A]` **and** `s[B] > s[A]`, both **strict**.
- We count **pairs** `(A, B)`; each pair is counted once, in the direction where `B` beats `A` (it cannot go both ways).
- `n` is up to **70000**.
- The answer can be about **`2.4 · 10^9`**: it needs 64 bits.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long higherPairs(vector<pair<int, int>> marks) {
    // returns the number of pairs (A, B) with B strictly higher than A in both subjects
}
```

We don't know the inside yet. But we know it returns a count over pairs, and that with 70000 students we cannot look at every pair.

### Questions about the input

- Is the list sorted in any way? **No.**
- Can two students have exactly the same marks? **Yes.** Then neither beats the other.
- Can two students have the same maths mark but different science marks? **Yes.** They still do not beat each other: maths is not strictly higher.
- How big are the marks? **1 to 99999.**

### Questions about the output

- Can the answer be 0? **Yes**, for example one student, or marks where every higher maths has a lower science.
- What is the biggest answer? When every student beats every student below them, the count is `n(n − 1) / 2`. For `n = 70000` that is `2449965000`, which passes `2147483647`. So the count must be `long long` / `long`.

### Questions about the pairs

- Is `(A, B)` the same pair as `(B, A)`? They are different orders, but at most one of them can count, because `B` cannot be higher than `A` and `A` higher than `B` at the same time.
- Does a student beat themselves? **No**: nothing is strictly higher than itself.
- Do we count pairs or students? **Pairs.** A student who beats 5 others adds 5.

### Questions about the method

- Is the relation "beats" a ranking, where we could just sort and count? **No.** Two students can be incomparable: `(70, 40)` and `(60, 80)` each win one subject. So it is not one order; it is two orders at once.
- Does sorting by one subject help? **Yes, a lot.** After sorting by maths, "higher in maths" becomes "later in the list", and only the science condition is left. That turns a 2D question into a 1D question about a list.

It helps to draw the students as points: maths on the horizontal axis, science on the vertical one. Then `B` beats `A` exactly when `B` lies strictly **up and to the right** of `A`. For the first sample:

```text
science
  90 |                 D(70,90)
  80 |           C(60,80)        F(80,80)
  70 |   E(40,70)
  60 |       A(50,60)
  40 |                 B(70,40)
     +----------------------------------- maths
        40   50   60   70   80
```

`D` is up-right of `A`, `C` and `E`. `F` is up-right of `A`, `B` and `E`, but not of `C` (same height) and not of `D` (lower). `C` is up-right of `A` and `E`. Nobody else is up-right of anybody. That is the 8 pairs, counted by eye. The algorithm does the same thing without looking at every pair: sorting by maths reads the picture from left to right, and merge sort counts, for every point, the earlier points that are strictly lower.

> **Note:** "Strictly higher in both" is easy to say and easy to get wrong in code, because there are **two** places where ties can sneak in: equal maths and equal science. A correct solution must handle both on purpose, and our tests contain both kinds of ties.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(50, 60), (60, 80), (70, 40)   ->   1
```

**Why this example?** It shows an incomparable pair: `(70, 40)` is higher in maths but lower in science than both others, so it beats nobody, and nobody beats it. Only `(60, 80)` beats `(50, 60)`.

```text
(70, 10), (70, 20), (70, 30), (70, 40)   ->   0
```

**Why this example?** Everyone has the same maths mark. If we sort by maths and then count "increasing science later in the list", these students must **not** be counted, even though their science marks increase.

```text
(1, 1), (2, 2), (3, 3), (4, 4), (5, 5)   ->   10
```

**Why this example?** A full chain: every pair counts, so the answer is `5 · 4 / 2 = 10`, the biggest possible for 5 students. Scale it to 70000 students and the answer passes the `int` limit.

We will use the first sample (six students) for the hand run: it has a tie in maths, a tie in science and incomparable pairs.

Some observations:

- Sort the students by maths. Then for a pair `A` before `B` in the list, "B has higher maths" is automatic **if** their maths marks differ.
- So the answer is the number of pairs `i < j` in the sorted list with `s[i] < s[j]`, **except** pairs with equal maths.
- To kill the equal-maths pairs, sort equal maths marks by science **descending**. Then inside a group of equal maths, science never increases from left to right, so no pair inside the group has `s[i] < s[j]`. The exceptions disappear by themselves.
- Counting pairs `i < j` with `s[i] < s[j]` is the mirror image of counting inversions (`s[i] > s[j]`), which merge sort does in `O(n log n)`.

### Which tool and why

"Count the pairs `i < j` with some order condition, `n` around `10^5`": from the clue map, that is **divide and conquer**, counting with merge sort. The only extra step is the first sort, which turns two conditions into one. This "sort by the first key, count on the second key" move is the standard way to count dominating pairs in 2D, and the tie rule (second key descending on equal first keys) is what makes it exact. The size clue agrees: 70000 students rule out `n²`, and "count pairs with an order condition" is the exact job merge sort counting was built for in this stage.

### Brute force

Check every ordered pair:

```python
total = 0
for i in range(n):
    for j in range(n):
        if m[i] < m[j] and s[i] < s[j]:
            total += 1
```

It is correct and simple, and it is our `brute.py`. With 70000 students it does `70000² ≈ 4.9 · 10^9` checks: minutes in Python, and several seconds even in C++. We need about `n log n`.

A second idea that looks tempting: marks are integers, so build a table `cnt[m][s]` of how many students have each pair of marks, take 2D prefix sums, and for each student read how many are strictly up-right. With marks up to 99999 the table would have about `10^10` cells: impossible in memory. That idea works only when marks are small (say out of 100), and this problem is built so that it does not.

### Optimal

1. Sort the students by maths ascending; for equal maths, by science **descending**.
2. Take the science marks in that order: an array `s`.
3. Count pairs `i < j` with `s[i] < s[j]` with merge sort.

The merge sort count works like this. `countPairs(s, lo, hi)` sorts `s[lo..hi)` ascending and returns the pairs inside it. It splits at `mid`, counts inside each half recursively (each half comes back sorted), and then counts the pairs with `i` in the left half and `j` in the right half during the merge:

- Walk two pointers, `i` in the left half and `j` in the right half.
- If `s[i] < s[j]` (strictly), place `s[i]` and move `i`.
- Otherwise, `s[j] ≤ s[i]`: place `s[j]`. Every left score placed **so far**, `s[lo..i−1]`, is strictly smaller than `s[j]` (we will prove it below). Add `i − lo`.
- When the left half runs out, every remaining right score is bigger than all left scores: add `mid − lo` for each.

```python
def count_pairs(s, tmp, lo, hi):
    if hi - lo <= 1:
        return 0
    mid = (lo + hi) // 2
    total = count_pairs(s, tmp, lo, mid) + count_pairs(s, tmp, mid, hi)
    i, j, k = lo, mid, lo
    while i < mid and j < hi:
        if s[i] < s[j]:
            tmp[k] = s[i]; i += 1
        else:
            total += i - lo
            tmp[k] = s[j]; j += 1
        k += 1
    copy the rest of the left half
    for each remaining right score: total += mid - lo, copy it
    s[lo:hi] = tmp[lo:hi]
    return total
```

Why is every placed left score strictly smaller than `s[j]` when we place `s[j]`? A left score `s[i']` was placed because at that moment `s[i'] < s[j']` for the right score `s[j']` then waiting. The right half is sorted and `j' ≤ j`, so `s[j'] ≤ s[j]`. Hence `s[i'] < s[j]`. And the left score still waiting, `s[i]`, is `≥ s[j]` (that is why we placed `s[j]`), and so is everything after it in the sorted left half. So the count `i − lo` is exactly the number of left scores strictly below `s[j]`.

Let's run it by hand on the first sample. The students sorted by maths, ties by science high first:

```text
maths:    40  50  60  70  70  80
science:  70  60  80  90  40  80      <- this is s
```

Notice `(70, 90)` comes before `(70, 40)`. Now count pairs `i < j` with `s[i] < s[j]` by merge sort (indexes from 0):

```text
count(0..6): split at 3
  count(0..3): split at 1
    count(0..1): one element, 0
    count(1..3): split at 2
      [60] and [80]: 60 < 80, place 60; left empty, place 80: +1        total 1
      sorted: 60 80
    merge [70] with [60 80]:
      70 vs 60: 60 <= 70, place 60, +0 (no left placed yet)
      70 vs 80: 70 < 80, place 70
      left empty, place 80: +1                                          total 1 + 1 = 2
      sorted: 60 70 80
  count(3..6): split at 4
    count(3..4): one element, 0
    count(4..6): [40] and [80]: place 40; left empty, place 80: +1       total 1
    merge [90] with [40 80]:
      90 vs 40: place 40, +0
      90 vs 80: place 80, +0
      left has 90, right empty: no more right scores                     total 1
      sorted: 40 80 90
  merge [60 70 80] with [40 80 90]:
    60 vs 40: place 40, +0
    60 vs 80: place 60
    70 vs 80: place 70
    80 vs 80: equal, so place the right 80, +2 (60 and 70 are below it)
    80 vs 90: place 80
    left empty, place 90: +3                                            cross 5
  total = 2 + 1 + 5 = 8
```

The answer is 8, the expected output. It came in three parts: 2 pairs inside the left half (students with maths 40, 50, 60), 1 pair inside the right half (maths 70, 70, 80), and 5 pairs that cross the split. The crossing pairs are the ones the merge counts at the top level; the inside pairs were counted by the recursive calls, in the same way, one level down. Look at the step `80 vs 80`: the right 80 (student `(80, 80)`) gets `+2`, for 60 and 70, but **not** for the left 80 (student `(60, 80)`), because equal science does not count. That is exactly the rule.

Now the second sample, `(10, 10), (20, 20), (20, 20), (30, 30)`. Sorted with ties descending (the two `(20, 20)` are equal anyway), `s = 10 20 20 30`. The pairs `i < j` with `s[i] < s[j]`: `10 < 20`, `10 < 20`, `10 < 30`, `20 < 30`, `20 < 30`: 5. The pair of the two 20s is **not** counted because `20 < 20` is false. Answer 5. Here is how the merge sees it at the top level, with left half `10 20` and right half `20 30` (each already sorted, each with 1 pair inside):

```text
10 vs 20: 10 < 20, place 10
20 vs 20: equal, place the right 20, +1 (only 10 is below it)
20 vs 30: place the left 20
left empty, place 30: +2 (10 and 20 are below it)
cross = 3; inside = 1 + 1; total = 5
```

The equal pair is decided in the second line: the right 20 is placed **before** the left 20, so it does not see that 20 as smaller.

> **Note:** The two tie rules live in two different places. Equal **maths** is handled by the first sort (science descending inside a maths group). Equal **science** is handled by the strict `<` in the merge. Change either one and some test breaks.

Here is the tie rule at work on a group, the edge test `(1, 3), (1, 2), (2, 2), (2, 3), (3, 1), (3, 4)`. Sorted by maths, science high first inside each maths group:

```text
maths:    1  1  2  2  3  3
science:  3  2  3  2  4  1
```

Pairs `i < j` with `s[i] < s[j]`: `(1,3)` → `(3,4)`; `(1,2)` → `(2,3)` and `(3,4)`; `(2,3)` → `(3,4)`; `(2,2)` → `(3,4)`. That is 5. Inside each maths group the science marks go down (3 then 2, 3 then 2, 4 then 1), so no pair inside a group is counted. If the groups were sorted science ascending instead (`2 3 | 2 3 | 1 4`), the pairs `2 → 3` inside the first two groups and `1 → 4` inside the last would sneak in: 3 extra, and the answer 8 would be wrong.

### Why the sort trick is exactly right

Take any two students `A` and `B` with `A` before `B` in our sorted order.

- If `m[A] < m[B]`: `B` beats `A` exactly when `s[A] < s[B]`, and that is what we count. Correct.
- If `m[A] = m[B]`: `B` does not beat `A`. In our order `s[A] ≥ s[B]` (science descending inside the group), so `s[A] < s[B]` is false and the pair is not counted. Correct.
- `m[A] > m[B]` cannot happen, because the list is sorted by maths.

And a pair where `A` beats `B` (the other direction) shows up as "B before A" in the list, so it is counted once, in that order. Every pair is looked at once, in the order of the list, and counted exactly when the later student beats the earlier one.

A wrong turn worth seeing: sort by `(maths, science)` both ascending, the "natural" sort. On `(70, 10), (70, 20), (70, 30), (70, 40)` the science list is `10 20 30 40`, and the merge counts 6 pairs, but the answer is 0: nobody is higher in maths. **Lesson: when you reduce two conditions to one by sorting, decide on purpose what the sort does with ties of the first key.**

A second wrong turn: in the merge, place the left score first when `s[i] <= s[j]`. That is the usual "stable" merge, and it is right for sorting, but it makes `i − lo` include left scores **equal** to `s[j]`. On the second sample it counts the two `(20, 20)` students as a pair and prints 6. **Lesson: the comparison in the merge decides which pairs are counted; for a strict condition it must be strict.**

A third wrong turn is the type: `int total`. Every test with fewer than about 65536 students in a chain fits, so small tests pass. The full chain of 70000 students has `2449965000` pairs, and an `int` wraps around to a negative number. **Lesson: estimate the largest answer before choosing the type; a count of pairs grows like `n²`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the sort by maths ascending, then science **descending**? Yes.
- Is the merge comparison **strict** (`s[i] < s[j]` places the left one)? Yes.
- Do we add `i − lo` (the left scores placed so far), not `i`? Yes; `i` starts at `lo`, not at 0.
- When the left half runs out, do we add `mid − lo` for every remaining right score? Yes.
- Is the total a **64-bit** integer? Yes.
- Is the recursion depth safe? Yes, about `log2(70000) ≈ 17`.
- Does the merge write into `tmp` and copy back, so the two halves are never overwritten while they are being read? Yes.

[[code-tabs]]

Language notes:

- **C++:** the custom comparator in `sort` returns `a.second > b.second` for equal maths. A comparator must be a strict weak order: never return `true` for equal elements, so use `>` and not `>=`.
- **Java:** `Arrays.sort` on `int[][]` with a lambda; `Integer.compare(b[1], a[1])` gives science descending. Avoid `b[1] − a[1]` as a comparator in general: it can overflow for big values (here marks are small, but the habit matters).
- **C:** `qsort` with a comparator built from `(x > y) − (x < y)` to avoid overflow.
- **JavaScript:** `marks.sort((a, b) => a[0] − b[0] || b[1] − a[1])`. The count stays below `2^53`, so a `Number` is exact.
- **Python:** `sorted(marks, key=lambda p: (p[0], −p[1]))`. Negating the science mark gives the descending order inside a maths group.

All five versions copy the merged range back from `tmp` into `s` at the end of each call. That copy is what makes the caller see a sorted half; forgetting it leaves the halves unsorted, the merge then counts the wrong pairs, and the bug only shows on inputs with more than a few students.

### Another way: a Fenwick tree

After the same sort, walk the list from left to right and keep a Fenwick tree (binary indexed tree) indexed by science mark. For each student, the number of earlier students with a strictly smaller science mark is the prefix sum up to `s − 1`; add it to the answer, then add 1 at position `s`.

```python
fen = [0] * (MAXS + 1)
total = 0
for m, s in order:                 # sorted by maths, science descending on ties
    total += prefix_sum(fen, s - 1)
    add(fen, s, 1)
```

It is also `O(n log n)`, it needs the same tie rule, and the strict "smaller" becomes the `s − 1` in the prefix sum. Both methods are worth knowing; the merge sort one needs no extra structure and is the tool this ladder practises.

Whichever method you pick, the structure of the solution is the same three steps: sort by the first key with the right tie rule, reduce each student to their second key, and count increasing pairs in `O(n log n)`. Only the last step changes between merge sort and a Fenwick tree, and the first two steps are where the bugs of this problem live.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is a moment in a merge where a right score is placed and the left scores below it are added to the count.

[[visual:both-subjects-dry-run]]

### What is the time complexity?

The first sort is `O(n log n)`. The merge sort has about `log2 n` levels, each doing `O(n)` work for the merges and the counts. So the time complexity is `O(n log n)`: about `70000 · 17 ≈ 1.2` million merge steps.

### What is the space complexity?

The science array and the scratch array `tmp`: `O(n)`. The recursion depth is `O(log n)`.

### Interesting observations

- Counting `s[i] < s[j]` pairs and counting inversions (`s[i] > s[j]`) are the same algorithm with the merge comparison turned around. The number of pairs `i < j` is always `n(n − 1) / 2 = (increasing pairs) + (inversions) + (equal pairs)`.
- The answer is the number of "dominating pairs" in 2D. It is 0 exactly when the students form an antichain: after sorting by maths, science never strictly goes up.
- A Fenwick tree (binary indexed tree) over science marks gives another `O(n log n)` solution: go through the sorted list and, for each student, count the earlier students with a smaller science mark. Marks up to 99999 fit in a tree of that size. It needs the same tie rule.
- The full chain is the maximum: every pair counts. Our boundary test is exactly that, with 70000 students and the answer `2449965000`.
- On random marks, a student beats about a quarter of the others: for a random point, the chance that another random point is up-right of it is about `1/4`. So a random test with 70000 students has an answer near `70000² / 4 ≈ 1.2 · 10^9`. Our first large random test prints `1226372734`, right on that estimate.
- Check the identity on the first sample: `s = 70 60 80 90 40 80` has 15 pairs `i < j`; 8 are increasing, 1 is equal (the two 80s), so 6 must be inversions. Counting them directly: `70 > 60`, `70 > 40`, `60 > 40`, `80 > 40`, `90 > 40`, `90 > 80`: six. The three numbers add up to 15.

### Common mistakes

- Sorting ties of maths by science ascending.
- `<=` in the merge.
- `int` for the count.
- Adding `i` instead of `i − lo`.
- Forgetting the "left half ran out" loop, which still has to add `mid − lo` for every remaining right score.
- Using the original order of the input instead of sorting by maths first.
- Sorting by science first and counting on maths, but keeping the maths tie rule: the roles of the two keys must swap together.

### A quick stress test

Generate random lists of 1 to 20 students with marks from a tiny range (1 to 5), so that ties in both subjects are everywhere, and compare with `brute.py`. Then add the shapes: everyone equal, one maths mark for everyone, one science mark for everyone, a full chain, and an antichain. The tiny range matters: with marks up to 99999, random students almost never tie, and the tie bugs would hide.

### How the tests catch each wrong solution

- **Ties ascending:** the first sample (two students with maths 70), the "same maths for all" edge test, the tie-heavy random tests and the "same maths" large tests.
- **`<=` in the merge:** the second sample, the "same science" and "everyone equal" edge tests, and the tie-heavy tests.
- **`int` count:** the 70000-student chain, whose answer is above `2^31`.
- **All pairs:** correct, but about `4.9 · 10^9` checks on every big test.

### Edge cases our tests check

One student; two students; everyone equal; equal maths for all; equal science for all; a full chain; an antichain; extreme marks 1 and 99999; mixed ties in both subjects; 70000 random students; 70000 students with only four distinct marks per subject; and 70000 students where almost everyone has the same maths mark.

### Interview follow-ups

- "Count pairs where `B` is at least as good in both and strictly better in one." Change the tie rules: equal maths groups sorted science ascending, and `<=` in the merge, then subtract the pairs that are equal in both.
- "Three subjects." Now it is a 3D dominance count: sort by the first subject, divide and conquer on the second, and a Fenwick tree on the third inside the merge step (the CDQ technique). `O(n log² n)`.
- "For every student, how many students beat them?" Same merge, but carry the original index with each score and add the counts to that student; or a Fenwick tree from the top.
- "Online: students arrive one by one, print the count so far." A 2D structure (a Fenwick tree of sorted lists, or offline CDQ if all arrivals are known).
- "Pairs where `B` is higher in maths by at least `k` and higher in science." Sort by maths and use two pointers to let a student "see" only those at least `k` below; the Fenwick version handles it by adding each student to the tree only when the maths gap allows.

**Reflection: a condition on two keys often becomes a condition on one key after sorting by the other. The price is the ties: decide what the sort does with equal first keys, and make the counting comparison as strict as the statement. Then merge sort counts the rest in `n log n`.**
