## Problem

**Given the daily changes `d[1..n]` of a tank (with repeats), print every different triplet of values `x ≤ y ≤ z` taken from 3 different days with `x + y + z = 0`: first their count, then the triplets sorted.**

```
Input:
7
2 -1 -3 1 -1 0 2

Output:
3
-3 1 2
-1 -1 2
-1 0 1
```

Sorted, the changes are `-3 -1 -1 0 1 2 2`. The triplets that add up to 0 are `-3 1 2`, `-1 -1 2` and `-1 0 1`. The triplet `-3 1 2` can be made from 2 different choices of days (there are 2 days with change 2), and so can `-1 -1 2`, but each is printed once.

## Understand The Problem

Let's not jump to code. This is the first problem in the chapter where the output is a **list of different values**, not a count of positions. Most mistakes come from mixing those 2 ideas, so let's be exact.

- **The input:** `n` changes, any order, with many repeats.
- **A triplet:** 3 values `x ≤ y ≤ z` with `x + y + z = 0`, where each value comes from its own day. So a value may appear twice in a triplet only if 2 days have it, and 3 times only if 3 days have it.
- **"Different":** 2 triplets are the same when their 3 values are the same. Which days they used does not matter. `-1 -1 2` made from days 2, 5, 1 and from days 2, 5, 7 is 1 triplet.
- **The output:** the number of different triplets `m`, then `m` lines in sorted order: by `x`, then by `y`. Since `z = -x - y`, the order of `x` and `y` decides everything.

> **Note:** When a problem says "different" or "unique", ask "different in what?" before coding. Here it is "different values". In `count-triplets-below` it was "different positions", and duplicates were real answers. The same input can have a count of 9 position-triplets and 1 value-triplet.

Here is the shape of the solution, before we know it:

```
read n and d[1..n] -> find every different value-triplet x <= y <= z with sum 0 -> print the count, then the triplets in order
```

### Questions about the input

- How many days? **From 1 to 4000.** With fewer than 3 days there is no triplet.
- Are the changes sorted? **No.**
- Can they repeat? **Yes, a lot.** The anti tests have 4000 days with only 11 different values.
- How big is a change? **From -10^5 to 10^5,** and it can be 0. The sum of 3 is at most `3 · 10^5` in size, so an `int` is enough here. No overflow to worry about.

### Questions about the output

- What if there is no triplet? **Print only 0.**
- How many triplets can there be? The tests promise at most `3 · 10^4`, so the output stays under about 600 KB. Without that promise, 4000 different values could give far more triplets than any output file should hold.
- In what order? **Sorted by `x`, then `y`.** Each line has `x ≤ y ≤ z`.
- Can 0 0 0 appear? **Yes,** if at least 3 days have change 0.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** Sample 1, `2 -1 -3 1 -1 0 2` → `-3 1 2`, `-1 -1 2`, `-1 0 1`.

**Why this example?** It has a triplet that uses a repeated value (`-1 -1 2`), a triplet with 0 in it, and 2 triplets that can each be made from more than 1 choice of days. It is small enough to check by hand, and the answer is not empty.

**Example 2:** Sample 2, `0 0 0 0` → `0 0 0`.

**Why this example?** It is all repeats. There are 4 ways to choose 3 of the 4 days, but only 1 triplet of values. A solution that printed every position-triplet would print `0 0 0` 4 times, and a 2-pointer solution that only forgets to skip still prints it twice.

**Example 3:** Sample 3, `4 -2 7 1 3` → nothing, print `0`.

**Why this example?** It has no answer. `-2` is the only negative change, and no 2 of the others add up to 2. The output is a single line `0`, which checks the empty case.

**Example 4:** `-1 -1 -1 2 2 2` → `-1 -1 2`.

**Why this example?** The only triplet can be made in `3 · 3 = 9` ways: choose 2 of the 3 days with `-1` and 1 of the 3 days with `2`. It catches both "print every hit" and "skip too much": a solution that skips the fixed `-1` to its last copy has no other `-1` to its right and finds nothing.

Let's start from index 0 and work Example 1 by hand, the plain way. Sort first: `-3 -1 -1 0 1 2 2` at positions 0 to 6. Try every 3 positions `i < j < k` and keep the sums of 0:

