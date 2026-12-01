## Problem

**There are `t` trips. Each trip has `n` positive video sizes in a fixed order and a budget `B`. Find the largest number `L` of consecutive videos whose total size is at most `B`, and count how many stretches of exactly `L` videos fit. If no video fits alone, print `0 0`.**

```
Input:
3
7 10
2 5 1 3 4 2 6
5 6
3 3 3 3 4
4 100
7 8 9 10

Output:
4 1
2 3
4 1
```

In the first trip the stretch `1 3 4 2` needs exactly 10 bytes, and no other stretch of 4 videos fits, so we print `4 1`. In the second trip each stretch `3 3` needs exactly 6, which is allowed, and there are 3 of them. In the third trip the whole playlist fits.

## Understand The Problem

This is the last problem of Practice set B, problem B6. In a real Div 3 round the last problem you attempt is often the one where you must be careful with both the idea and the details: the idea gives you the right complexity, and the details (overflow, off-by-one, edge cases) decide whether the submission is accepted. Let's read the statement piece by piece.

The story: Kabir, a train, a data pack of `B` bytes, a playlist of `n` videos. Without the story: an array `a` of `n` positive numbers and a number `B`. We look at **subarrays**, blocks `a[l..r]` of consecutive elements. Among the subarrays with sum at most `B`, we want the largest length, and the number of subarrays that have that length and still fit.

The phrases that decide the problem:

- **"Consecutive videos ... without skipping."** A stretch is a subarray, not a subsequence. We cannot pick the 3 smallest videos from all over the playlist.
- **"At most `B`."** A sum equal to `B` is fine. Only a sum strictly above `B` is too much.
- **"`1 ≤ a_i`."** Every size is positive. This line is easy to skip, and it is the reason the fast method works. We will come back to it many times.
- **"Exactly that many videos."** The count is about stretches of length exactly `L`, the best length. Shorter stretches that fit are not counted.
- **"If no single video fits, print `0 0`."** When every `a_i` is larger than `B`, the best length is 0, and the count is 0, not `n` and not 1.
- **`n` up to 2 · 10^5, and the sum of `n` over all trips up to 2 · 10^5.** An O(n^2) method on 1 big trip needs about 2 · 10^10 steps. That is far too slow. We want O(n) or O(n log n) per trip.
- **`B` up to 10^14, `a_i` up to 10^9.** A sum of 3 sizes can already pass 2147483647, the largest 32-bit `int`. `B` itself does not fit in an `int`. Every sum and `B` must be 64-bit.

The shape of the solution:

```
read t -> for each trip: read n, B and the sizes -> scan the playlist once with a window -> print L and the count
```

### Questions about the input

- Can a single video be larger than `B`? **Yes.** Such a video can never be inside a fitting stretch. It splits the playlist into parts.
- Can every video be larger than `B`? **Yes.** Then the answer is `0 0`.
- Can the whole playlist fit? **Yes**, when its total is at most `B`. Then the answer is `n 1`.
- Can sizes repeat? **Yes**, and that makes ties common.

### Questions about the output

- 2 numbers per trip, on one line.
- `L` is between 0 and `n`. The count is between 0 and `n - L + 1`, and it is 0 only when `L` is 0.

Now we know the task. Let's find the method.

## Coming Up With The Solution

> **Note:** Set B, problem B6. Suggested time: 30 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

Let's do small cases by hand first.

**Example 1:** sizes `2 5 1 3 4 2 6`, `B = 10` → `4 1`.

**Why this example?** It shows a window that must slide, not restart. The stretch `2 5 1` fits with 8. Adding 3 gives 11, too much. If we throw everything away and start again at the 3, we lose `1 3`, and later we only find `3 4 2` with 9. But the best stretch is `1 3 4 2` with exactly 10. It starts in the middle of the old stretch. The right move is to drop videos from the left, 1 at a time, only as many as needed.

**Example 2:** sizes `3 3 3 3 4`, `B = 6` → `2 3`.

**Why this example?** It tests "at most" and the count. Each `3 3` needs exactly 6, which is allowed, so `L = 2`. The stretches `3 3` start at videos 1, 2 and 3. The last pair `3 4` needs 7 and does not count. A program that treats "equal to `B`" as "too much" finds only stretches of 1 video.

