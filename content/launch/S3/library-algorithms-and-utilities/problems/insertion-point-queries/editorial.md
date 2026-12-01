## Problem

**Given `n` scores in sorted order, possibly with copies, answer `q` searches: for each `x`, print the 0-based index of the first score `≥ x` (or `n`), and whether `x` is in the list.**

```
Input:
8 6
35 40 40 40 52 61 61 90
40
41
35
10
61
95

Output:
1 YES
4 NO
0 YES
0 NO
5 YES
8 NO
```

The score 40 appears 3 times, at indexes 1, 2 and 3. The first of them is index 1, so the answer is `1 YES`. The score 41 is not in the list; it would go just before 52, which sits at index 4, so `4 NO`. 35 is the very first score, `0 YES`. 10 is below everything and would go in front, `0 NO`. 61 first appears at index 5. 95 is above everything, so it would go at the end, index 8, which is `n`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The list is already sorted.** Non-decreasing: each score is at least the one before it. We do not need to sort anything.
- **Copies are allowed.** The same score can appear many times in a row.
- **The index is the first score that is at least `x`.** If `x` is present, that is its first copy. If `x` is missing, it is the first score above `x`.
- **The index can be `n`.** When every score is below `x`, there is no score `≥ x`, and the answer is `n`: the place just after the last score.
- **Indexes count from 0.** The first score is index 0.
- **YES or NO is a 2nd, separate fact.** 2 different searches can share an index, like 10 and 35 above, and differ only in the word.

The shape of the solution, before we know it:

```
read the sorted scores -> for each x: find the first score >= x -> check if it equals x -> print index and YES/NO
```

> **Note:** "The index of the first score `≥ x`" is the same number as "how many scores are below `x`". All the scores before that index are below `x`, and none after it are. So this index is also a count, which is why it is called the insertion point: it is where `x` would go so that the list stays sorted, in front of all its copies.

### Questions about the input

- How many scores and searches? **Each up to 10^5.**
- How big is a score or an `x`? **From 0 to 10^9.** An `int` holds that. We only compare; nothing is added, so nothing overflows.
- Is the list really sorted? **Yes, the statement promises non-decreasing order.** That promise is what makes binary search legal.

### Questions about the output

- How many lines? **Exactly `q`**, each an index from 0 to `n`, a space, and `YES` or `NO`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** scores 35, 40, 40, 40, 52, 61, 61, 90 and searches 40, 41, 35, 10, 61, 95 → `1 YES`, `4 NO`, `0 YES`, `0 NO`, `5 YES`, `8 NO`.

**Why this example?** It has a score with 3 copies (40), a score with 2 copies (61), a missing score between 2 scores (41), a search for the very first score (35), a search below everything (10) and one above everything (95). A search that lands on the middle copy of 40 prints 3 instead of 1.

**Example 2:** scores 7, 7, 7, 7, 7 and searches 7, 8, 6 → `0 YES`, `5 NO`, `0 NO`.

**Why this example?** Every score is a copy of the same value. A binary search that stops at the first match it meets looks at the middle element first, index 2. The right answer is index 0. It also checks both ends: 8 goes after everything, 6 before everything.

**Example 3:** scores 0, 1000000000, 1000000000 and searches 1000000000, 0, 999999999 → `1 YES`, `0 YES`, `1 NO`.

**Why this example?** It uses the smallest and the largest values allowed. The search for 999999999 is missing and lands between the 2 extremes, at index 1.

What did we do by hand? We did not read the list from the left each time. For 41 we jumped into the middle, saw 40 at index 3, and knew 41 must go to the right of it. Then we saw 52 at index 4 and knew it goes at or before it. Each look cut the possible places in half. That is binary search.

Observations:

- The scores below `x` form a prefix of the list, and the scores `≥ x` form the rest. The answer is where the 2 parts meet.
- So the question "is `a[i] < x`?" is true for every `i` before the answer and false for every `i` from the answer on. A true-then-false pattern is exactly what binary search finds.
- Once we have the index `p`, 1 look decides the word: `x` is present if `p < n` and `a[p] == x`. If `x` were present but not at `p`, it would be at some index after `p`, and the first copy would come later than the first score `≥ x`, which is impossible.

### Brute force

Let's first write something we are sure is correct. Walk from the left until the first score that is at least `x`.

```
for each x:
    p = 0
    while p < n and a[p] < x: p += 1
    print p, YES if p < n and a[p] == x else NO
```

This is clearly correct, because it checks every score in order. But when `x` is above every score, the walk goes through all `n` scores. With 10^5 searches and 10^5 scores that is up to 10^10 steps. Our C++ version took about 4 seconds on such a test, against a limit of 1 second. We keep a Python brute only as a checker for small tests.

### Optimal