- With position 0 (`-3`): we need 2 values with sum 3. `1 + 2` at positions (4, 5) and (4, 6). That is `-3 1 2` twice.
- With position 1 (`-1`): we need sum 1. `-1 + 2` at (2, 5) and (2, 6), and `0 + 1` at (3, 4). That is `-1 -1 2` twice and `-1 0 1` once.
- With position 2 (the second `-1`): we need sum 1 after position 2: `0 + 1` at (3, 4). That is `-1 0 1` again.
- With position 3 (`0`): we need sum 0 after it: the values left are `1 2 2`, all positive. Nothing.

So the position-triplets give 6 hits, and they hold 3 different value-triplets. The duplicates come from 2 places: **the same fixed value at a different position** (`-1` at 1 and at 2), and **the same pair of values at different positions** (`2` at 5 and at 6).

Observations:

- **Only values matter, so we may sort.** After sorting, each triplet `x ≤ y ≤ z` can be found with `x` at the first position.
- **Fixing `x` leaves a pair problem:** find 2 values after it with sum `-x`. On a sorted array, 2 pointers find all such pairs in O(n).
- **Duplicates have exactly 2 sources,** the fixed value and the pair, so we need exactly 2 skip rules.
- **If we walk `x` from small to large, and the pairs for each `x` from small `y` to large `y`, the triplets come out in the required order** with no extra sort.

### Brute force

Try every 3 days and keep the sorted zero-sum triplets in a set:

```
seen = empty set of triplets
for i < j < k:
    if d[i] + d[j] + d[k] == 0:
        add sorted(d[i], d[j], d[k]) to seen
print size of seen, then seen in sorted order
```

It is correct: every triplet of days is tried, and the set keeps each value-triplet once. A set of sorted triplets also gives the sorted order for free.

How slow is it? `n(n - 1)(n - 2) / 6` checks: for `n = 4000` that is about `10^10`. Our C++ version of it takes more than 3 seconds on the 3500-day test and 23 seconds on a 4000-day test with few different values, where many sums are 0 and every hit is a set insertion. Against a 1 second limit, that is far too slow.

Where is the waste? For a fixed `x` at position `i`, the brute force tries every pair after it. But on a sorted array we know which pairs can work: the ones whose sum is exactly `-x`, and 2 pointers walk to them in O(n) without trying the others.

**Complexity boxes.** We are at O(n^3).

- O(n^2 log n): fix `i` and `j`, binary search for `-d[i] - d[j]` after `j`. Correct, but the duplicate handling gets messy and it is slower than needed.
- O(n^2) with a hash set: fix `i`, then for each `j > i` look up `-d[i] - d[j]` among the values seen between them. It works, but the duplicate rules become harder to get right, and the output needs a sort at the end.
- O(n^2) with sorting and 2 pointers: the target. Sorting gives both the pointer moves and the output order.
- Better than O(n^2)? The output can hold `3 · 10^4` triplets and in general far more, and no known simple method lists them faster than about `n^2` steps. O(n^2) at `n = 4000` is about `8 · 10^6` steps, comfortable.

### Optimal

**Step 1: sort the changes.**

**Step 2: fix `x = d[i]`, and only once per value.** If `d[i]` equals `d[i - 1]`, every triplet that starts with this value was already found from position `i - 1`, which had the same value and more numbers to its right (it could also use `d[i]` itself as `y`). So we skip `i`. This is **rule 1**.

**Step 3: 2 pointers on the rest.** `l = i + 1`, `r = n - 1`, and `s = d[i] + d[l] + d[r]`.

- `s < 0`: the sum is too small, and `d[l]` is the smallest value we can still change. Every pair with this `l` and a smaller `r` is even smaller. So `d[l]` is done: move `l` right.
- `s > 0`: the sum is too big. `d[r]` with any larger `l` is even bigger. So `d[r]` is done: move `r` left.
- `s = 0`: a hit. Record `d[i] d[l] d[r]`, then move both pointers, because a triplet with this `x` and this `y` has only 1 possible `z`. Then skip every `l` with the same value as the one we just used, and every `r` with the same value as the one we just used. This is **rule 2**.

Here it is as pseudocode:

```
sort d
for i = 0 .. n-3:
    if i > 0 and d[i] == d[i-1]: skip this i        # rule 1
    l = i + 1, r = n - 1
    while l < r:
        s = d[i] + d[l] + d[r]
        if s < 0: l += 1
        else if s > 0: r -= 1
        else:
            record (d[i], d[l], d[r])
            l += 1, r -= 1
            while l < r and d[l] == d[l-1]: l += 1   # rule 2
            while l < r and d[r] == d[r+1]: r -= 1
```