**Example 3:** sizes `2 3 3 1 2 20 4 4`, `B = 9` → `4 2`.

**Why this example?** It has a giant video in the middle. The 20 alone is bigger than `B`, so no fitting stretch can contain it. Before it, `2 3 3 1` and `3 3 1 2` both need exactly 9: a tie, count 2. After it, only `4 4` fits, with 2 videos. The window must be able to become empty when the 20 arrives, and then start growing again after it.

**Example 4:** sizes `5 6 7 8`, `B = 3` → `0 0`.

**Why this example?** Nothing fits. The answer must be `0 0`. A careless counter that adds 1 every time "the current length equals the best length" would see length 0 equal to best 0 four times and print `0 4`.

What do we notice? All the observations come from one fact: **all sizes are positive.**

- **Shrinking keeps a fit.** If `a[l..r]` has sum at most `B`, then every smaller block inside it has a smaller sum, so it also fits.
- **Growing keeps a misfit.** If `a[l..r]` has sum above `B`, then every bigger block around it has a bigger sum, so it does not fit either.
- **For each right end `r` there is a smallest good left end.** Call it `L(r)`. The blocks `a[l..r]` fit for every `l` from `L(r)` to `r`, and fail for every `l` below `L(r)`. (If even `a[r]` alone is too big, we say `L(r) = r + 1`, an empty block.) The longest fitting block that ends at `r` has length `r - L(r) + 1`.
- **`L(r)` never moves back.** When `r` grows by 1, `L(r + 1) ≥ L(r)`. Proof: suppose `a[l..r+1]` fits for some `l`. Remove the last element: `a[l..r]` has a smaller sum, so it fits too. So any good left end for `r + 1` is also a good left end for `r`, and the smallest one for `r + 1` cannot be below `L(r)`.

> **Note:** Every one of these facts breaks if a size can be negative. A negative size can make a longer block cheaper than a shorter one. Whenever you see a sliding window on sums, look for the line in the statement that makes all values positive (or at least 0). Here it is `1 ≤ a_i`.

Let's first write a slow method that we trust completely.

### Brute force

Try every start `l`. From `l`, add sizes to the right while the sum stays at most `B`. The block you reach is the longest fitting block that starts at `l`.

```
best = 0, cnt = 0
for l in 0 .. n-1:
    s = 0, r = l
    while r < n and s + a[r] <= B:
        s += a[r]; r += 1
    length = r - l
    if length > best: best = length, cnt = 1
    else if length == best and length > 0: cnt += 1
print best, cnt
```

Why is it correct? By "growing keeps a misfit", once adding `a[r]` breaks the budget, no longer block from `l` fits. So `r - l` is the longest fitting length from `l`. A stretch of the best length `L` that starts at `l` fits exactly when this longest length from `l` is at least `L`, and since nothing is longer than `L`, exactly when it equals `L`. So counting starts whose longest length equals `L` counts the stretches we want.

How fast is it? When `B` is huge, every walk goes to the end. The total is `n + (n - 1) + ... + 1`, about `n^2 / 2`. For `n = 2 · 10^5` that is 2 · 10^10 additions. On our machine this takes 6 to 9 seconds in C++, so it gets **TLE**. We keep it for checking small tests.

### Better: prefix sums and binary search

Let `P[0] = 0` and `P[i + 1] = P[i] + a[i]`. The sum of `a[l..r]` is `P[r + 1] - P[l]`. Because every size is positive, `P` is strictly increasing. For a right end `r`, the block fits when `P[r + 1] - P[l] ≤ B`, that is, when `P[l] ≥ P[r + 1] - B`. The smallest such `l` is the first position where `P` reaches `P[r + 1] - B`. In a sorted array that is exactly `lower_bound` in C++, or a binary search in Java.

So for each `r` we find `L(r)` in O(log n), and the whole trip costs O(n log n). That is fast enough: 2 · 10^5 · 18 ≈ 3.6 · 10^6 steps. It is a perfectly good contest solution. But there is an even simpler method that needs no extra array and no binary search, because `L(r)` only moves forward.

### Optimal

