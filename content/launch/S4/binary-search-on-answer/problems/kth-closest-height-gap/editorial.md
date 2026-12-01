## Problem

**Given the heights `h[1..n]` of `n` poles, take the gap `|h[i] - h[j]|` of every pair `i < j`, sort all `n · (n - 1) / 2` gaps (equal gaps kept), and print the `k`-th one.**

```
Input:
5 4
31 12 25 40 18

Output:
9
```

Sorted, the heights are `12 18 25 31 40`. The 10 gaps, sorted, are `6, 6, 7, 9, 13, 13, 15, 19, 22, 28`, and the 4th is 9: the pair of poles 31 and 40.

## Understand The Problem

Let's not jump to code. This is a "k-th smallest" problem again, like the times-table chart, but the list is made of **pairs**, and pairs grow fast. So let's pin down what the list is and how big it gets.

- **Every pair counts once.** Pair `(i, j)` with `i < j` gives 1 gap. `(j, i)` is the same pair and is not counted again.
- **The gap ignores order.** `|31 - 40| = |40 - 31| = 9`. Only the 2 heights matter, not which pole comes first in the input.
- **Equal gaps are separate entries.** In Sample 1 the gap 6 appears twice (12 with 18, and 25 with 31), so it fills places 1 and 2.
- **Equal heights give gap 0.** 3 poles of height 7 make 3 pairs, each with gap 0.
- **The list is huge.** With `10^5` poles there are `10^5 · 99999 / 2 ≈ 5 · 10^9` pairs. Listing them needs 20 GB even with 4-byte numbers.

The shape of the solution, before we know it:

```
read n, k and the heights -> sort the heights -> find the k-th gap without listing pairs -> print it
```

> **Note:** In an interview, ask "are pairs ordered or unordered, and is a pole allowed to pair with itself?" The answer changes the size of the list by a factor of 2 or adds `n` zeros. Here pairs are unordered (`i < j`) and a pole never pairs with itself.

### Questions about the input

- How many poles? **From 2 to 10^5.** There is always at least 1 pair.
- Are the heights sorted? **No.** And sorting them is allowed: a gap depends only on the 2 heights, not on positions. (Compare the garland problem, where positions mattered and sorting was forbidden.)
- Can heights repeat? **Yes.** That is how gaps of 0 appear.
- How big is a height? **From 0 to 10^6.** So every gap is in `0..10^6`.
- How big is `k`? **From 1 to `n · (n - 1) / 2`,** up to about `5 · 10^9`. That is over `2^31 - 1`, so `k` is read as a `long long` / `long`.

### Questions about the output

- What is printed? **1 integer, a gap.**
- Can it be 0? **Yes,** when at least `k` pairs have equal heights. Sample 2 shows it.
- How big can it be? **Up to `10^6`**, the gap between the shortest and the tallest pole. That is the answer for `k = n · (n - 1) / 2`.
- Is there always an answer? **Yes,** because `k` is at most the number of pairs.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few examples by hand.

**Example 1:** Sample 1, heights `31 12 25 40 18`, `k = 4` → `9`.

**Why this example?** It is small enough to list all 10 gaps, it is unsorted, it has a repeated gap (6 twice), and the answer is in the middle of the list.

**Example 2:** Sample 2, heights `7 7 7 3`, `k = 3` → `0`.

**Why this example?** Repeated heights. The first 3 entries of the list are 0. Our search must allow the answer 0, so it must start at `lo = 0`, not 1.

**Example 3:** Sample 3, heights `0 1000000 500000`, `k = 3` → `1000000`.

**Why this example?** `k` is the last entry, so the answer is the largest gap, `max - min`. It checks the top end of the search range.

**Example 4:** heights `0 1 2 3 4`, `k = 7` → `2`.

**Why this example?** Evenly spaced poles give many equal gaps: four 1s, three 2s, two 3s and one 4. The list is `1, 1, 1, 1, 2, 2, 2, 3, 3, 4`, and the 7th entry is the last 2. Counting with `<` instead of `≤` breaks here.

Let's do Example 1 by hand, starting from index 0 of the sorted heights `12 18 25 31 40`.

- Pole 0 (12) with the others: `18 - 12 = 6`, `25 - 12 = 13`, `31 - 12 = 19`, `40 - 12 = 28`.
- Pole 1 (18): `25 - 18 = 7`, `31 - 18 = 13`, `40 - 18 = 22`.
- Pole 2 (25): `31 - 25 = 6`, `40 - 25 = 15`.
- Pole 3 (31): `40 - 31 = 9`.

