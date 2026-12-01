## Problem

**Stall positions `a[1] < a[2] < ... < a[n]` are given. For each visitor at `x` who wants `k` stalls, print the `k` stalls closest to `x` (distance `|p - x|`, a tie goes to the smaller position), in increasing order of position.**

```
Input:
8 3
4 9 15 22 30 41 47 60
20 3
45 2
12 1

Output:
15 22 30
41 47
9
```

From 20, the closest stalls are 22 (2 away), 15 (5 away) and 30 (10 away); 9 is 11 away and just misses. From 45, the closest 2 are 47 and 41. From 12, the stalls 9 and 15 are both 3 away, and the tie goes to the smaller position, 9.

## Understand The Problem

Let's not jump to code. There are 3 rules in the statement, and each one is a place where a solution can go wrong.

- **Closeness is the distance `|p - x|`.** A stall exactly at `x` has distance 0. `x` can be anywhere: on a stall, between stalls, before the first stall or after the last.
- **Ties go to the smaller position.** 2 stalls can be equally far only when they are on opposite sides of `x` (positions are distinct). Then the left one, the smaller position, counts as closer. This makes the answer unique.
- **The output is in increasing order of position,** not in order of closeness. For `x = 20` we print `15 22 30`, even though 22 is the closest.

Here is Sample 1 with the distances from `x = 20`:

| stall | 4 | 9 | 15 | 22 | 30 | 41 | 47 | 60 |
|---|---|---|---|---|---|---|---|---|
| distance from 20 | 16 | 11 | 5 | 2 | 10 | 21 | 27 | 40 |

The 3 smallest distances are 2, 5 and 10: stalls 22, 15 and 30. Look at where they sit in the list: positions 3, 4 and 5 (1-based), **side by side**. That is not luck, and it is the key to the whole problem.

> **Note:** In an interview, ask "what order should the answer be in?" and "how are ties broken?" before you write anything. "The k closest" sounds complete, but without those 2 answers there are many correct-looking outputs, and the judge accepts only 1.

The shape of the solution, before we know it:

```
read n, q, the stalls -> for each (x, k): find which k stalls, fast -> print them in increasing order
```

### Questions about the input

- How many stalls? **From 1 to 10^5.** Positions are distinct and sorted.
- How many visitors? **From 1 to 10^5.**
- How big can `k` be? **From 1 to `n`,** and the total of all `k` is at most 10^5. So the printing alone is at most 10^5 numbers.
- How big is a position? **From 1 to 10^9,** and so is `x`. Differences like `x - a[i]` are below 10^9 in size and fit in an `int`, but we use 64-bit anyway.
- Can `x` be outside all stalls? **Yes,** before the first stall or after the last.
- Can `x` be exactly on a stall? **Yes;** that stall has distance 0 and is always chosen.

### Questions about the output

- How many lines? **1 per visitor.**
- What is on a line? **Exactly `k` positions, increasing, separated by spaces.**
- Is the answer unique? **Yes,** thanks to the tie rule and the fixed order.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few visitors by hand.

**Example 1:** Sample 1: `(20, 3)` → `15 22 30`, `(45, 2)` → `41 47`, `(12, 1)` → `9`.

**Why this example?** The first visitor gets stalls on both sides of `x`: 15 on the left, 22 and 30 on the right, so the window leans right. The second gets 1 on each side. The third has a tie, and the tie rule decides the answer.

**Example 2:** `10 20 30 40 50` with `(5, 2)` → `10 20`, `(100, 3)` → `30 40 50`, `(30, 5)` → all 5.

**Why this example?** Visitors outside the lane: before the first stall, the closest stalls are simply the first `k`; after the last stall, the last `k`. And `k = n` takes everything.

**Example 3:** `1 3 5 7` with `(4, 2)` → `3 5`, `(4, 3)` → `1 3 5`, `(6, 1)` → `5`.

**Why this example?** Ties everywhere. From 4, stalls 3 and 5 are both 1 away, and stalls 1 and 7 are both 3 away; for `k = 3` the tie between 1 and 7 decides the third stall.

Let's start with the first visitor of Example 1 and choose stalls by hand, the way a helper at the desk might: look left and right of 20 and keep taking the nearer stall.

- Nearest on the left of 20 is 15 (5 away), nearest on the right is 22 (2 away). Take 22.
- Left 15 (5) against right 30 (10). Take 15.
- Left 9 (11) against right 30 (10). Take 30. We have 3 stalls: 22, 15, 30.
- Print them in order: `15 22 30`.

