## Problem

**Given the times `t[1..n]` of `n` questions and a limit `x`, count the sets of 3 different questions `i < j < k` whose total time `t[i] + t[j] + t[k]` is strictly less than `x`.**

```
Input:
5 10
5 1 3 4 2

Output:
6
```

Sorted, the times are 1, 2, 3, 4, 5. Six sets stay below 10 seconds: `1 + 2 + 3 = 6`, `1 + 2 + 4 = 7`, `1 + 2 + 5 = 8`, `1 + 3 + 4 = 8`, `1 + 3 + 5 = 9` and `2 + 3 + 4 = 9`. The sets `1 + 4 + 5` and `2 + 3 + 5` take exactly 10 seconds, and exactly 10 is not allowed.

## Understand The Problem

Let's not jump to code. A counting problem has 3 places to go wrong: **what** is counted, **when** a thing counts, and **how big** the count gets. Let's pin all 3 down.

- **What is counted:** sets of 3 different questions. A set is unordered: `{1, 4, 2}` and `{2, 1, 4}` are the same test, so we count it once. We can write every set as positions `i < j < k`.
- **When it counts:** the total is **strictly less** than `x`. A total equal to `x` does not count. This one word decides many answers, because equal totals are common when times repeat.
- **Different questions with equal times are still different.** In Sample 2 there are three questions of 3 seconds. The sets "2, 3a, 3b", "2, 3a, 3c" and "2, 3b, 3c" are 3 different tests, even though their times read the same. We count **positions**, not **values**.

> **Note:** In an interview, ask about equal values before you design anything. "Count triplets" can mean triplets of positions or triplets of different values. The two answers differ on almost every input with repeats, and the code for one does not give the other.

Here is the shape of the solution, before we know it:

```
read n, x and t[1..n] -> count the sets i < j < k with t[i] + t[j] + t[k] < x -> print 1 number
```

### Questions about the input

- How many questions? **From 1 to 4000.** With fewer than 3 there is no set at all.
- Are the times sorted? **No.** They come in any order.
- Can 2 times be equal? **Yes.** Many can be equal, even all of them.
- How big is a time? **From 1 to 10^9.** Never 0, never negative.
- How big is `x`? **From 1 to 3 · 10^9.** That is more than `2,147,483,647`, the largest `int`. So `x` itself needs 64 bits.

### Questions about the output

- What do we print? **1 number, the count.** 0 if no set fits.
- How big can the count be? At most the number of all sets of 3, which is `n(n - 1)(n - 2) / 6`. For `n = 4000` that is `10,662,668,000`, about `10^10`. **That needs 64 bits:** `long long` in C++, `long` in Java.
- How big can one total be? Up to `3 · 10^9`. Also more than an `int` holds. So the sum of 3 times must be computed in 64 bits too, not only the count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** Sample 1, `t = 5 1 3 4 2` and `x = 10` → `6`.

**Why this example?** It is small enough to list every set by hand (there are only 10), the times come unsorted, and 2 of the sets hit exactly 10. So it checks the strict `<` and shows that the input order is not the sorted order.

**Example 2:** Sample 2, `t = 3 3 2 4 3 4` and `x = 10` → `10`.

**Why this example?** It is full of equal times. Only 3 different value-sets fit (`2 3 3`, `2 3 4` and `3 3 3`), but they come from 10 different sets of questions. A solution that counts value-sets prints 3, and a solution that skips equal times prints something too small.

**Example 3:** Sample 3, `t = 4 4 4 4` and `x = 12` → `0`.

**Why this example?** Every set takes exactly `x`. With `<=` instead of `<` the answer would be 4, the number of all sets. It is the cleanest test of the strict sign.

**Example 4:** `t = 1000000000 999999999 1000000000 1000000000` and `x = 3000000000` → `3`.

**Why this example?** The totals are close to `3 · 10^9`. The 3 sets that use the 999999999 total `2999999999`, which fits, and the set of the 3 others totals exactly `3000000000`, which does not. In 32-bit `int` arithmetic every one of these totals wraps around to a negative number, and a negative number looks smaller than `x`, so a 32-bit program says 4.

Let's start from index 0 and work Example 1 by hand, the plain way: every set in order.