Now the plan with binary search. We keep a range `[lo, hi)` that surely contains the answer. At the start it is `[0, n)`, plus the possibility `n` itself, so we start with `lo = 0`, `hi = n`. We look at the middle. If `a[mid] < x`, the answer is to the right of `mid`. Otherwise `a[mid] ≥ x`, so `mid` could be the answer, and nothing to its right can be earlier.

```
lo = 0, hi = n
while lo < hi:
    mid = (lo + hi) / 2
    if a[mid] < x: lo = mid + 1
    else: hi = mid
p = lo
```

When the loop ends, `lo == hi`, and that is the first index with `a[p] ≥ x`, or `n`. Each round halves the range, so it takes about `log2(10^5) ≈ 17` rounds.

Let's run it on Example 2 with `x = 7`. `lo = 0`, `hi = 5`. `mid = 2`: `a[2] = 7` is not below 7, so `hi = 2`. `mid = 1`: not below 7, `hi = 1`. `mid = 0`: not below 7, `hi = 0`. Now `lo = hi = 0`, and `a[0] == 7`, so `0 YES`. Notice that the loop did not stop when it first saw a 7 at index 2. It kept going left, because a 7 at `mid` only tells us the answer is at `mid` or earlier.

**C++: `lower_bound`.** This exact loop is in the library. `lower_bound(a.begin(), a.end(), x)` returns an iterator to the first element `≥ x`, or `a.end()` if there is none. Subtract `a.begin()` to get the index. Then `x` is present when `it != a.end() && *it == x`. The order of the 2 checks matters: `*it` on `a.end()` reads past the array, so the `end()` test must come first. C++ also has `binary_search(first, last, x)`, but it returns only `true` or `false`, with no index, so it answers half of our question. We need `lower_bound`.

**Python: `bisect_left`.** `bisect_left(a, x)` is the same search and returns the index directly. `bisect_right(a, x)` would return the first index whose score is `> x`, which is after all copies of `x`. For the insertion point in front of the copies, `bisect_left` is the one.

**Java: `Arrays.binarySearch`, and how to read what it returns.** This is the heart of this problem. `Arrays.binarySearch(a, x)` on a sorted `int[]` returns:

- an index `r ≥ 0` where `a[r] == x`, if `x` is present;
- `-(ins) - 1`, a negative number, if `x` is missing, where `ins` is the insertion point: the index of the first element greater than `x`, or `a.length`.

Why the `- 1`? Without it, a missing `x` with insertion point 0 would return `-0 = 0`, which looks exactly like "found at index 0". With it, every miss is at most -1, so the sign alone tells found from missing. To get the insertion point back, solve `r = -(ins) - 1` for `ins`: `ins = -r - 1`.

So for a missing `x`, `-r - 1` is exactly our answer. For a present `x`, the temptation is to print `r`. Run it on Example 1 with `x = 40`. The array has 8 elements, so the search first looks at index `(0 + 7) / 2 = 3`. `a[3] = 40`, a match, and `binarySearch` returns 3 at once. The code prints `3 YES`. **But this gives the wrong answer!** The right answer is `1 YES`, the first copy. The Java documentation says plainly that when there are several equal elements, there is no guarantee which one is found. Index 3 is a perfectly valid "found" for `binarySearch`, but it is not the first copy.

> **Note:** `Arrays.binarySearch` and `Collections.binarySearch` answer "is `x` here, and if not, where would it go?". With copies, the "found" index can be any copy. Use the found index only when the values are distinct, or when any copy will do. For the first copy, you need a lower bound.

The 2nd trap is the decoding. Someone remembers "a miss is negative, flip the sign" and prints `-r`. For `x = 41` in Example 1, the insertion point is 4, so `binarySearch` returns `-4 - 1 = -5`, and `-r` is 5. The code prints `5 NO` instead of `4 NO`. Every missing search is off by exactly 1. On Example 1, the search for 10 even prints `1 NO`, as if 10 belonged after the 35.

> **Note:** Decode a miss as `ins = -r - 1`, never `-r`. A quick self-check: a search below every element must decode to 0, and a search above every element must decode to `a.length`.

A 3rd idea fixes the copies by walking left from the found index: `while (r > 0 && a[r - 1] == x) r--`. That gives the right answer, but each walk can be as long as the number of copies. If 1 score has 10^5 copies and every search asks for it, that is up to 10^10 steps again. The walk turns an O(log n) search back into a scan.

So the Java reference does what Java's library cannot: it writes the lower bound loop above on the `int[]`, 8 lines long, and checks `p < n && a[p] == x` for the word. That is not a step away from the library; it is the one search Java does not ship for arrays. Every other part, reading with `StreamTokenizer` and writing with `StringBuilder`, is the standard fast pattern.