This "grow outwards" idea is already good, but let's first write the plainest correct method, and then look for structure.

Observations:

- **The chosen stalls are always neighbours in the list.** Suppose stall `p` is chosen and stall `s` lies between `p` and `x`. Then `s` is strictly closer to `x` than `p` (positions are distinct), so `s` must be chosen too. So the chosen stalls fill a gap-free stretch around `x`: a **window** `a[L..L + k - 1]` for some start `L`.
- **So the answer is 1 number, `L`.** And `L` lies between 0 and `n - k` (0-based), so that the window fits.
- **2 neighbouring windows differ in 1 swap.** The window at `L` has `a[L]` and the window at `L + 1` has `a[L + k]` instead; the other `k - 1` stalls are the same. So "which window is better?" is "which is closer, `a[L]` or `a[L + k]`?".
- **A window comes out already sorted.** Printing `a[L], a[L + 1], ..., a[L + k - 1]` is increasing order for free.

**A wrong turn first.** The window idea suggests a shortcut: find where `x` would go in the list (the first stall at or after `x`) and take `k / 2` stalls on each side of it. Try it on `1 2 3 100 200 300` with `x = 50` and `k = 3`. The first stall at or after 50 is 100, at index 3, so the shortcut starts at index `3 - 1 = 2`: it prints `3 100 200`. **But this gives the wrong answer!** The distances are 47, 48 and 49 for stalls 3, 2 and 1, and 50 for stall 100. The right answer is `1 2 3`, entirely on the left. **Lesson: the window is around `x`, but not centred on it. How far it leans left or right depends on the gaps, so the start must be searched, not guessed.**

**A second wrong turn.** Now compare 2 neighbouring windows with "keep `a[L]` only if it is strictly closer than `a[L + k]`". On Example 1, visitor `(12, 1)`: the window at 1 is `9` and the window at 2 is `15`, both 3 away. The strict test says "9 is not strictly closer, move right", and the answer becomes 15. **But this gives the wrong answer!** The statement says the tie goes to the smaller position, 9. **Lesson: the tie rule of the statement becomes exactly 1 character in the code. "Smaller position wins" means the left stall wins a tie, so the test that keeps the left window must use `<=`.**

### Brute force

The plainest correct method sorts all stalls by closeness for every visitor.

```
for each visitor (x, k):
    sort all stalls by (|p - x|, p)       # distance first, then the smaller position
    take the first k
    sort those k by position and print them
```

It is clearly correct: the sort order is exactly the statement's idea of "closer", ties included, so the first `k` are the `k` closest, and the second sort gives the required output order.

How slow is it? Each visitor sorts `n` stalls, O(n log n). With `n = 5 · 10^4` and `5 · 10^4` visitors that is about `5 · 10^4 · 5 · 10^4 · 16 ≈ 4 · 10^10` comparisons. The C++ version runs far past 20 seconds on our largest tests, against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The stalls are already sorted by position, and the answer is a window. Sorting by distance throws that order away and rebuilds a different one from scratch for every visitor, only to read `k` of them.

### Optimal

We binary search the window start `L` with the course template in its "first true" form.

For a start `L` in `[0, n - k]`, define the test

```
ok(L) = (L == n - k) or (x - a[L] <= a[L + k] - x)
```

It asks: "is the window at `L` at least as good as the window at `L + 1`?" The 2 windows differ only in `a[L]` against `a[L + k]`, and `a[L] < a[L + k]`.

- If `a[L] ≤ x ≤ a[L + k]`, the 2 sides are plain distances: `x - a[L]` is how far the left stall is, `a[L + k] - x` how far the right stall is. `<=` means "the left stall is closer, or tied", and a tie goes to the left (smaller) stall. So `ok(L)` is exactly "keep `a[L]`".
- If both are right of `x` (`x < a[L]`), then `x - a[L]` is negative and `a[L + k] - x` is positive, so `ok(L)` is true. Right: `a[L]` is the nearer of the 2.
- If both are left of `x` (`a[L + k] < x`), then `x - a[L]` is larger than `x - a[L + k]`, which is positive, while `a[L + k] - x` is negative, so `ok(L)` is false. Right: `a[L + k]` is the nearer.

Now the key fact. Write `f(L) = (x - a[L]) - (a[L + k] - x) = 2x - a[L] - a[L + k]`. As `L` grows, both `a[L]` and `a[L + k]` grow, so **`f(L)` strictly decreases**. `ok(L)` is `f(L) <= 0`, so it is false, false, ..., false, true, true, ..., true. It is monotone, and binary search finds the first true `L`.