Keep **2 pointers**, `left` and `right`, and the sum `s` of the window `a[left..right]`. Move `right` 1 step at a time. After adding `a[right]`, if the sum is above `B`, remove videos from the left until it fits again.

```
left = 0, s = 0, best = 0, cnt = 0
for right in 0 .. n-1:
    s += a[right]
    while s > B:
        s -= a[left]
        left += 1
    length = right - left + 1
    if length > best:
        best = length, cnt = 1
    else if length == best and length > 0:
        cnt += 1
print best, cnt
```

Let's run it on Example 3, `2 3 3 1 2 20 4 4` with `B = 9`, indices from 0:

- `right = 0`: `s = 2`. Window `[0..0]`, length 1. New best 1, `cnt = 1`.
- `right = 1`: `s = 5`. Length 2. New best 2, `cnt = 1`.
- `right = 2`: `s = 8`. Length 3. New best 3, `cnt = 1`.
- `right = 3`: `s = 9`. Equal to `B`, which is fine. Length 4. New best 4, `cnt = 1`.
- `right = 4`: `s = 11 > 9`. Remove `a[0] = 2`: `s = 9`, `left = 1`. Window `[1..4]` = `3 3 1 2`, length 4. Equal to best: `cnt = 2`.
- `right = 5`: `s = 29`. Remove 3, 3, 1, 2: `s = 20`, still above 9, so remove the 20 itself: `s = 0`, `left = 6`. The window is empty, length 0. Nothing changes.
- `right = 6`: `s = 4`, length 1. Smaller than 4.
- `right = 7`: `s = 8`, length 2. Smaller than 4.

We print `4 2`. Correct.

**Why is it correct? Part 1: the window.** We prove an invariant: after the step for `right`, `left = L(right)`, the smallest good left end.

- Before the first step, `left = 0` and `s = 0`.
- Assume that after the step for `right - 1` we have `left = L(right - 1)`. We showed `L(right) ≥ L(right - 1)`, so the new smallest left end is at `left` or further right. The code starts at `left`, adds `a[right]`, and moves `left` forward 1 step at a time while the sum is above `B`. It stops at the first `left` where the block fits. Every position it skipped gave a sum above `B`, so it was not good. So it stops exactly at `L(right)`. If even `a[right]` alone is above `B`, the loop removes `a[right]` too and stops with `left = right + 1` and `s = 0`: an empty window, which matches our rule `L(right) = right + 1`.

**Part 2: the length.** At each `right`, the code sees the longest fitting block that ends at `right`. Every fitting block ends somewhere, so the largest of these lengths, which `best` keeps, is `L`.

**Part 3: the count.** Each stretch of length `L` ends at exactly one `right`. A stretch of length `L` ending at `right` fits exactly when `L ≤ right - L(right) + 1`, by "shrinking keeps a fit". Since no fitting block is longer than `L`, this means exactly `right - L(right) + 1 = L`. So the answer's count is the number of `right` values whose window length equals the final `best`. The code counts this while `best` is still growing: whenever a strictly longer length appears, the older count was for a smaller length, so it restarts at 1. When the scan ends, `cnt` counts the `right` values whose length equals the final `best`. The condition `length > 0` keeps empty windows out, so a trip where nothing fits ends with `0 0`.

**How fast is it?** `right` moves `n` times. `left` also only moves forward, and it can never pass `right + 1`, so over the whole scan it moves at most `n` times in total. The inner `while` loop may run many times at one step, as at the 20 in Example 3, but those steps are paid for by `left`'s total of at most `n` moves. This kind of argument is called **amortised** analysis. The whole trip costs O(n): at most `2n` pointer moves and `2n` additions or subtractions. For `n = 2 · 10^5` that is under 10^6 simple steps.

> **Note:** "There is a loop inside a loop, so it must be O(n^2)" is a common wrong guess. Count how many times the inner pointer moves in total over the whole run, not per step. If it only moves forward and has `n` places to go, the total is at most `n`.

**C++: 64 bits everywhere a sum lives.**

```cpp
long long B = nextLong();   // up to 10^14
long long s = 0;            // can pass 2^31 after 3 videos
s += a[right];
while (s > B) s -= a[left++];
```