- `5 + 1 + 3 = 9 < 10`, counts. `5 + 1 + 4 = 10`, not less. `5 + 1 + 2 = 8`, counts.
- `5 + 3 + 4 = 12`, no. `5 + 3 + 2 = 10`, no. `5 + 4 + 2 = 11`, no.
- `1 + 3 + 4 = 8`, counts. `1 + 3 + 2 = 6`, counts. `1 + 4 + 2 = 7`, counts.
- `3 + 4 + 2 = 9`, counts.

That is 6 sets, and we checked all `5 · 4 · 3 / 6 = 10` of them.

Observations:

- **Every set is checked once with `i < j < k`.** That is the brute force, and it is clearly correct.
- **The order of the 3 times inside a set does not matter**, so the order of the whole list does not matter either. We may sort it. Sorting moves questions around, but it does not change which sets exist or their totals.
- **Once sorted, "too big" has a direction.** If `t[l] + t[r]` is already too big, then any `t[l'] + t[r]` with `l' > l` is at least as big. If it is small enough, then any `t[l] + t[r']` with `r' < r` is at least as small.
- **Fixing 1 question turns the problem into a pair problem.** With `t[i]` fixed, we need pairs after `i` whose sum is less than `need = x - t[i]`. Counting pairs below a bound in a sorted array is exactly what 2 pointers do in O(n).

### Brute force

Write the hand run as code:

```
count = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        for k = j+1 .. n-1:
            if t[i] + t[j] + t[k] < x: count += 1
print count
```

It checks every set exactly once, so it is correct, and it needs 64-bit sums and a 64-bit count.

How slow is it? It does `n(n - 1)(n - 2) / 6` checks. For `n = 4000` that is about `10^10`. At roughly 10^9 simple steps per second, that is about 10 seconds; in our tests the C++ version runs for more than 5 seconds against a 1 second limit. So it is a fine checker for small tests and nothing more.

Where is the waste? For a fixed pair `(i, j)`, the inner loop walks every `k` and asks "is `t[k] < x - t[i] - t[j]`?". On a sorted array those `k` form one block at the start of the range, so we should not test them one by one. Better still, we should not test pairs one by one either.

**Complexity boxes.** We are at O(n^3). What could be better?

- O(n^2 log n): sort, fix `i` and `j`, and binary search for the last `k` with a small enough time. That works and is fast enough here, but it still visits all `n^2 / 2` pairs.
- O(n^2): sort, fix `i`, and count all pairs `(j, k)` after it in O(n) with 2 pointers. That is the target.
- Anything below O(n^2)? The count can be about `10^10`, so we must count in groups, never 1 by 1. With 2 pointers each step adds a whole group. Going below O(n^2) would need a different idea, such as counting pair totals with a fast polynomial product when the times are small, which is far outside this chapter. At `n = 4000`, O(n^2) is about `8 · 10^6` steps, already quick.

The middle box deserves a closer look, because it is a natural first improvement. After sorting, fix `i` and `j`; the third question must be after `j` with `t[k] < x - t[i] - t[j]`. On a sorted array those `k` are one block, `j + 1` up to the last position whose time is small enough, and a binary search finds its end in O(log n). The count for the pair is the length of that block. This is correct and runs in about `8 · 10^6 · 12` steps for `n = 4000`, fine in C++. But look at what the binary search finds for consecutive `j`: as `j` moves right, `t[j]` grows, so the bound `x - t[i] - t[j]` shrinks and the end of the block moves left. The answer for the next `j` starts where the last one ended. A pointer that only moves left can replace the binary search, and that is exactly the 2-pointer step. **Whenever repeated binary searches have bounds that move in one direction, try a pointer instead.**

### Optimal

**Step 1: sort the times.** As we said, this changes nothing about which sets exist.

**Step 2: fix the smallest question of the set.** Let `i` be the position of the smallest time in the set (in the sorted array, the first of the 3 positions). Then the other 2 questions are at positions `l < r` with `l > i`, and we need `t[l] + t[r] < need`, where `need = x - t[i]`.

**Step 3: count those pairs with 2 pointers.** Start with `l = i + 1` (the smallest time left) and `r = n - 1` (the largest). Look at `t[l] + t[r]`:

