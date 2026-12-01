## Problem

**There are `t` classes. Each has `n` scores `a_i` and a target `k`. Count the pairs of 2 different students, `i < j`, whose scores add up to at least `k`. The count can be far larger than `n`.**

```
Input:
3
5 10
3 8 5 2 7
4 100
1 2 3 4
3 6
3 3 3

Output:
6
0
3
```

In the first class the pairs `2+8`, `3+7`, `3+8`, `5+7`, `5+8` and `7+8` reach 10: 6 pairs. The student with 5 cannot pair with himself. In the second class no 2 scores reach 100. In the third class every 2 of the 3 students reach 6, and there are 3 ways to choose 2 of them.

## Understand The Problem

**Reading the statement.** This is A4. Plan about 20 minutes. The idea is short, but there are 3 places to lose points: the speed, the size of the answer, and what exactly a "pair" is. 4 phrases decide it: **2 different students**, **`i < j`**, **at least `k`**, and **the count can be much larger than `n`**.

The story: a school in Nagpur sends pairs of students to an inter-school quiz. A pair qualifies if the 2 practice scores add up to at least `k`. The teacher wants the number of possible pairs in each class. Without the story: count unordered pairs of distinct positions whose values sum to at least `k`.

The phrases, 1 by 1:

- **"2 different students".** A student is never paired with himself, even if `2 · a_i ≥ k`. In `3 8 5 2 7` with `k = 10`, the 5 does not count as `5+5`.
- **"`i < j`".** The pair (`i`, `j`) and the pair (`j`, `i`) are the same pair and count once.
- **"2 students with equal scores are still different students".** In `3 3 3` with `k = 6` there are 3 pairs, not 1.
- **"At least `k`".** The sum may equal `k`. `2+8 = 10` counts when `k = 10`.
- **"The count can be much larger than `n`".** With `n` = 2·10^5 students there are `n(n − 1) / 2` = 19999900000 pairs. That is about 2·10^10, far above 2147483647, the largest 32-bit `int`.

The misreadings behind the wrong solutions:

- Checking every pair, because "count the pairs" sounds like "go through the pairs".
- Keeping the count in an `int`, because each score fits in an `int`.
- Counting a student as his own partner, or counting each pair twice and then fixing it wrongly.

> **Note:** When a problem counts pairs, compute the largest possible answer before you pick a type: `n(n − 1) / 2` for `n` = 2·10^5 is about 2·10^10. That single line decides `long long` in C++ and `long` in Java.

The shape of the solution:

```
read t -> for each class: read n, k, a -> sort -> 2 pointers from both ends -> print a 64-bit count
```

## Coming Up With The Solution

> **Note:** Set A, problem A4. Suggested time: 20 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve. If you get here with an hour left, you are on a good pace; spend 2 of these minutes on the answer's type before you submit.

First, a free move: the answer does not depend on the order of the students. Whether a pair qualifies depends only on its 2 scores, and the number of pairs does not change if we list the students in another order. So we may **sort** the scores. Let `a` be sorted from small to large.

Now the key fact about a sorted array. Take the smallest score `a[l]` and the largest `a[r]` of some range. If `a[l] + a[r] ≥ k`, then for every `m` between `l` and `r − 1`, `a[m] ≥ a[l]`, so `a[m] + a[r] ≥ k` too. That is `r − l` pairs with `a[r]` as the larger partner, found in 1 step.

If instead `a[l] + a[r] < k`, then `a[l]` is too small even for the largest score in the range. So `a[l]` pairs with nobody in the range, and we can drop it.

**Example 1:** `3 8 5 2 7`, `k = 10` → 6.

**Why this example?** It has scores with `2 · a_i ≥ k`: 5, 7 and 8. A program that lets a student pair with himself counts 3 extra "pairs". Sorted it is `2 3 5 7 8`. The 6 real pairs are `2+8`, `3+7`, `3+8`, `5+7`, `5+8`, `7+8`.

**Example 2:** `3 3 3`, `k = 6` → 3.

**Why this example?** Equal scores are different students. Every 2 of the 3 students reach exactly 6, so all 3 pairs count. A program that counts different *values* instead of positions prints 0 or 1.

**Example 3:** `4 5 4 5 1 9`, `k = 9` → 10.

**Why this example?** Duplicates sit on both sides of `k / 2`. Each of the 2 students with 4 pairs with each of the 2 students with 5: 4 pairs. The 2 students with 5 pair with each other: 1. The student with 9 pairs with all 5 others: 5. Total 10. `4+4 = 8` and `1+5 = 6` miss.

**Example 4:** 1 student, any `k` → 0.

**Why this example?** There is no pair at all. A loop with `l = 0` and `r = n − 1 = 0` must not run even once.

Edge cases, before any code:

- `n = 1`: 0.
- `k` larger than the 2 largest scores together: 0.
- `k` at most the 2 smallest scores together: every pair, `n(n − 1) / 2`.
- Many equal scores with `2 · a = k`: `c(c − 1) / 2` pairs among `c` equal students, no self pairs.

### Brute force

Check every pair:

```
count = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if a[i] + a[j] >= k: count = count + 1
```