10 gaps. Sorted: `6, 6, 7, 9, 13, 13, 15, 19, 22, 28`. The 4th is 9.

Now let's do the same thing in a way that scales. Instead of listing the gaps, **count** how many are at most some `x`. For `x = 9`: pairs with gap `≤ 9` are `(12, 18)`, `(18, 25)`, `(25, 31)` and `(31, 40)`: 4 pairs. For `x = 8`: only 3 (the gap 9 drops out). So "at least 4 gaps are `≤ 9`" is true and "at least 4 gaps are `≤ 8`" is false. That pins the 4th gap at exactly 9.

**How to count pairs with gap `≤ x` quickly?** Sort the heights. Fix the taller pole of a pair, say index `j`. Its partners are the poles `i < j` with `h[j] - h[i] ≤ x`, that is `h[i] ≥ h[j] - x`. Because the heights are sorted, those `i` form 1 block that ends at `j - 1`: from some first index `i` up to `j - 1`. That block has `j - i` poles. And as `j` moves right, `h[j]` grows, so `h[j] - x` grows, so the first index `i` of the block can only move right too. That is a **2-pointer** walk:

```
i = 0, total = 0
for j = 0 .. n - 1:
    while h[j] - h[i] > x: i = i + 1
    total = total + (j - i)
```

Each pointer moves at most `n` times, so 1 count is O(n).

Let's check it on Example 1 with `x = 9`, sorted `12 18 25 31 40`:

| j | h[j] | i after the while | h[i] | j - i | total |
|---|---|---|---|---|---|
| 0 | 12 | 0 | 12 | 0 | 0 |
| 1 | 18 | 0 | 12 | 1 | 1 |
| 2 | 25 | 1 | 18 | 1 | 2 |
| 3 | 31 | 2 | 25 | 1 | 3 |
| 4 | 40 | 3 | 31 | 1 | 4 |

At `j = 2`, `25 - 12 = 13 > 9`, so `i` moves to 1; `25 - 18 = 7 ≤ 9` stops it. The total is 4, matching the hand count.

**A picture of the 2 pointers.** Put the sorted heights on a number line and slide a window of width `x` along it, with its right end at `h[j]`. The poles inside the window, other than `j` itself, are exactly the partners of `j` with gap `≤ x`. When `j` moves 1 step right, the window's right end moves right, so its left end moves right too, and poles fall out of the window on the left; no pole ever comes back in. The pointer `i` is the first pole still inside the window. That is why `i` only moves forward, and why the whole walk is O(n) no matter how many pairs there are.

Observations:

- **Sorting is safe here.** A gap depends only on the 2 heights, so any order of the poles gives the same list of gaps.
- **Counting is easy, listing is not.** 1 count is O(n); the list has about `5 · 10^9` entries.
- **The count never falls as `x` grows.** A pair with gap `≤ x` also has gap `≤ x + 1`.
- **The `k`-th gap is the smallest `x` with `count(x) ≥ k`.** Same reasoning as the times table: if at least `k` gaps are `≤ x`, the `k`-th one is `≤ x`, and if fewer, it is bigger.

So again: **the question "what is the `k`-th gap?" becomes "do at least `k` pairs have gap `≤ x`?", and binary search finds the first `x` where the answer is yes.**

**A wrong turn first.** "The closest pairs are neighbours in sorted order, so take the `n - 1` neighbour gaps, sort them, and print the `k`-th." On Example 1 the neighbour gaps are `6, 7, 6, 9`, sorted `6, 6, 7, 9`, and the 4th is 9. Correct here! Now `k = 5`: the neighbour list has only 4 entries, and even for `k ≤ 4` it can be wrong. Take heights `0 1 2` and `k = 3`: the neighbour gaps are `1, 1`, but the full list is `1, 1, 2`. **But this gives the wrong answer!** The smallest gap is always a neighbour gap, but the 2nd, 3rd, ... smallest need not be: a gap that skips a pole (like `2 - 0`) can be smaller than a far-away neighbour gap. **Lesson: "the closest pair is adjacent after sorting" is true for k = 1 only. For the k-th you must count all pairs, which is what the 2 pointers do in O(n).**