- **If `t[l] + t[r] < need`:** then `t[l]` fits with `t[r]`, and with every time between them, because each of those is at most `t[r]`. So the pairs `(l, l + 1), (l, l + 2), ..., (l, r)` all fit: that is `r - l` pairs at once. We have counted every pair that starts at `l`, so we move `l` one step right.
- **Else, `t[l] + t[r] >= need`:** then `t[r]` is too big even with the smallest time left, `t[l]`. Every later `l` has a time at least as big, so `t[r]` fits with nobody. We drop it: move `r` one step left.

Stop when `l` meets `r`. Here it is as pseudocode:

```
sort t
for i = 0 .. n-3:
    need = x - t[i]
    l = i + 1, r = n - 1
    while l < r:
        if t[l] + t[r] < need:
            count += r - l      # t[l] with t[l+1], ..., t[r]: all fit
            l += 1
        else:
            r -= 1              # t[r] is too big for t[l], so for every later l too
```

Let's walk Example 1. Sorted, `t = 1 2 3 4 5` (positions 0 to 4), `x = 10`.

- `i = 0`, `t[i] = 1`, `need = 9`. `l = 1, r = 4`: `2 + 5 = 7 < 9`, so `t[1] = 2` fits with 3, 4 and 5: count += 3, now 3. `l = 2`: `3 + 5 = 8 < 9`, so 3 fits with 4 and 5: count += 2, now 5. `l = 3`: `4 + 5 = 9`, not less than 9, so `r = 3`, and `l = r` stops.
- `i = 1`, `t[i] = 2`, `need = 8`. `l = 2, r = 4`: `3 + 5 = 8`, not less, so `r = 3`. `3 + 4 = 7 < 8`: count += 1, now 6. `l = 3` stops.
- `i = 2`, `t[i] = 3`, `need = 7`. `l = 3, r = 4`: `4 + 5 = 9`, not less, so `r = 3` stops.

The count is 6, the same as the hand run. And we used 6 pointer moves instead of 10 checks; at `n = 4000` the saving is the difference between `8 · 10^6` and `10^10`.

**Why is no pair skipped?** This is the proof from the lesson, now with counting. At any moment, every pair `(a, b)` with `i < a < b` is in one of 3 groups: already counted (`a < l`), already proved too big (`b > r`), or still between the pointers (`l <= a < b <= r`). We start with everything between the pointers. Each step moves 1 pair-row or 1 pair-column out of the middle: moving `l` right after counting `r - l` pairs removes exactly the pairs that start at `l`, and all of them were counted. Moving `r` left removes the pairs that end at `r`, and all of them are too big, because their other time is at least `t[l]`. When `l = r`, the middle is empty, so every pair is either counted or proved too big. Nothing is counted twice, because a row leaves the middle only once.

**Why fix the smallest of the 3?** Because then the other 2 lie to its right, so each set is seen exactly once: at its first position. If we fixed `i` and searched the whole array for the pair, a set would be counted 3 times, once for each member as `i`, and the pairs would have to skip `i` itself.

> **Note:** The step "add `r - l`" is the heart of this problem. Two pointers on a sorted array do not only find 1 pair: when the sum is small enough, they prove a whole block of pairs at once. Counting problems want that block size, not 1.

**Equal times need no special care.** The 2 pointers work on positions. In Sample 2 the sorted times are `2 3 3 3 4 4`. With `i = 0` (`need = 8`), `l = 1, r = 5`: `3 + 4 = 7 < 8`, so position 1 pairs with positions 2, 3, 4, 5: count += 4. `l = 2`: `3 + 4 = 7 < 8`: count += 3, now 7. `l = 3`: `3 + 4 = 7 < 8`: count += 2, now 9. `l = 4`: `4 + 4 = 8`, not less, `r = 4`, stop. Then `i = 1` (`need = 7`): `l = 2, r = 5`: `3 + 4 = 7`, not less, `r = 4`; again `r = 3`; `3 + 3 = 6 < 7`: count += 1, now 10. `i = 2`, `need = 7`: `l = 3, r = 5`: `3 + 4 = 7`, not less; `r = 4`: `3 + 4 = 7`, not less; `r = 3` stops. `i = 3`, `need = 7`: `4 + 4 = 8`, not less, stop. The answer is 10, and we never looked at whether 2 times were equal.

**C++.**