Let's walk Example 1, sorted `-3 -1 -1 0 1 2 2`:

- `i = 0`, `x = -3`. `l = 1, r = 6`: `-3 - 1 + 2 = -2 < 0`, `l = 2`. `-3 - 1 + 2 = -2`, `l = 3`. `-3 + 0 + 2 = -1`, `l = 4`. `-3 + 1 + 2 = 0`: **record `-3 1 2`**. Move: `l = 5, r = 5`; the skip loops see `l < r` is false and stop. Done with `i = 0`. The second `1 2` pair at positions (4, 5) was never reached as a hit, because we moved past both values at once.
- `i = 1`, `x = -1`. `l = 2, r = 6`: `-1 - 1 + 2 = 0`: **record `-1 -1 2`**. Move: `l = 3, r = 5`. Skip: `d[3] = 0` is not `d[2] = -1`, stop. `d[5] = 2` equals `d[6] = 2`, so `r = 4`. Now `-1 + 0 + 1 = 0`: **record `-1 0 1`**. Move: `l = 4, r = 3`, the loop ends.
- `i = 2`: `d[2] = d[1] = -1`, skip by rule 1. Without the skip we would find `-1 0 1` a second time.
- `i = 3`, `x = 0`. `l = 4, r = 6`: `0 + 1 + 2 = 3 > 0`, `r = 5`; again 3, `r = 4`; stop.
- `i = 4`, `x = 1`. `l = 5, r = 6`: `1 + 2 + 2 = 5 > 0`, `r = 5`; stop.

3 triplets, in the right order. Notice how rule 2 did its job in `i = 1`: after recording `-1 -1 2`, the second `2` at position 5 was skipped, so `-1 -1 2` was not recorded again.