It is correct: `j` starts at `i + 1`, so there are no self pairs and no pair is seen twice. But it makes `n(n − 1) / 2` checks, about 2·10^10 for `n` = 2·10^5. We measured a C++ version: more than 8 seconds for 1 such class.

### Optimal

**A better way first: binary search.** After sorting, for each `i` we want the number of `j > i` with `a[j] ≥ k − a[i]`. In a sorted array those `j` form a suffix. Find the first such `j` **in the range `i + 1 .. n − 1`** with a lower-bound search, and add `n − j`. That is O(`n log n`), fast enough. The words "in the range `i + 1 .. n − 1`" are important: searching the whole array would also find `i` itself and the positions before `i`.

**The 2-pointer way.** It uses the key fact directly and needs no search:

```
sort a
count = 0, l = 0, r = n - 1
while l < r:
    if a[l] + a[r] >= k:
        count = count + (r - l)      // a[l..r-1] all pair with a[r]
        r = r - 1
    else:
        l = l + 1                    // a[l] pairs with nobody left
print count
```

Why is every pair counted exactly once? Each pair (`m`, `r`) with `m < r` is counted at the moment `r` is the right pointer and the test succeeds: then all `m` from `l` to `r − 1` are added, and `r` is retired, so the same `r` is never used again. A dropped `l` is dropped only when it fails even with the largest score left, so it has no partner among the scores still in play; and the scores already retired on the right were counted with it when they were retired, if they qualified. Since `l < r` always holds inside the loop, a student is never paired with himself.

Let's run it on Example 3, sorted `1 4 4 5 5 9`, `k = 9`. `l = 0`, `r = 5`: 1 + 9 = 10 ≥ 9, add 5 − 0 = 5, `r = 4`. 1 + 5 = 6 < 9: `l = 1`. 4 + 5 = 9 ≥ 9: add 4 − 1 = 3, total 8, `r = 3`. 4 + 5 = 9: add 3 − 1 = 2, total 10, `r = 2`. 4 + 4 = 8 < 9: `l = 2`, which meets `r`. Answer 10.

Each step moves `l` right or `r` left, so the loop runs at most `n − 1` times. Sorting costs O(`n log n`); the scan is O(`n`).

**Wrong turn 1: check every pair.** It is the brute force above, submitted as is. It passes both samples and every small test, and then 1 class of 2·10^5 students makes about 2·10^10 checks. In a contest this is a TLE that costs a penalty and 5 minutes of rewriting.

**Wrong turn 2: an `int` count.** The 2-pointer code is right, but `count` is declared as `int`, because every score fits in an `int`. **But this gives the wrong answer!** When almost every pair qualifies, the true count is about 2·10^10. An `int` holds at most 2147483647, so the count wraps around and the program prints a number that may even be negative. The samples have counts of 10 or less, so they pass. Our hidden tests have a class of 2·10^5 students where every pair qualifies: 19999900000 pairs.

**Wrong turn 3: search everywhere, then halve.** A tempting shortcut: for each student, count the partners in the **whole** sorted list with a score of at least `k − a_i`, add everything up, and divide by 2 because each pair was seen twice. The halving is right for pairs of 2 different students, but the whole list also contains the student himself. Whenever `2 · a_i ≥ k`, he is counted as his own partner, once, and halving does not remove that. On Example 1 the sum is 2 · 6 + 3 = 15, and 15 / 2 = 7 instead of 6. Search only to the right of `i`, or use 2 pointers.

**Which 1 to write in a contest?** Both the binary search and the 2 pointers pass easily. The binary search is often quicker to get right, because each student is handled on its own and the only care is the start of the range, `i + 1`. The 2 pointers are shorter and linear after the sort, but the reason for adding `r − l` must be clear in your head, or you will add `r − l + 1` and count a self pair. Write the 1 whose proof you can say in 1 sentence.

**How to check it in 2 minutes before you submit.** Run 3 tiny inputs whose answers you know by heart: `5 5 5 5` with `k = 10` (6, catches self pairs), `1` student (0, checks the empty loop), and 6 students of score 1 with `k = 2` (15, every pair). Then change the type of `count` to 64 bits if it is not already.

> **Note:** "Pairs `i < j`" has 2 traps that look alike: counting (`i`, `i`) and counting both (`i`, `j`) and (`j`, `i`). Make the loop structure exclude both, as `j > i` or `l < r` do, instead of correcting a total afterwards.

**C++.** Declare `long long count`. The expression `r - l` is an `int`, and `count += r - l` converts it to `long long`, which is fine. Scores and `k` fit in `int`, and `a[l] + a[r]` is at most 2·10^9, which still fits; our reference uses `long long` everywhere anyway. For the binary-search way, `lower_bound(a.begin() + i + 1, a.end(), k - a[i])` searches only to the right of `i`.

**Java.** Declare `long count`. Be careful with `Arrays.binarySearch`: with duplicates it returns **some** matching index, not the first 1, and for a missing value it returns a negative code. For counting you need the first index with a value of at least `x`, so write a small lower-bound loop yourself. Read the input with a byte buffer; `Scanner` is too slow for 2·10^5 numbers.