```cpp
sort(t.begin(), t.end());
long long count = 0;
for (int i = 0; i + 2 < n; i++) {
    long long need = x - t[i];
    int l = i + 1, r = n - 1;
    while (l < r) {
        if (t[l] + t[r] < need) {
            count += r - l;
            l++;
        } else {
            r--;
        }
    }
}
```

`t` is a `vector<long long>`, so `t[l] + t[r]` and `x - t[i]` are 64-bit. `i + 2 < n` stops when fewer than 2 questions are left after `i`; it also makes `n < 3` print 0 without an `if`.

**Java.**

```java
Arrays.sort(t);                 // t is a long[]
long count = 0;
for (int i = 0; i + 2 < n; i++) {
    long need = x - t[i];
    int l = i + 1, r = n - 1;
    while (l < r) {
        if (t[l] + t[r] < need) {
            count += r - l;
            l++;
        } else {
            r--;
        }
    }
}
```

`Arrays.sort` on a `long[]` sorts by value. With `int[]` times the sum `t[i] + t[l] + t[r]` would be added in 32 bits first and wrap before the comparison; storing the times as `long` from the start removes that trap.

**A wrong turn first.** A learner who just solved "does a pair with sum below `need` exist?" often writes this inside the loop:

```cpp
if (t[l] + t[r] < need) {
    count += 1;      // only the pair (l, r)
    l++;
}
```

On Example 1 with `i = 0`, it counts the pair `(2, 5)` and moves on, but `(2, 3)` and `(2, 4)` also fit and are never looked at again, because `l` has passed 2. It prints 3 instead of 6. **But this gives the wrong answer!** **Lesson: when you move a pointer past an element, every pair that element could still form is gone for good. Count them all before you move.**

**A second wrong turn.** Problems that list unique triplets skip a fixed element equal to the previous one: `if (i > 0 && t[i] == t[i - 1]) continue;`. Copied here, it throws away real sets. In Sample 2, `i = 1` is the first 3 and `i = 2` is the second 3; skipping `i = 2` loses nothing there, but with `t = 2 2 2 2` and `x = 100`, only `i = 0` is used and the answer 4 becomes 3. **Lesson: skip duplicates only when the question asks for different values. Here different questions with equal times are different sets.**

**A third wrong turn: `<=`.** With `<=` the code counts sets that take exactly `x`. Sample 3 shows it best: `<=` prints 4, the right answer is 0. **Lesson: copy the comparison from the statement, word for word, and test a case that sits exactly on the limit.**

## Writing The Solution

If the hand run and the proof are clear, the code is short. Sanity checks first:

- Is the array sorted before the loop?
- Does `i` stop at `n - 3` (`i + 2 < n`), so that `l < r` has room?
- Does each `i` start a fresh `l = i + 1` and `r = n - 1`?
- Is the test strict, `t[l] + t[r] < need`?
- On a fit, is the count increased by `r - l`, not by 1?
- Are `x`, the times, `need`, the sums and the count all 64-bit?
- Is `n < 3` handled? (The loop simply does not run, and 0 is printed.)

**About the input and the speed.** The input is small, at most 4000 numbers, so plain fast I/O is enough. The work is about `n^2 / 2 = 8 · 10^6` pointer moves, which takes a few milliseconds in C++ and Java and under a second in Python. In Python keep the loop tight: local variables, no function call per step.

**Test it against the brute force.** A short stress test builds trust fast: generate random lists with `n` up to 8 and times up to 5 (so equal times and totals equal to `x` happen often), run this solution and the brute force on each, and stop at the first difference. Small times matter here: with times up to 10^9 two totals are almost never equal, and the `<=` and duplicate-skipping bugs would hide. Such a loop finds "add 1 instead of `r - l`" on the first try, `<=` within a few tries, and the duplicate skip soon after. It will not find 32-bit overflow, because small inputs have small totals; that needs hand-made tests with times near 10^9, which is why the hidden tests have them.

**What overflow looks like.** With 4 times of `10^9` and `x = 3 · 10^9`, the true answer is 0. A Java solution that adds 3 `int` times gets `3,000,000,000 - 2^32 = -1,294,967,296`, a negative total, which is less than `x`, so it counts all 4 sets. Nothing crashes. On the largest tests the count itself, `10,662,668,000`, wraps to a meaningless number in an `int`.