The sizes fit in `int`, but we store them as `long long` too, so that `s += a[right]` never mixes types by accident. If you read `B` into an `int`, it is already wrong before the scan starts.

**Java: `long` for `B` and `s`.** Read `B` with `Long.parseLong`, or with a byte reader that builds a `long`. `Integer.parseInt` on 100000000000000 throws a `NumberFormatException`, which gives a runtime error. Keep `s` as `long`: a Java `int` that passes 2147483647 wraps to a negative number without any error, and then `s > B` is false while the real sum is far above `B`.

**Python** integers never overflow, so the same code works with plain `int`.

**JavaScript** numbers are exact up to 2^53, about 9 · 10^15. Our largest possible sum is 2 · 10^5 · 10^9 = 2 · 10^14, so plain numbers are exact and BigInt is not needed. That is worth checking every time, not assuming.

**C** uses `long long` for `B`, `s` and the sizes, and prints with `%d` for the 2 counts, which fit in `int`.

### The tempting wrong turns

**Wrong turn 1: restart the window.** When the sum passes `B`, it feels natural to say "this window is dead, start a new one at the current video":

```cpp
s += a[right];
if (s > B) { left = right; s = a[right]; }
```

**But this gives the wrong answer!** Run it on Example 1, `2 5 1 3 4 2 6` with `B = 10`. The window `2 5 1` fits. At the 3 the sum is 11, so the code restarts at `3`. It never looks at `1 3 4 2`, the real best stretch. It finds `2 5 1` and later `3 4 2`, both of length 3, and prints `3 2`. The correct answer is `4 1`. The window must shrink from the left only as far as needed, because the best stretch can start in the middle of the old one.

**Wrong turn 2: an `int` sum.** The code is the right sliding window, but `s` is an `int`. On both samples the sums are tiny and the output is right. Then a test with sizes near 10^9 arrives. After 3 videos the real sum is about 3 · 10^9, the `int` wraps to about -1.3 · 10^9, and `s > B` is false. The window keeps growing past the budget, and the answer is wrong. This is a **WA** that the samples never show.

**Wrong turn 3: an off-by-one in a second pass.** Another plan: find `L` with the window, then count stretches of length `L` with a fixed-size window. There are `n - L + 1` such stretches, with starts `0` to `n - L`. Writing the loop as `for i in range(n - L)` or `for (i = 0; i + L < n; i++)` skips the last start. In sample 1, trip 3, the only longest stretch is the whole playlist, start 0 with `n - L = 0`, and this loop finds 0 stretches. It prints `4 0` instead of `4 1`. Our single-pass count avoids the second loop entirely.

**Wrong turn 4: counting empty windows.** Writing `else if (length == best) cnt++` without `length > 0` counts every right end where the window is empty while `best` is still 0. On Example 4 it prints `0 4`.

**Wrong turn 5: `>=` instead of `>`.** `while (s >= B)` treats a sum equal to `B` as too much. On Example 2 it never keeps `3 3` (sum 6 = `B`) and prints `1 5`. The statement says "at most", so equality fits.

> **Note:** Before submitting, run your code on 3 tiny tests of your own: one where nothing fits, one where everything fits, and one where a sum hits `B` exactly. They take a minute to type and catch wrong turns 3, 4 and 5 at once.

## Writing The Solution

Checks before the code:

- Are `B` and the window sum 64-bit (`long long` in C++ and C, `long` in Java)?
- Does the window shrink from the left with a `while`, and never restart?
- Is the comparison `s > B` (strict), so that a sum equal to `B` fits?
- Is the length `right - left + 1`?
- Does a strictly longer length reset the count to 1, and an equal length above 0 add 1?
- Are `left`, `s`, `best` and `cnt` set again at the start of every trip?
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java versions match line by line: read the trip, 1 loop over `right`, add, shrink with a `while`, compare the length with `best`, and append the 2 numbers. C++ reads with a small `fread` parser and Java reads bytes from a `DataInputStream`, building `long` values, because `Scanner` is slow for 2 · 10^5 numbers. Python, JavaScript and C use the same loop.

> **Note:** All 4 variables that describe the window (`left`, `s`, `best`, `cnt`) are declared inside the loop over trips. That is the easiest way to make sure nothing leaks from one trip into the next.