**Why is each triplet printed exactly once?** Take any value-triplet `x ≤ y ≤ z` that exists. Its `x` has a first position `p` in the sorted array; rule 1 only skips the later copies, so `i = p` is processed. From `p`, the 2 pointers find a pair with values `y` and `z` (the lesson's proof: no pair with sum `-x` is skipped by a normal move, because a move only drops a value that can no longer be part of such a pair). And rule 2 only skips copies of a value pair that was just recorded, so it cannot skip a different pair. So the triplet is found. It is found only once: a second copy would need the same `x` (rule 1 stops that) and, under that `x`, the same `y` again (rule 2 stops that).

**Why is the output already sorted?** `i` goes left to right, so `x` grows (and each value of `x` is used once). For a fixed `x`, `l` only moves right, so the recorded `y` values grow. Lines are sorted by `x` and then `y`, which is exactly the order asked for.

**Why not just put every hit into a set?** It is a fair idea: run the 2 pointers with no skip rules, push each hit into a set of triplets, and print the set. It is correct, but look at the cost. Without rule 2, the pointers stop on every pair of positions that hits, and with long runs of equal values that is up to about `n / 2` hits for each `i`, so up to about `8 · 10^6` set insertions for 4000 days, each one slower than a plain step. The skip rules do the same job for free, because sorting has already put the equal values next to each other.

> **Note:** Rule 1 compares with the **previous** element, `d[i - 1]`, never with the next one. Using the first copy of each value keeps all its later copies available as `y` (and `z`), which is how `-1 -1 2` and `0 0 0` are found.

**A wrong turn first.** A learner who knows "skip duplicates" but not which way often writes:

```cpp
for (int i = 0; i + 2 < n; i++) {
    if (d[i] == d[i + 1]) continue;   // skips to the LAST copy of d[i]
    ...
}
```

On Example 1 it skips position 1 and fixes the `-1` at position 2. Then only `0 1 2 2` are to its right, and the triplet `-1 -1 2` is never found: it needs the other `-1` as `y`, and that one is to the left now. It prints 2 triplets instead of 3. **But this gives the wrong answer!** **Lesson: when you skip copies, keep the first one, so that the others are still there to be used.**

**A second wrong turn: no skipping at all.** Without rule 1 and rule 2, every pair of positions that hits is recorded. On `0 0 0 0` that prints `0 0 0` twice (with `i = 0`, the pointers hit at (1, 3), move to (2, 2), and stop; with `i = 1`, they hit at (2, 3)). On `-1 -1 -1 2 2 2` it prints `-1 -1 2` several times. **Lesson: when the output is a list of different values, every place a value can repeat needs its own rule.**

**C++.**

```cpp
sort(d.begin(), d.end());
vector<array<int, 3>> found;
for (int i = 0; i + 2 < n; i++) {
    if (i > 0 && d[i] == d[i - 1]) continue;
    int l = i + 1, r = n - 1;
    while (l < r) {
        int s = d[i] + d[l] + d[r];
        if (s < 0) {
            l++;
        } else if (s > 0) {
            r--;
        } else {
            found.push_back({d[i], d[l], d[r]});
            l++;
            r--;
            while (l < r && d[l] == d[l - 1]) l++;
            while (l < r && d[r] == d[r + 1]) r--;
        }
    }
}
```

The loop index is an `int` and the bound is written `i + 2 < n`. That matters, as the third wrong turn shows. The skip loops check `l < r` **before** reading `d[l]` or `d[r]`.

**Java.**

```java
Arrays.sort(d);                 // d is a long[]
int count = 0;
StringBuilder lines = new StringBuilder();
for (int i = 0; i + 2 < n; i++) {
    if (i > 0 && d[i] == d[i - 1]) continue;
    int l = i + 1, r = n - 1;
    while (l < r) {
        long s = d[i] + d[l] + d[r];
        if (s < 0) {
            l++;
        } else if (s > 0) {
            r--;
        } else {
            count++;
            lines.append(d[i]).append(' ').append(d[l]).append(' ').append(d[r]).append('\n');
            l++;
            r--;
            while (l < r && d[l] == d[l - 1]) l++;
            while (l < r && d[r] == d[r + 1]) r--;
        }
    }
}
```

The values are stored in a `long[]`: `Arrays.sort` on primitives uses a quicksort that has a slow worst case on specially made `int[]` arrays, and `long[]` is the simple safe choice in this chapter. The lines are built in 1 `StringBuilder`. Building a `List<List<Integer>>` with up to `3 · 10^4` small lists works, but it is slower and uses far more memory for no gain.

**A third wrong turn: `size_t`.** In C++, `v.size()` returns an unsigned `size_t`. This loop looks harmless:

```cpp
for (size_t i = 0; i < d.size() - 2; i++) {   // d.size() - 2 wraps when n < 2
    ...
}
```

With 1 day, `d.size() - 2` is not `-1`: unsigned numbers cannot be negative, so it wraps to about `1.8 · 10^19`. The loop runs past the end of the vector and reads memory that is not ours. In our tests that crashes. **Lesson: never subtract from `size()` in a loop bound. Write `i + 2 < n` with an `int n`, or cast `(int)d.size()` first.**

**And the bound-first rule.** The order of the 2 tests in a skip loop matters:

```cpp
while (d[l] == d[l - 1] && l < r) l++;   // reads d[l] before checking l < r
while (l < r && d[l] == d[l - 1]) l++;   // checks the bound first: safe
```

`&&` stops at the first false part. In the first line, `d[l]` is read even when `l` is already at `r` or past it; on a long run of equal values at the right end, `l` walks off the end of the array. In the second line, `l < r` is checked first and protects the read.

## Writing The Solution

If the 2 rules and the hand run are clear, the code is short. Sanity checks first:

- Is the array sorted before the loop?
- Is the loop bound `i + 2 < n` with an `int`, never `size() - 2`?
- Does rule 1 compare `d[i]` with `d[i - 1]`, and only when `i > 0`?
- On a hit, are both pointers moved before the skip loops?
- Does each skip loop test `l < r` first?
- Does the first line print the count, and is "no triplet" printed as `0` alone?
- Is the output built in 1 string, not printed line by line?

**About the output size.** The largest test prints about 28,600 lines and about 540 KB. One `cout` per line with `endl` flushes every time and can be slow; build 1 string (C++), 1 `StringBuilder` (Java) or 1 list joined at the end (Python).

**Test it against the brute force.** A stress test is the best way to trust duplicate rules: random lists of 5 to 12 values from `-4` to `4` (tiny ranges give many repeats and zeros), compare this solution with the brute force, and stop at the first difference. Such a loop finds the skip-to-next bug almost at once, since `-1 -1 2`-type triplets are everywhere in small ranges. It finds a missing rule 2 within a few tries. It cannot find the `size_t` bug unless it also makes lists of 1 or 2 values, so include `n = 1` and `n = 2` in the loop.

[[code-tabs]]

The C++, Java and Python code match line for line: sort, rule 1, 3 branches, record, move both, rule 2. The C version uses `qsort` with a comparison that returns `(x > y) - (x < y)` (subtracting 2 values could overflow in general, even if it cannot here), and JavaScript sorts an `Int32Array`, which sorts by value, unlike a plain array's default `sort()` that compares numbers as text and would put `-1` after `-10`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 pointers move toward each other for each fixed value, and the found list grow.

[[visual:three-sum-zero-unique-dry-run]]

With `-3` fixed, `l` moves right 3 times before `-3 1 2` is found. With the first `-1` fixed, `-1 -1 2` and `-1 0 1` are found, and rule 2 skips the second `2` in between. The second `-1` is skipped by rule 1. With `0` and with `1` fixed, every sum is too big.

**Time complexity:** sorting is O(n log n). For each fixed value, `l` and `r` together move at most `n` times, including the skips, so the search is O(n^2). Printing is O(m), and `m` is at most about `n^2` anyway. In total O(n^2): about `8 · 10^6` steps for `n = 4000`, against about `10^10` for the brute force.

**Space complexity:** O(1) extra besides the sorted array and the output.

Interesting observations:

- **"Different values" and "different positions" are different problems.** Counting positions (`count-triplets-below`) never skips; listing values needs exactly 2 skip rules.
- **Duplicates come from 2 places:** the fixed value and the pair. Each place gets 1 rule, and both rules keep the first copy.
- **Sorting gives the output order for free.** A left-to-right `i` and a left-moving `l` produce lines in sorted order.
- **A hit moves both pointers.** With `x` and `y` fixed, `z` is forced, so after a hit there is nothing more to find with this `l` or this `r`.
- **Unsigned arithmetic is a trap in loop bounds.** `size() - 2` is not a small negative number; it is a huge positive one.

How we tested it:

- The brute force, with a set of sorted triplets, checked every small test.
- `n = 1`, `n = 2` and `n = 3` check the tiny cases; `n = 1` catches the `size_t` bound.
- Lists of only zeros, and long runs like `-5 -5 -5 -5 10 10 10 10`, catch missing skips.
- Triplets that use a value twice (`-1 -1 2`, `-4 2 2`, made in large numbers by the "twins" tests) catch skipping to the last copy.
- All-positive and all-negative lists check the empty answer.
- Values at `±10^5` check the extreme inputs.
- 4000 days with few different values, and 3500 to 4000 days with many, catch the O(n^3) loops, and an output of about 30,000 lines checks fast printing.

Common mistakes:

- Printing every hit, with no skipping.
- Skipping when `d[i] == d[i + 1]`, which loses triplets like `-1 -1 2`.
- Moving only 1 pointer after a hit, which can find the same triplet again or loop on equal values.
- Writing the skip loop with the bound second, `d[l] == d[l - 1] && l < r`.
- `size_t` bounds like `d.size() - 2`.
- Forgetting the count line, or printing nothing (instead of `0`) when there is no triplet.

Related problems in this chapter: `count-triplets-below` (the same fix-1-plus-2-pointers loop, counting positions, where skipping is wrong), `four-sum-count-small` (one more fixed element, counting positions with equal runs) and `remove-repeat-tokens` (the same "compare with the previous kept value" idea, used to remove repeats in place).

Interview follow-ups:

- **What if the target is `T` instead of 0?** Use `s = d[i] + d[l] + d[r] - T`; nothing else changes.
- **What if we want the count of position-triplets with sum 0?** Do not skip; on a hit inside a run of equal values, count the run lengths and multiply, like the equal-block counting in `four-sum-count-small`.
- **What if the values must be different too (`x < y < z`)?** Work on the list of distinct values instead.
- **What about 4 values with sum 0, listed once each?** Fix 2 values with rule 1 at both levels, then 2 pointers with rule 2: O(n^3).
- **Can we stop early?** Yes: once `d[i] > 0`, all 3 values are positive and no sum can be 0, so the outer loop may stop. It does not change the O(n^2) bound, but it halves the work on many inputs.

**Revision card:** sort; skip `i` when `d[i] == d[i - 1]`; 2 pointers: `< 0` → `l++`, `> 0` → `r--`, `= 0` → record, `l++`, `r--`, skip equal `l` and `r` with the bound checked first; output comes sorted; O(n^2); `int` loop bounds, never `size() - 2`.

**When an answer must list different values, find where each repeat can come from and give each place a rule that keeps the first copy.**