**Python.** Integers never overflow, so wrong turn 2 cannot happen. `bisect_left(a, k - a[i], i + 1)` searches only to the right of `i`. The 2-pointer loop is fast enough for 2·10^5 numbers.

**JavaScript.** Numbers are exact up to 2^53, and 2·10^10 is far below that, so a plain number is fine for the count.

## Writing The Solution

Before typing, check:

- Is the array sorted?
- Is the loop `while l < r`, so no student pairs with himself?
- Is `count` 64-bit (`long long`, `long`)?
- Is `count` reset for every class?

[[code-tabs]]

All 5 versions sort the scores and walk 2 pointers towards each other. When the smallest and the largest score left reach `k`, all the scores between them pair with the largest, so `r − l` is added and the largest is retired. Otherwise the smallest is retired. The count is 64-bit in C, C++ and Java; Python and JavaScript need nothing special here.

## Testing / Reflection

Let's watch the Python version on sample 2: `4 5 4 5 1 9` with `k = 9`, then a class of 1 student.

[[visual:pairs-dry-run]]

In class 1 the first step adds 5 pairs at once: everyone pairs with 9. Then 1 is retired, because even 1 + 5 is too small. The 2 students with 5 are retired 1 by 1, adding 3 and then 2. Finally 4 + 4 = 8 fails, `l` meets `r`, and the count is 10. In class 2 the loop never runs: 0.

The edge cases by hand:

- `5 5 5 5` with `k = 10`: every step succeeds, adding 3, 2, 1: 6 pairs, which is 4 · 3 / 2.
- `5 5 5 5` with `k = 11`: every step fails, 0.
- `1 1 1 1 1` with `k = 1`: 4 + 3 + 2 + 1 = 10, every pair.
- `1 2 3` with `k = 7`: 1 + 3 fails, 2 + 3 fails, 0.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use scores from 1 to 20 and `k` from 1 to 40, so equal scores and sums of exactly `k` are common. Our solution agreed on all 300. The "search everywhere, then halve" version differed on most of them. The `int` and the all-pairs versions agreed on all 300, because small tests have small counts and run fast; only the large tests catch them.

> **Note:** Small random tests check the logic; they can never show an overflow or a TLE. For every problem, also run 1 test at the very top of the limits, here 2·10^5 students where every pair qualifies, and look at both the answer and the time.

**Time complexity:** O(`n log n`) per class for the sort, plus O(`n`) for the 2 pointers; O(sum of `n` · log) in total.

**Space complexity:** O(`n`) for the scores.

Interesting observations:

- **Sorting is allowed whenever the answer ignores order.** Pairs, sets and counts usually do.
- **1 comparison can settle many pairs.** If the smallest score works with `a[r]`, every larger 1 does too: that turns O(`n^2`) into O(`n`).
- **Count with the structure, not with corrections.** `l < r` or `j > i` exclude self pairs and double counts by construction.

How we tested it:

- The brute force checks every pair on tiny classes.
- Equal scores with `2 · a = k` catch self pairs.
- A class of 2·10^5 small scores with `k = 2` makes 19999900000 pairs: it catches the `int` count and the O(`n^2`) loop.
- Classes with scores up to 10^9 and `k` up to 2·10^9 check the sums at the top of the range.
- Up to thousands of short classes check the reset of `count`.

Common mistakes:

- Checking every pair.
- An `int` count.
- Counting a student with himself.
- Searching the whole array and halving.
- `Arrays.binarySearch` with duplicates in Java.

In a live contest, the mistake most likely to cost a penalty here is wrong turn 2: the method is right, the samples pass, and the verdict is wrong answer on a large test because `count` is an `int`. Spend the 10 seconds: compute `n(n − 1) / 2` and choose `long long`.

Related problems in this chapter: `shelf-gap-groups` (another sorted array where the right comparison decides everything) and, from the library chapter, `two-list-budget-pairs` (pairs from 2 lists whose total is at most a budget).

Interview follow-ups:

- **What if the sum must be exactly `k`?** Sorting and 2 pointers still work, but equal values need care; a hash map of counts is simpler: for each score `x`, add the number of earlier scores equal to `k − x`.
- **What if the sum must lie between `L` and `R`?** Count pairs with sum at least `L`, and subtract the pairs with sum at least `R + 1`. Both use the same function.
- **What if `q` different targets `k` come for the same class?** Sort once, then answer each target with the 2-pointer scan in O(`n`), or with a binary search per student in O(`n log n`).
- **What if we count triples with a sum of at least `k`?** Fix the smallest member `i`, and run the 2-pointer count on the part to the right of `i` with target `k − a[i]`. That is O(`n^2`), the usual price for triples.

**Revision card:** sort; `l = 0`, `r = n − 1`; while `l < r`: if `a[l] + a[r] ≥ k`, add `r − l` and move `r` left, else move `l` right. The count reaches about 2·10^10: 64-bit. Traps: checking every pair (TLE), an `int` count (overflow), self pairs or both orders (search only to the right, never halve a sum that contains self pairs).

**Sort, let 1 comparison count a whole block of pairs, and give the count 64 bits before the judge does it for you.**