## Testing / Reflection

Let's watch the code on sample 2, `2 3 3 1 2 20 4 4` with `B = 9`. Follow the 2 pointers. `right` moves every step. `left` jumps only when the sum goes above 9.

[[visual:budget-stretch-dry-run]]

The window grows over `2 3 3 1` to 4 videos and exactly 9 bytes, and each step is a new best. Adding the 2 makes 11, so the first 2 leaves, and `3 3 1 2` ties at 4 videos: the count becomes 2. The 20 makes the sum 29. The loop removes 3, 3, 1 and 2, and the sum is still 20, so the 20 leaves too and the window is empty. After it, `4 4` grows to only 2 videos. We print `4 2`.

**Time complexity:** O(n) per trip. `right` moves `n` times, `left` moves at most `n` times in total, and every move is 1 addition or subtraction. Over all trips that is O(2 · 10^5). The prefix-sum method is O(n log n), and the brute force is O(n^2), about 2 · 10^10 steps in the worst case.

**Space complexity:** O(1) besides the array of sizes.

Interesting observations:

- **Positive values make the left end monotone.** This one property turns an O(n^2) search into O(n). Many window problems have the same shape: "if a window is good, every window inside it is good too".
- **The count came from the same scan.** We did not need a second pass. For each right end, the longest fitting window decides everything about the windows that end there.
- **Prefix sums give a second view.** Because `P` is increasing, `lower_bound` finds `L(r)` directly. Two pointers do the same search, but they use the fact that the answer for `r + 1` starts where the answer for `r` ended.
- **A window can become empty.** A video bigger than `B` removes everything, including itself. The code needs no special case for it.

How we tested it:

- The brute force, which tries every start and knows nothing about windows, checked every small test.
- Small random tests use tiny sizes, so sums often hit `B` exactly, and ties are common.
- Trips with `B = 10^14` and 2 · 10^5 videos make the every-start method do about 2 · 10^10 additions and get TLE. A trip of 2 · 10^5 equal sizes with a window of 10^5 does the same.
- Trips with sizes near 10^9 push the window sum past 2^31 at once and catch an `int` sum.
- Trips where the longest stretches sit at the very end, and the sample where the whole playlist fits, catch the second-pass off-by-one.
- Trips where no video fits check the `0 0` output, and trips with several trips in one input check the reset.
- One input has 10^4 trips, to check that the per-trip work is small.

Common mistakes:

- Keeping the sum or `B` in a 32-bit `int`.
- Restarting the window instead of sliding it.
- Using `>=` against `B`, so that equal sums are rejected.
- Counting length-0 windows, which turns `0 0` into `0 n`.
- Skipping the last window in a separate counting loop.
- Forgetting to reset `left` and `s` for a new trip.
- Trying every start, which is O(n^2).

Related problems in this chapter: `halve-the-largest` (another set B problem where a 64-bit total matters) and `budget-basket-queries` (a budget and sorted prices, answered with binary search).

Follow-ups:

- **What if sizes can be 0?** The sum still never goes down when the window grows, so the left end is still monotone and the same code works. Equal-sum windows just become more common.
- **What if sizes can be negative?** The window method breaks: adding a negative video can make a longer block fit again after a shorter one failed. One way: with prefix sums, the longest block ending at `r` needs the smallest `l` with `P[l] ≥ P[r + 1] - B`. Since `P` is no longer sorted, keep for each `l` the running maximum of `P[0..l]`, which is sorted, and binary search on it. That is O(n log n).
- **What if you need the number of all fitting stretches, of any length?** For each `right`, every `l` from `left` to `right` fits, so add `right - left + 1` to a 64-bit counter. The total can reach about 2 · 10^10, so it needs 64 bits too.
- **What if you need the shortest stretch with a sum of at least `B`?** The same 2 pointers: add `a[right]`, and while the sum is at least `B`, record the length and remove `a[left]`.

The mistake most likely to cost a penalty in a live contest here is the 32-bit sum: the samples pass, the code looks right, and the first test with big sizes returns a wrong answer.

**When all values are positive and the budget is an upper limit, let the right end walk, let the left end only move forward, and keep the sum in 64 bits.**