**A second wrong turn.** Counting with a strict comparison: "pairs with gap less than `x`". On Example 4, `0 1 2 3 4` with `k = 7`, the first `x` with at least 7 pairs of gap `< x` is `x = 3` (gaps 1, 1, 1, 1, 2, 2, 2 are all `< 3`). It prints 3, but the answer is 2. **Lesson: "the `k`-th value is the first `x` with at least `k` values `≤ x`" needs `≤`. With `<` you find the value after it.**

### Brute force

The plainest correct method lists every pair:

```
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        record |h[i] - h[j]|
sort the records, print the k-th
```

Since every gap is in `0..10^6`, we can tally the gaps in an array of `10^6 + 1` counters instead of storing them, and then walk the tally until `k` gaps are passed. That saves memory but not time.

How slow is it? `5 · 10^9` pairs for `10^5` poles. Even at `10^9` simple steps per second that is 5 seconds, and the tally's random memory writes make it slower. Our C++ version runs well past 20 seconds on the large tests against a 1 second limit. It is a fine checker for small tests: our test checker lists and sorts the gaps for up to 60 poles.

Where is the waste? It produces every single gap, when the question only needs the position where the count of gaps reaches `k`. Counting gaps `≤ x` takes O(n) for any `x`, and the possible answers `0..10^6` are a sorted range we can binary search.

### Optimal

**Step 1: the decision question.** For a gap `x`:

```
enough(x) = "at least k pairs i < j have |h[i] - h[j]| <= x"   (count(x) >= k)
```

We want the **smallest** `x` with `enough(x)` true.

**Step 2: monotonicity, in plain words.** A pair whose gap is at most `x` also has a gap of at most `x + 1`. So `count(x + 1) ≥ count(x)`, and if `enough(x)` is true, so is `enough(x + 1)`. The answers over `x = 0, 1, 2, ...` are `false ... false true ... true`, and the answer is the **first true**.

**Step 3: the check.** Sort once. Then `count(x)` is the 2-pointer walk above. 2 details:

- The `while` loop never moves `i` past `j`, because `h[j] - h[j] = 0 ≤ x` for every `x ≥ 0`.
- Stop as soon as `total ≥ k`. That is the cap from the lesson: it saves time, and it keeps `total` near `k` instead of near `5 · 10^9`.

**Why 2 pointers and not a binary search per pole?** For each `j` we could also find the first `i` with `h[i] ≥ h[j] - x` by a binary search over `h[0..j]` (`lower_bound` in C++). That gives the same count in O(n log n) per check, about `20 · 10^5 · 17` steps over the whole search. It is correct and fast enough here, but the 2 pointers do it in O(n) per check with no extra idea: they use the fact that consecutive `j` have consecutive windows. When a count over sorted data asks "how many are within `x` of me?", look for a pointer that only moves forward before reaching for a second binary search.

**Step 4: lo and hi.**

- `lo = 0`. Gaps are never negative, and 0 is a real gap when 2 heights are equal (Sample 2). So the answer is at least 0, and `lo = 1` would be wrong for such inputs.
- `hi = h[n-1] - h[0]` after sorting, the largest gap. Every pair has a gap of at most this, so `count(hi) = n · (n - 1) / 2 ≥ k`: `enough(hi)` is true. The answer is at most `hi`.

The range has at most `10^6 + 1` values, so the search needs about `log2(10^6) ≈ 20` checks.

**Step 5: the template.** "First true" form:

```
lo = 0, hi = h[n-1] - h[0], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid; hi = mid - 1
    else:               lo = mid + 1
print ans
```

Let's walk Example 1: sorted `12 18 25 31 40`, `k = 4`, `lo = 0`, `hi = 28`.

| lo | hi | mid | pairs with gap ≤ mid | ≥ 4? | then |
|---|---|---|---|---|---|
| 0 | 28 | 14 | 6, 7, 6, 9, 13, 13: 6 (stops at 5) | yes | ans = 14, hi = 13 |
| 0 | 13 | 6 | 6, 6: 2 | no | lo = 7 |
| 7 | 13 | 10 | 6, 7, 6, 9: 4 | yes | ans = 10, hi = 9 |
| 7 | 9 | 8 | 6, 7, 6: 3 | no | lo = 9 |
| 9 | 9 | 9 | 6, 7, 6, 9: 4 | yes | ans = 9, hi = 8 |

Now `lo = 9 > hi = 8`, and `ans = 9`. 5 counts of 5 steps each. For `mid = 14` the count stops at `j = 3` with total 5, already at least 4; the last pole is never looked at.