That first true `L` is the answer. For every `L' < L`, `ok(L')` is false: the window at `L' + 1` is strictly better than the one at `L'`, so moving right improves things all the way up to `L`. For every `L' ≥ L`, `ok(L')` is true: the window at `L'` is at least as good as the one at `L' + 1`, so moving right never helps after `L`. The best window is at `L`.

**See the pattern once.** For the first visitor of Example 1 (`x = 20`, `k = 3`), here is `f(L) = 2x - a[L] - a[L + 3]` for every start that has a window to its right:

| L | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[L] | 4 | 9 | 15 | 22 | 30 |
| a[L + 3] | 22 | 30 | 41 | 47 | 60 |
| f(L) | 14 | 1 | -16 | -29 | -50 |

The values only go down. `f(0) = 14 > 0` says "stall 22 is 14 metres nearer than stall 4 (in the signed sense), so move right"; `f(1) = 1 > 0` says the same about 30 against 9, by 1 metre; `f(2) = -16 ≤ 0` says "15 beats 41, stay". The first `L` with `f(L) ≤ 0` is 2, and the binary search finds it by looking at only 3 of these 5 values. A tie would be a 0 in this row, and `≤ 0` counts it as "stay", which is the smaller-position rule.

```
lo = 0, hi = n - k - 1, ans = n - k
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if x - a[mid] <= a[mid + k] - x: ans = mid, hi = mid - 1
    else: lo = mid + 1
print a[ans], a[ans + 1], ..., a[ans + k - 1]
```

This is the course template in its "first true" form. `L = n - k` has no window to its right, so it is always allowed: it is the default `ans`, and the search only tests starts `0..n - k - 1`. There `mid + k ≤ n - 1`, so `a[mid + k]` always exists. On true we remember `ans = mid` and keep looking left with `hi = mid - 1`; on false, `lo = mid + 1`. When the range runs empty, `ans` is the first true start.

Let's walk Example 1. Indexes are 0-based: `a = 4 9 15 22 30 41 47 60`.

**Visitor `(20, 3)`:** `lo = 0`, `hi = 8 - 3 - 1 = 4`, `ans = 5`.

| lo | hi | ans | mid | a[mid] | a[mid + 3] | x - a[mid] | a[mid + 3] - x | ok? |
|---|---|---|---|---|---|---|---|---|
| 0 | 4 | 5 | 2 | 15 | 41 | 5 | 21 | yes, ans = 2, hi = 1 |
| 0 | 1 | 2 | 0 | 4 | 22 | 16 | 2 | no, lo = 1 |
| 1 | 1 | 2 | 1 | 9 | 30 | 11 | 10 | no, lo = 2 |

`L = ans = 2`, the window `a[2..4] = 15 22 30`. It matches the hand run.

**Visitor `(45, 2)`:** `lo = 0`, `hi = 5`, `ans = 6`.

| lo | hi | ans | mid | a[mid] | a[mid + 2] | x - a[mid] | a[mid + 2] - x | ok? |
|---|---|---|---|---|---|---|---|---|
| 0 | 5 | 6 | 2 | 15 | 30 | 30 | -15 | no, lo = 3 |
| 3 | 5 | 6 | 4 | 30 | 47 | 15 | 2 | no, lo = 5 |
| 5 | 5 | 6 | 5 | 41 | 60 | 4 | 15 | yes, ans = 5, hi = 4 |

`L = 5`, the window `41 47`. The first row shows a negative value: both 15 and 30 are left of 45, and the test correctly says "move right".

**Visitor `(12, 1)`:** `lo = 0`, `hi = 6`, `ans = 7`. `mid = 3`: `12 - 22 = -10 <= 30 - 12 = 18`, yes, `ans = 3`, `hi = 2`. `mid = 1`: `12 - 9 = 3 <= 15 - 12 = 3`, yes (the tie), `ans = 1`, `hi = 0`. `mid = 0`: `12 - 4 = 8 <= 9 - 12 = -3`, no, `lo = 1`. `L = 1`, the window `9`. The `<=` kept the left stall on the tie, as the statement asks.

And Example 2, `(100, 3)` on `10 20 30 40 50`: `hi = 1`, `ans = 2`. `mid = 0`: `100 - 10 = 90 <= 40 - 100 = -60`, no, `lo = 1`. `mid = 1`: `100 - 20 = 80 <= 50 - 100 = -50`, no, `lo = 2`. `L = ans = 2`, the window `30 40 50`, the last 3 stalls. With `(30, 5)`, `hi = 5 - 5 - 1 = -1`, the loop does not run, and `ans = 0` gives all 5 stalls.