[[code-tabs]]

The C++, Java and Python code match line for line: sort, fix `i`, set `need`, run the 2 pointers, add `r - l` on a fit. The C version uses `qsort` with a comparison that never subtracts 2 big numbers (a subtraction like `x - y` could overflow an `int` result), and JavaScript sorts a `Float64Array`, which sorts by value, unlike a plain array's default `sort()` that compares numbers as text. In JavaScript every number here, times up to 10^9, sums up to `3 · 10^9` and a count up to about `10^10`, is a whole number below 2^53, so a plain `Number` holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch `i`, the 2 pointers and the count, and see each fit add a whole block of pairs.

[[visual:count-triplets-below-dry-run]]

With `1` fixed, the pointers add 3 and then 2 before `4 + 5` is too much. With `2` fixed, `3 + 5` is too much, then `3 + 4` adds 1. With `3` fixed, nothing fits. The count is 6.

**Time complexity:** sorting is O(n log n). For each of the `n - 2` fixed questions, every step moves `l` right or `r` left, and they meet after at most `n` steps, so the counting is O(n^2). In total O(n^2): about `8 · 10^6` steps for `n = 4000`, against `10^10` for the brute force.

**Space complexity:** O(1) besides the sorted array (sorting may use O(log n) stack).

Interesting observations:

- **Sorting is allowed whenever only the set matters, not the positions.** Here the answer is a count of sets, so the input order carries no information.
- **Fix 1, then 2 pointers on the rest** turns an O(n^3) triplet problem into n pair problems of O(n) each. It is the same move as in the lesson's triplet problems, only the pair step counts instead of finding.
- **A fit proves a block.** With the sum below the bound, the left element fits with everything up to `r`, so 1 step counts `r - l` pairs.
- **Equal values are not special for counting positions.** They only matter when the question is about different values.
- **Each new layer of sums needs a wider type.** Single times fit in 32 bits; 3 of them added do not; the count of sets does not either.

How we tested it:

- The brute force, trying every set, checked all small tests.
- `n = 1`, `n = 2` and `n = 3` check the empty and the single-set cases.
- Sets that sit exactly on `x` (all equal times, the 3 smallest times summing to `x`) catch `<=`.
- Lists made of 1 or 2 different values catch skipping equal times and counting value-sets.
- Times near 10^9 with `x` near `3 · 10^9`, and counts above `10^10`, catch 32-bit sums and counts.
- Times given in falling order check that the solution sorts.
- 4000 questions in many tests catch the O(n^3) loops.

Common mistakes:

- Adding 1 per fitting pair instead of `r - l`.
- Using `<=` where the statement says "strictly less".
- Skipping a fixed time equal to the previous one.
- Keeping `x`, a sum of 3 times, or the count in 32 bits.
- Forgetting to sort, so "too big" has no direction and the pointers skip real pairs.

Related problems in this chapter: `budget-pair-count-sorted` (the same counting step with 2 items instead of 3), `three-sum-zero-unique` (fix 1 plus 2 pointers, but listing different value-triplets, where skipping duplicates is right) and `four-sum-count-small` (one more fixed element, and an exact sum).

Interview follow-ups:

- **What if the total must be at most `x`?** Change `<` to `<=` and nothing else.
- **What if the total must lie between `lo` and `hi`?** Count the sets below `hi + 1` and subtract the sets below `lo`. Each count is this same algorithm.
- **What if we need sets of different values only?** Count on the list of distinct values instead, or skip equal neighbours for `i`, `l` and `r` while still counting every fitting pair correctly.
- **What if `n` were 10^5?** O(n^2) is too slow then. For small times, a count of how many questions have each time plus 2 rounds of "how many pairs have each total" is one way; that is a topic for later chapters.
- **Sets of 4?** Fix 2 and use the same pair counting: O(n^3).

**Revision card:** sort; fix the smallest `i`; `l = i + 1`, `r = n - 1`; on `t[l] + t[r] < x - t[i]` add `r - l` and move `l`, else move `r`; O(n^2); 64-bit sums and count; strict `<`; do not skip equal times.

**When two pointers count instead of find, every step must account for a whole block of pairs: a fit counts everything up to `r`, a miss throws `r` away for good.**