**Why the answer is a real gap.** The first true `x` has `count(x) ≥ k` and `count(x - 1) < k`. The counts differ, so some pair has gap exactly `x`. The search never prints 10 or 14 for Example 1, even though it tries them, because they are not the **first** true.

And Example 2, sorted `3 7 7 7`, `k = 3`: `lo = 0`, `hi = 4`. `mid = 2`: the 3 pairs of 7s have gap 0, total 3 ≥ 3, `ans = 2`, `hi = 1`. `mid = 0`: still 3 pairs, `ans = 0`, `hi = -1`. The loop stops, answer 0. With `lo = 1` the search would never try 0 and would print 1.

> **Note:** The chapter keeps 1 template: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, `ans` set in the true branch. Here `hi` can reach `-1` when the answer is 0, which is fine: the loop condition `lo <= hi` is then false. Use a signed type for `hi`; an unsigned `hi` would wrap around to a huge number.

**C++.**

```cpp
long long pairs_within(const vector<long long>& h, long long x, long long k) {
    long long total = 0;
    size_t i = 0;
    for (size_t j = 0; j < h.size(); j++) {
        while (h[j] - h[i] > x) i++;
        total += (long long)(j - i);
        if (total >= k) break;
    }
    return total;
}
// in main, after sort(h.begin(), h.end()):
long long lo = 0, hi = h[n - 1] - h[0], ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (pairs_within(h, mid, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`k` and `total` are `long long`: `k` alone can be about `5 · 10^9`. The cast `(long long)(j - i)` keeps the sum in signed 64 bits.

**Java.**

```java
static long pairsWithin(long[] h, long x, long k) {
    long total = 0;
    int i = 0;
    for (int j = 0; j < h.length; j++) {
        while (h[j] - h[i] > x) i++;
        total += j - i;
        if (total >= k) break;
    }
    return total;
}
// in main, after Arrays.sort(h):
long lo = 0, hi = h[n - 1] - h[0], ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (pairsWithin(h, mid, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Read `k` with `nextLong()`. `total += j - i` adds an `int` to a `long`, which is safe; `int total` would not be.

**Why is it correct?** After sorting, the 2-pointer count is exactly the number of pairs with gap `≤ x` (each pair is counted once, at its taller pole `j`). The count is monotone in `x`. The answer lies in `[0, max - min]`. The first `x` with `count(x) ≥ k` is the `k`-th gap.

**Complexity boxes.** The brute force is O(n²), about `5 · 10^9`. What could be better? Sorting costs O(n log n), and we need it once. Each check is O(n) by 2 pointers (a binary search per pole would make it O(n log n), also fine but slower). The search over `0..10^6` takes about 20 checks. In all: O(n log n + n · log(10^6)), roughly `1.7 · 10^6 + 2 · 10^6` steps.

## Writing The Solution

If the 2-pointer table and the search table are clear, the code is short. Sanity checks first:

- Are the heights sorted before any count?
- Is the `while` condition `h[j] - h[i] > x`, so that pairs with gap exactly `x` are kept?
- Is `j - i` added after the `while`, not before?
- Are `k` and the count 64-bit, and does the count stop at `k`?
- Is `lo = 0` and `hi = max - min`?
- Does the true branch set `ans = mid` and then `hi = mid - 1`?
- Is `hi` a signed type, so `hi = -1` ends the loop?

**A quick sanity check by counting.** For Example 1, `n = 5` gives `5 · 4 / 2 = 10` pairs, and `count(hi) = count(28)` must be exactly 10. For Sample 2, `n = 4` gives 6 pairs, and `count(0)` must be 3 (the 3 pairs of 7s). Printing `count(lo)` and `count(hi)` once while debugging catches a wrong `while` condition or a missing sort in seconds.

**About the input.** `10^5` heights of up to 7 digits is about 800 KB. C++ uses fast `cin`; Java uses the `In` class.

**Test it against the brute force.** A stress loop with `n` up to 8 and heights in `0..10` compares the search with "list all gaps and sort". It catches `<` instead of `≤` almost at once (most small inputs have repeated gaps), `lo = 1` on any input with 2 equal heights and small `k`, and a missing sort on most unsorted inputs. The `int` count needs big inputs: with `10^5` poles the count for a large `x` is about `5 · 10^9`, and only a test of that size shows it.

**What the overflow looks like.** Without the stop at `k`, the count for `x = hi` is `n · (n - 1) / 2 = 4999950000` for `10^5` poles. In a 32-bit `int` that wraps to `704982704`. If `k` is above that, the search believes "too few pairs" at the very top of the range, moves `lo` past `hi`, and prints `hi` instead of the right gap, or it goes wrong earlier at any `mid` whose count passes `2^31 - 1`. The stop at `k` hides part of the bug for small `k`, but not for `k` above `2^31`, so the hidden tests include such `k`.

[[code-tabs]]

All 5 versions match: sort, the 2-pointer count with an early stop, and the "first true" loop. JavaScript sorts a `Float64Array`, which compares numbers, not strings. Its numbers are exact up to about `9 · 10^15`, and `k ≤ 5 · 10^9`, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1 and watch each count of the binary search.

[[visual:pole-gap-dry-run]]

The search tries `x = 14` (enough), 6 (too few), 10 (enough), 8 (too few) and 9 (enough). The smallest `x` with at least 4 pairs is 9.

**Time complexity:** O(n log n) to sort, plus `log(range)` checks, where the range is `0..max - min` with at most `10^6 + 1` values, so about 20 checks of O(n) each: O(n log n + n · log(10^6)).

**Space complexity:** O(n) for the sorted heights. The count needs 2 pointers and a total.

Interesting observations:

- **Counting pairs is a 2-pointer job once the values are sorted.** The partners of `j` with gap `≤ x` form 1 block ending at `j - 1`, and the block's start only moves right.
- **The same template answers 3 different "k-th" problems** in this chapter: a times table, pair gaps and pair sums. Only the count changes.
- **The smallest gap is a neighbour gap, the `k`-th is not.** It is a classic trap for `k > 1`.
- **`lo` must include 0.** Equal heights are allowed, so 0 is a real answer.
- **Sorting is allowed because gaps ignore positions.** Always ask whether the answer depends on the order of the input before you sort.

How we tested it:

- The list-and-sort brute checks every small test.
- Repeated heights with `k` among the zero gaps catch `lo = 1`.
- Evenly spaced poles and other inputs with repeated gaps catch `<` instead of `≤`.
- `10^5` poles with `k` above `2^31` catch a 32-bit `k` or count.
- `k = 1` gives the smallest neighbour gap; `k = n · (n - 1) / 2` gives `max - min`.
- `10^5` poles make the O(n²) tally run far over the time limit.

Common mistakes:

- Forgetting to sort before the 2 pointers.
- `>=` instead of `>` in the `while`, which drops pairs with gap exactly `x`.
- An `int` count or an `int k`.
- `lo = 1` instead of 0.
- Taking only the `n - 1` neighbour gaps.
- "Last true" moves, which would print `max - min` for every `k`.

Related problems in this chapter: `kth-in-times-table` (the same "count `≤ x`" search over a chart), `kth-cheapest-combo-meal` (the k-th smallest sum of 2 lists, counted with 2 pointers moving in opposite directions) and `p-pairs-closest-heights` (pairs of close heights again, but now we choose disjoint pairs and minimise the largest gap).

Interview follow-ups:

- **What if `k` is small, like 10?** A heap of neighbour pairs works: start with all `(i, i + 1)` pairs and, each time you pop `(i, j)`, push `(i, j + 1)`. That is O((n + k) log n), better when `k` is tiny.
- **What if the question is the `k`-th largest gap?** It is the `(n · (n - 1) / 2 - k + 1)`-th smallest.
- **What if heights can be up to `10^18`?** The same code works with 64-bit heights; the search takes about 60 checks instead of 20.
- **What if pairs must be at least `d` poles apart in the input order?** Then sorting destroys the order, and the count needs a different structure, such as a Fenwick tree over heights while walking the input.
- **What if there are `q` questions with different `k` on the same poles?** Sort once, then run 1 binary search per question: `q · 20` counts of O(n). If the questions are sorted by `k`, the answers grow with `k`, so each search can start with `lo` at the previous answer.
- **Can you count the pairs for all `x` at once?** With a frequency array over gaps, only in O(n²). The binary search avoids exactly that.

**Revision card:** sort; `count(x)` = 2 pointers, `while h[j] - h[i] > x: i++`, add `j - i`, stop at `k`; the answer is the first `x` with `count(x) ≥ k`; monotone because a pair within `x` is within `x + 1`; `lo = 0`, `hi = max - min`; first true; O(n log n + n · log(range)).

**When the k-th item hides among billions of pairs, never build the pairs: sort, count the pairs within `x` with 2 pointers, and let binary search find the first `x` where the count reaches `k`.**