You may meet this search written half-open, `hi = n - k` with `while (lo < hi)` and `hi = mid` on true; it gives the same `L`, but this course keeps the closed template everywhere.

> **Note:** Do not take absolute values in the test. `x - a[mid]` and `a[mid + k] - x` are signed on purpose: when both stalls are on the same side of `x`, the signs are what make the test point the right way. Here, with distinct positions, `|x - a[mid]| <= |a[mid + k] - x|` happens to give the same answers, but with repeated positions it breaks the monotone pattern, and the signed form is the one that is easy to prove.

**C++.**

```cpp
// for each visitor (x, k):
int lo = 0, hi = n - k - 1, ans = n - k;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (x - a[mid] <= a[mid + k] - x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int L = ans;
for (int i = L; i < L + k; i++) {
    if (i > L) out += ' ';
    out += to_string(a[i]);
}
out += '\n';
```

`a` is `vector<long long>` and `x` is `long long`, so the subtractions are 64-bit. They would fit in `int` at these limits, but `2x - a[L] - a[L + k]` style arithmetic is exactly where a bigger limit would overflow, so 64-bit is the safe habit.

**Java.**

```java
// for each visitor (x, k):
int lo = 0, hi = n - k - 1, ans = n - k;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (x - a[mid] <= a[mid + k] - x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int L = ans;
for (int i = L; i < L + k; i++) {
    if (i > L) out.append(' ');
    out.append(a[i]);
}
out.append('\n');
```

The same program; `a` is `long[]` and `x` is `long`. The window is printed straight from the array.

**Another O(log n + k) way: grow outwards.** Find `r`, the first stall at or after `x`, with a lower bound, and set `l = r - 1`. Then repeat `k` times: take `a[l]` if it exists and `x - a[l] <= a[r] - x` (or if `r` has run off the end), else take `a[r]`, and move that pointer outwards. At the end the chosen stalls are exactly `a[l + 1..r - 1]`, so print that range. It is the hand run from above, it is just as fast, and its tie rule is the same `<=`. Its trap is the output order: if you print each stall at the moment you take it, the line comes out nearest-first (`22 15 30`), not in increasing position. Print the range at the end instead.

**Complexity boxes.** The brute force is O(n log n) per visitor. Sorting is the O(n log n) box, and it is exactly what we want to avoid repeating. An O(n) per visitor scan (for example, a selection of the `k` nearest) is still up to `10^10` steps at our limits. O(log n) per visitor is a binary search, and here it finds the window start; printing adds O(k), and the total of `k` is at most 10^5. We cannot beat O(k) per visitor, because we must print `k` numbers.

## Writing The Solution

If the window picture and the monotone test are clear, the code is short. Sanity checks first:

- Does the search start with `lo = 0`, `hi = n - k - 1` and `ans = n - k`?
- Is the test `x - a[mid] <= a[mid + k] - x`, signed, with `<=` for the tie rule?
- Is it `ans = mid; hi = mid - 1` on true and `lo = mid + 1` on false, with `while (lo <= hi)`?
- Is the printed range `a[L..L + k - 1]`, in that order, with single spaces?
- Does `k = n` work? Then `hi = -1`, the loop does not run, `ans = 0`, and everything is printed.
- Is the input read fast, and is all output built in 1 string?

**About the input and output size.** The largest tests have 5 · 10^4 stalls and 5 · 10^4 visitors, and one test prints a single line of 10^5 positions. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class, and both collect the output in 1 string. Building a line with many small appends is fine; printing number by number with `System.out.print` is not.

**Test it against the brute force.** A stress loop with random stall lists of length 1 to 10, positions from 1 to 20 (so ties are common), random `x` from 0 to 21 and every `k` from 1 to `n` compares the binary search with "sort by (distance, position)". Ties are the thing to test: with positions spread out over 10^9, a `<` written for `<=` would survive thousands of random tests. Use even spacing (2, 4, 6, ...) and `x` on the odd numbers in between, where every `x` is a tie.

**How many tests per visitor?** The search runs over `n - k + 1` possible starts, so it needs at most about `log2(n - k + 1)` tests: 17 for `n = 10^5` and `k = 1`, and none at all for `k = n`. So a large `k` makes the search cheaper while the printing gets longer, and a small `k` does the opposite. Either way the work per visitor is about `17 + k` steps, and over all visitors the `k` part adds up to at most 10^5, the same as the size of the output we must write anyway.