**C and JavaScript.** C has `bsearch`, which returns a pointer to any matching element or `NULL`. It never gives an insertion point, so it is no help for missing `x`. JavaScript has no binary search at all. Both write the same loop. In C, the middle is computed as `lo + (hi - lo) / 2`; with `hi ≤ 10^5` the plain `(lo + hi) / 2` would also be safe, but the habit protects you when indexes are large.

> **Note:** In every version, `hi` starts at `n`, not `n - 1`. The answer can be `n` itself, the place after the last score. Starting with `hi = n - 1` makes "every score is below `x`" impossible to report.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the search find the **first** score `≥ x`, not any score equal to `x`?
- Does the range start as `[0, n)` with `hi = n`, so that `n` is a possible answer?
- Is "present" checked as `p < n` first and then `a[p] == x`?
- In Java, is `Arrays.binarySearch` not trusted for the first copy, and is any decoding `-r - 1`?
- Are indexes printed from 0?
- Is all output collected and printed once?

[[code-tabs]]

The C++ code reads the scores into a `vector<int>`, calls `lower_bound` once per search, turns the iterator into an index, and checks the element under it. The Java code reads with a `StreamTokenizer`, calls its own `lowerBound` on the `int[]`, and checks `a[p]` the same way. Both build the output in 1 buffer and print it once. The Python version keeps the lines in the list `out` and joins them at the end.

## Testing / Reflection

Let's run the code on sample 1 and watch where each search lands.

[[visual:lookup-dry-run]]

Search 1 for 40: the first score at least 40 is at index 1, and it is 40, so `1 YES`. Search 2 for 41: the first score at least 41 is 52, at index 4, and it is not 41, so `4 NO`. Search 3 for 35: index 0 holds 35, `0 YES`. Search 4 for 10: the first score at least 10 is 35 at index 0, so `0 NO`. Search 5 for 61: index 5 holds the first 61, `5 YES`. Search 6 for 95: no score is at least 95, so the index is 8, `n`, and the word is `NO`.

**Time complexity:** O(n + q log n). Reading the `n` scores costs O(n); no sort is needed. Each of the `q` searches does about 17 halving steps, O(log n), and 1 extra look for the word.

**Space complexity:** O(n) for the scores.

Interesting observations:

- **The insertion point is a count.** The first index with a score `≥ x` equals the number of scores below `x`.
- **Binary search for a boundary keeps going after a match.** A match at `mid` only says "the answer is here or to the left".
- **"Found" is not "first".** `Arrays.binarySearch`, `Collections.binarySearch` and C's `bsearch` may return any copy.
- **`-(ins) - 1` keeps the sign meaningful.** Decode it as `-r - 1`.

How we tested it:

- The brute force, which counts the scores below `x`, checked every small test.
- Tests with long runs of copies, where the middle element is a copy, catch printing `binarySearch`'s found index.
- Tests where every search is missing catch decoding a miss as `-r`.
- Tests where every score is equal and the search asks for it check the first copy at index 0.
- Searches below every score and above every score check the answers 0 and `n`.
- Tests with 10^5 scores and 10^5 searches above every score catch the walk from the left.

Common mistakes:

- Printing the index `Arrays.binarySearch` returns for a present `x` with copies.
- Decoding a miss as `-r` instead of `-r - 1`.
- Walking left from a found copy, which is slow when 1 score has many copies.
- Starting the search with `hi = n - 1`, so `n` can never be returned.
- Reading `*it` before checking `it != a.end()` in C++.

Related problems in this chapter: `sorted-count-lookup` (the same searches used to count copies of a value) and `range-count-sorted` (2 such searches per question to count a whole range).

Interview follow-ups:

- **What if each search also asks how many students scored exactly `x`?** That is `upper_bound(x) - lower_bound(x)`, or in 1 call `equal_range(x)`, whose 2 iterators are the 2 ends of the run of copies. In Python, `bisect_right(a, x) - bisect_left(a, x)`.
- **What if we want the index of the last copy of `x`?** That is `upper_bound(x) - 1`, valid only when `x` is present.
- **What if we want the score closest to `x`?** Look at index `p` and index `p - 1`, when they exist, and take the one with the smaller distance to `x`.
- **What if the list is sorted from high to low?** In C++ pass `greater<int>()` to `lower_bound`, so it searches with the same order the list uses. In Java, flip the comparison in the hand-written loop.

**Revision card:** for "the first element `≥ x` and whether `x` is present" on a sorted array with copies, use C++ `lower_bound` (check `it != end()` before `*it == x`) or Python `bisect_left`. In Java, `Arrays.binarySearch` returns any copy when `x` is found and `-(ins) - 1` when it is not: decode a miss as `-r - 1`, and write a lower bound loop for the first copy. Keep `hi = n` so that `n` is a possible answer.

**Search for the boundary, not for a match: the first score at least x is the insertion point, and 1 look at it tells you whether x is there.**