[[code-tabs]]

The C++ and Java code match step by step: read the stalls, then for each visitor search `L` and print the window. The C version is the same with `scanf` and 1 output buffer sized for the 10^5 printed positions. JavaScript prints `a.slice(lo, lo + k).join(" ")`, which builds the line in 1 step; plain numbers hold positions up to 10^9 exactly.

## Testing / Reflection

Let's run the code on Sample 1. For each visitor we watch the tested window start, the 2 signed gaps it compares, and the window it settles on.

[[visual:haat-window-dry-run]]

Visitor 1 tests starts 2, 0 and 1 and settles on `L = 2`: `15 22 30`. Visitor 2 tests 2, 4 and 5 and settles on `L = 5`: `41 47`. Visitor 3 tests 3, 1 and 0, keeps the left stall on the tie at start 1, and settles on `L = 1`: `9`.

**Time complexity:** O(n) to read the stalls, then O(log n + k) per visitor: O(n + q · log n + total k) in all. At the limits that is about `10^5 + 10^5 · 17 + 10^5 ≈ 2 · 10^6` simple steps, against about `4 · 10^10` comparisons for the sort per visitor.

**Space complexity:** O(n) for the stalls, plus the output.

Interesting observations:

- **The k closest points of a sorted list form a window.** Any point between a chosen point and `x` is closer, so it is chosen too.
- **Neighbouring windows differ by 1 swap.** That turns "compare 2 sets of `k`" into "compare 2 numbers".
- **The test is monotone because `2x - a[L] - a[L + k]` decreases.** That 1 line is the whole proof that binary search is allowed.
- **The tie rule is 1 character.** `<=` keeps the left (smaller) stall; `<` would keep the right one.
- **The answer comes out sorted for free,** because the window is a stretch of a sorted list.

How we tested it:

- The brute force, sorting by (distance, position), checked every small test.
- Evenly spaced stalls with `x` exactly halfway between 2 stalls make ties on almost every visitor and catch `<`.
- Lists like `1 2 3 100 200 300`, and 2 tight clumps far apart, catch a window centred on `x`.
- Every visitor with `k ≥ 2` checks the output order, which catches printing nearest-first.
- Visitors before the first stall, after the last, on a stall, and `k = n` check the ends of the range.
- 5 · 10^4 stalls with 5 · 10^4 visitors catch sorting by distance for every visitor.

Common mistakes:

- `<` instead of `<=` in the test, which breaks the tie rule.
- Printing the stalls in the order they are found, nearest first.
- Guessing the window as `k / 2` stalls on each side of `x`.
- Searching `L` up to `n - 1`, which reads `a[L + k]` past the end.
- Using absolute values, which hides why the test works and breaks with repeated positions.

Related problems in this chapter: `nearest-bus-stop` (the case `k = 1`, where a lower bound and 1 comparison of the 2 neighbours are enough), `kth-of-two-sorted-lists` (another binary search where the tested thing is a split, not a value) and `best-bid-under-budget` (a floor search with the same template).

Interview follow-ups:

- **What if positions can repeat?** The window idea still holds, but the tie rule needs a meaning for equal positions (for example, the earlier index). The signed test `x - a[L] <= a[L + k] - x` with a tie going to the left keeps working.
- **What if the stalls are not sorted?** Then sort once, O(n log n), and answer every visitor as here. For a single visitor, a selection algorithm (quickselect on distance) gives O(n) on average.
- **What if the points are on a plane, not a line?** The window idea fails. A max-heap of size `k` over all points gives O(n log k) per query; a k-d tree helps for many queries.
- **What if stalls open and close between visitors?** A balanced search tree (or a Fenwick tree over compressed positions) with the "grow outwards" walk from the position of `x` answers each visitor in O(k log n).
- **What if the visitor wants every stall within distance `d`?** That is 2 bounds: the first stall at or after `x - d` and the last at or before `x + d`, in O(log n), plus the printing.

**Revision card:** the answer is a window `a[L..L + k - 1]`; first `L` in `[0, n - k]` with `x - a[L] <= a[L + k] - x`; `<=` is the tie rule (smaller position wins); print the window, already sorted; O(log n + k) per visitor.

**When the answer to "the k closest" is a stretch of a sorted list, do not sort by distance: binary search where the stretch starts, comparing only the stall you would drop with the stall you would add.**
