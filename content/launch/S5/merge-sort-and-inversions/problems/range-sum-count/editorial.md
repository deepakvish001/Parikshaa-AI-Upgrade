## Problem

**Given the profits `a[1..n]` of `n` days (some negative) and two limits `L ≤ R`, count the stretches of consecutive days whose total lies between `L` and `R`, both ends included. `n` can be `2 · 10^5`.**

```text
Input          Output
4 1 4          7
3 -1 4 -2
```

The 10 stretches have the totals 3, 2, 6, 4, -1, 3, 1, 4, 2 and -2. Seven of them lie in `[1, 4]`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that change everything are "can a profit be negative?" and "how big is `n`?". The first one kills the easy sliding window, the second one kills the double loop.

Let's break the statement into its **key parts**:

- A stretch is **one or more days in a row**, `l..r`. Empty stretches do not count.
- Its total is a plain sum, and the profits can be **negative**, zero or positive.
- A stretch counts when **`L ≤ total ≤ R`**. Both ends are included: a total exactly equal to `L` counts.
- We print **how many** stretches count, not which ones.
- `n` goes up to **`2 · 10^5`**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long sortCount(vector<long long>& p, int lo, int hi, long long L, long long R) {
    // sort p[lo..hi] with merge sort
    // return the number of pairs i < j inside p[lo..hi] with L <= p[j] - p[i] <= R
}

long long countRangeSums(const vector<long long>& a, long long L, long long R) {
    // build the prefix sums p[0..n], then return sortCount(p, 0, n, L, R)
}
```

We don't know every line yet. But we already know that the answer is a count of **pairs of prefix sums**, and that merge sort will do the counting. The rest of this editorial explains why that works.

### Questions about the input

- Can a profit be negative? **Yes.**
- Can it be zero? **Yes.**
- How big is one profit? **Up to `10^9` in size.**
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That is far past `int`.
- Can `L` be negative? **Yes**, and so can `R`.
- Can `L` equal `R`? **Yes.** Then only totals exactly equal to `L` count.

### Questions about the method

- Do two stretches with the same days count once? **Yes.** A stretch is fixed by its first and last day.
- Do two different stretches with the same total both count? **Yes.** We count stretches, not totals.
- Must we use merge sort? **The statement asks for it**, and it is the tool of this chapter. Other tools exist (a later chapter has one), but none of them is simpler.
- Can we change the array? **Yes.** We sort a copy of the prefix sums, so nothing the caller needs is lost.

### Questions about the output

- How big is the answer? There are `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is **`20000100000`**, past `2147483647`. So the answer needs **64 bits** too.
- What if nothing counts? Print **0**.

> **Note:** Two different things overflow here: the totals (up to `2 · 10^14`) and the count (up to about `2 · 10^10`). Check both before you pick your types. Fixing only one of them still gives wrong answers on the big tests.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, L = 5, R = 5, a = [5]      ->  1
```

**Why this example?** It is the smallest case. One stretch, total 5, exactly on both ends. It reminds us that the ends are included.

```text
n = 6, L = 0, R = 0, a = [0, 0, 0, 0, 0, 0]   ->  21
```

**Why this example?** Every stretch has total 0, so every stretch counts: `6 · 7 / 2 = 21`. This is the shape of the biggest possible answer. With `n = 2 · 10^5` it becomes `20000100000`.

```text
n = 4, L = 10, R = 10, a = [10, -1, -2, 3]    ->  2
```

**Why this example?** The two steady stretches are `[10]` and `[10, -1, -2, 3]`, and **both start on day 1**. A method that forgets stretches starting on the first day prints 0 here. Also, the total goes down and comes back up, which is only possible with negative numbers.

Let's pick the first sample as our main example: `a = [3, -1, 4, -2]`, `L = 1`, `R = 4`. It has negative numbers, it has totals exactly on both ends (1 and 4), it has totals outside the range on both sides (6 and -2), and it is small enough to hold in your head.

Let's write all ten stretches, starting from index 0 as code would see it (day 1 is `a[0]`):

```text
start day 1:  [3] = 3 yes   [3,-1] = 2 yes   [3,-1,4] = 6 no   [3,-1,4,-2] = 4 yes
start day 2:  [-1] = -1 no  [-1,4] = 3 yes   [-1,4,-2] = 1 yes
start day 3:  [4] = 4 yes   [4,-2] = 2 yes
start day 4:  [-2] = -2 no
count = 7
```

Some observations:

- **Every stretch must be counted, but we do not need to list them.** The answer can be `2 · 10^10`; any method that touches each counted stretch once is already too slow.
- **The totals are not monotone.** Because profits can be negative, a longer stretch can have a smaller total. `[3, -1]` is 2 but `[3]` is 3.
- **A total is a difference of two prefix sums.** We know this from the prefix sums chapter. Let's use it.

### Brute force

The first idea follows the statement: for every start day, walk to the right and keep a running total.

```python
count = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if L <= s <= R:
            count += 1
```

The running total `s` means each stretch costs `O(1)`, so the whole thing is **`O(n^2)`**: `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is about `2 · 10^10` steps. At about `10^9` simple steps per second in C++, that is 20 seconds; in Python, hours.

What would be better? Let's look at the complexity boxes we know:

- **`O(n log n)`**: sorting, or a divide and conquer whose levels each cost `O(n)`.
- **`O(n)`**: one pass with `O(1)` work per step, like a sliding window or a hash map.
- **`O(log n)`**: binary search on something sorted.

Let's try the `O(n)` box first. A **sliding window** works for "count stretches with total at most `R`" only when all profits are positive: then growing a window only increases the total, and shrinking it only decreases it, so both ends move one way. Here the profits can be negative. Take `[3, -1, 4]`: the window `[3]` has total 3, adding `-1` makes it smaller, adding `4` makes it bigger. There is no single direction to move, so the window idea breaks.

**Lesson: two pointers over the array need a monotone total. With negative values, look for a different order to walk in.**

A hash map counts stretches with total **exactly** `k` in `O(n)`: for every `p[j]`, look up how many earlier prefix sums equal `p[j] − k`. But our condition is a **range** of totals, `[L, R]`, and the range can hold `10^15` different values. A map cannot answer "how many earlier values lie between two numbers" quickly. So the map idea also breaks.

### Optimal

Let's rewrite the problem with prefix sums. Let

```text
p[0] = 0
p[r] = a[1] + a[2] + ... + a[r]
```

Then the stretch `l..r` has total `p[r] − p[l − 1]`. Write `i = l − 1` and `j = r`. As `l` goes over `1..r`, `i` goes over `0..j − 1`. So:

**The answer is the number of pairs `i < j` (positions in `p`, from 0 to `n`) with `L ≤ p[j] − p[i] ≤ R`.**

For our sample:

```text
a = [3, -1, 4, -2]
p = [0, 3, 2, 6, 4]      (positions 0 to 4)
```

For example the pair `(i, j) = (1, 3)` is `p[3] − p[1] = 6 − 3 = 3`: that is the stretch of days 2 and 3, `[-1, 4]`, total 3. Good.

Look closely at this form. **It is the same shape as an inversion count.** An inversion is a pair `i < j` with `p[i] > p[j]`, that is `p[j] − p[i] < 0`. Here we want `p[j] − p[i]` inside `[L, R]`. Inversions are the special case `L = −∞`, `R = −1`. So the tool from this chapter, counting pairs during merge sort, should work, with a new rule for the cross pairs.

Let's recall why merge sort can count pairs `i < j` at all. `sortCount(p, lo, hi)` cuts `p[lo..hi]` at `mid`. Every pair `i < j` inside the range is one of three kinds:

- both in the left half: the call on the left half counts them (we trust it);
- both in the right half: the call on the right half counts them (we trust it);
- **cross pairs**: `i` in the left half, `j` in the right half. The combine step counts these.

After the two calls return, both halves are **sorted**. Sorting moved values around inside each half, but it never moved a value from one half to the other. Every left value came from a position before every right value. So for cross pairs, "`i < j`" is automatically true for **any** left value and **any** right value. We can count cross pairs by looking at values only, and the values are now sorted. That is the whole trick.

> **Note:** Sorting the original profits `a` would destroy the stretches, because a stretch needs days in a row. We sort the prefix sums instead, and the merge sort tree remembers which side each value came from. That is all the order we need.

Now the new part: **how to count the cross pairs**. Fix one right value `p[j]`. A left value `p[i]` makes a good pair when

```text
L <= p[j] - p[i] <= R
p[j] - R <= p[i] <= p[j] - L
```

So the good left values form a **window of values**, `[p[j] − R, p[j] − L]`. The left half is sorted, so the good left values sit in **one block** of positions. Call the block `p[first..past − 1]`, where

- `first` = the first left position with `p[i] ≥ p[j] − R`,
- `past` = the first left position with `p[i] > p[j] − L`.

The number of good left values is `past − first`.

Now walk `j` through the right half from left to right. The right half is sorted too, so `p[j]` only grows. Then both ends of the window, `p[j] − R` and `p[j] − L`, only grow. So **`first` and `past` only move right**. We never move them back. Over one call, `first` moves at most over the whole left half, `past` too, and `j` over the whole right half. That is `O(hi − lo + 1)` work for the count, the same as the merge.

> **Note:** For inversions we counted inside the merge loop, with one comparison. Here the rule is a window, not a single comparison, so it does not fit inside the merge. We use a **separate pass** before the merge, like the `a[i] > 2 · a[j]` example in the lesson. Count first, then merge.

There is a second way to see the same window, and it is a good check of your understanding. Let `atMost(x)` be the number of pairs with `p[j] − p[i] ≤ x`. Then the pairs with `L ≤ p[j] − p[i] ≤ R` are exactly `atMost(R) − atMost(L − 1)`: all pairs up to `R`, minus those that are too small. For one right value, `atMost(R)` counts the left values `≥ p[j] − R`, which is "everything from `first` on", and `atMost(L − 1)` counts the left values `≥ p[j] − L + 1`, which is "everything from `past` on". The difference is `past − first`. So the two pointers are really two one-sided counts running side by side.

Let's write it in pseudocode:

```text
sortCount(p, lo, hi):
    if lo >= hi: return 0
    mid = (lo + hi) / 2
    total = sortCount(p, lo, mid) + sortCount(p, mid + 1, hi)
    first = lo, past = lo
    for j in mid + 1 .. hi:
        move first right while first <= mid and p[first] <  p[j] - R
        move past  right while past  <= mid and p[past]  <= p[j] - L
        total += past - first
    merge p[lo..mid] and p[mid + 1..hi] (usual merge, shared buffer)
    return total
```

Let's run it by hand on our sample, `p = [0, 3, 2, 6, 4]`, `L = 1`, `R = 4`. The window for a right value `v` is `[v − 4, v − 1]`. Here is the recursion tree of ranges:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

The calls finish from the bottom up. Single positions are base cases and return 0.

```text
sortCount(0..1):  left [0], right [3]
    p[j] = 3: window [-1, 2]: left values 0     -> add 1   (pair p0, p1: days 1..1 = 3)
    merge -> [0, 3]                               returns 1
sortCount(0..2):  left [0, 3], right [2]
    p[j] = 2: window [-2, 1]: left values 0     -> add 1   (pair p0, p2: days 1..2 = 2)
    merge -> [0, 2, 3]                            returns 1 + 1 = 2
sortCount(3..4):  left [6], right [4]
    p[j] = 4: window [0, 3]:  no left value     -> add 0   (pair p3, p4: day 4 = -2)
    merge -> [4, 6]                               returns 0
sortCount(0..4):  left [0, 2, 3], right [4, 6]
    p[j] = 4: window [0, 3]:  left values 0, 2, 3 -> add 3
    p[j] = 6: window [2, 5]:  left values 2, 3    -> add 2
    merge -> [0, 2, 3, 4, 6]                      returns 2 + 0 + 5 = 7
```

The answer is 7, as expected. Let's check the last merge against the real stretches, because the values are sorted and it is easy to lose track. The left values 0, 2, 3 are `p[0]`, `p[2]`, `p[1]`. The right value 4 is `p[4]`. So the three pairs are days 1..4 (total 4), days 3..4 (total 2) and days 2..4 (total 1). The right value 6 is `p[3]`; with `p[2] = 2` it is day 3 (total 4), with `p[1] = 3` it is days 2..3 (total 3). Every one of them is in our list of steady stretches.

Now the stack frames for the first part of the run, so you see the calls going down and the counts coming back up:

```text
sortCount(0..4)    waits for sortCount(0..2)
  sortCount(0..2)    waits for sortCount(0..1)
    sortCount(0..1)    waits for sortCount(0..0)
      sortCount(0..0)    base case, returns 0
    sortCount(0..1)    now waits for sortCount(1..1)
      sortCount(1..1)    base case, returns 0
    sortCount(0..1)    cross pairs 1, merges, returns 1
  sortCount(0..2)    now waits for sortCount(2..2)
    sortCount(2..2)    base case, returns 0
  sortCount(0..2)    cross pairs 1, merges, returns 2
sortCount(0..4)    now waits for sortCount(3..4) ...
```

Let's recap what we have so far:

1. Prefix sums turn "stretches with total in `[L, R]`" into "pairs `i < j` with `p[j] − p[i]` in `[L, R]`".
2. Merge sort splits these pairs into left, right and cross pairs. Trust the calls for the first two kinds.
3. For cross pairs, each right value has a window of good left values, and the window only moves right. Two pointers count all cross pairs of a call in linear time.

Why can the two pointers never need to move back? Here is the short proof. Take two right values in sorted order, `u ≤ v`. Every left value below `u − R` is also below `v − R`, because `u − R ≤ v − R`. So every left value that `first` skipped for `u` must also be skipped for `v`. The same argument works for `past` with `u − L ≤ v − L`. And `past` is never behind `first`: a left value that `first` skips is below `p[j] − R`, which is at most `p[j] − L`, so `past` skips it too. So the window `[first, past)` is always a real block, never of negative size, and the whole pass makes at most `(mid − lo + 1) + (mid − lo + 1) + (hi − mid)` pointer steps.

Let's run the method once more, on the third example: `a = [10, -1, -2, 3]` with `L = R = 10`. The prefix sums are `p = [0, 10, 9, 7, 10]`, and the window for a right value `v` is the single value `[v − 10, v − 10]`.

```text
sortCount(0..1):  left [0], right [10]
    p[j] = 10: window [0, 0]:   left value 0   -> add 1   (days 1..1 = 10)
sortCount(0..2):  left [0, 10], right [9]
    p[j] = 9:  window [-1, -1]: nothing        -> add 0
sortCount(3..4):  left [7], right [10]
    p[j] = 10: window [0, 0]:   nothing        -> add 0
sortCount(0..4):  left [0, 9, 10], right [7, 10]
    p[j] = 7:  window [-3, -3]: nothing        -> add 0   (first = past, both at the value 0)
    p[j] = 10: window [0, 0]:   left value 0   -> add 1   (days 1..4 = 10)
total = 2
```

**Why this example?** Both counted pairs use the left value 0, which is `p[0]`. It shows in one run what the prefix sum of zero days is for. It also shows a window of size 0 where `first` and `past` stand on the same place, which is the normal way for a right value to add nothing.

Why is `p[0]` needed? Without it, the smallest `i` is 1, so `l = i + 1` is at least 2, and **no stretch can start on day 1**. In our third example, `[10, -1, -2, 3]` with `L = R = 10`, both steady stretches start on day 1, and the code without `p[0]` prints 0. **Lesson: the prefix sum of zero days, `p[0] = 0`, is a real value; every stretch that starts on day 1 uses it.**

A wrong turn worth seeing: the learner writes `p[past] < p[j] - L` for the second pointer, copying the first loop.

```python
while past <= mid and p[past] < p[j] - L:
    past += 1
```

Now `past` stops at the first value **equal** to `p[j] − L`, so that value is left out of the window. A left value equal to `p[j] − L` gives `p[j] − p[i] = L` exactly: a stretch whose total is exactly `L`. In our sample the stretch `[-1, 4, -2]` has total 1 = `L`, and this code misses it; it prints 6. **Lesson: for a closed range `[low, high]`, the first pointer skips values `< low` and the second pointer skips values `<= high`. Write both conditions down from the inequality, do not copy one from the other.**

A second wrong turn: keeping the prefix sums in `int`. With 5 days of `10^9` (the second sample), `p` goes `0, 10^9, 2 · 10^9, 3 · 10^9, ...`, and `3 · 10^9` already passes `2147483647`. In `int` it wraps around to `-1294967296`, a negative number. The sorted order is now wrong, the windows are wrong, and the count is wrong. **Lesson: a prefix sum is a total of up to `n` values; its type must hold `n` times the largest value.**

How deep is the recursion? Each call halves the range. `p` has at most `2 · 10^5 + 1` values, so the depth is about `log2(2 · 10^5) ≈ 18`, at most 19 frames. Safe everywhere, no big stack or thread needed.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `p` of size `n + 1`, with `p[0] = 0`? Yes.
- Does the top call cover `0..n` (not `1..n`, not `0..n − 1`)? Yes.
- First pointer: skip while `p[first] < p[j] − R`. Second pointer: skip while `p[past] <= p[j] − L`. Check on `L = R = 3` and a left value 0 with `p[j] = 3`: first stops at 0 (`0 < 0` is false), past moves past it (`0 <= 0`). Window size 1. Correct.
- Do the pointers start at `lo` once per call, and **not** once per `j`? Yes, otherwise the pass becomes quadratic.
- Is the merge a normal merge with one shared buffer, made once? Yes.
- Are `p`, `L`, `R`, the buffer and every count 64-bit? Yes.
- Does `countRangeSums` return the count from the top call, not something left in a global? Yes.

[[code-tabs]]

Notice how short the code is. The real work was in the thinking: one rewrite with prefix sums, one observation about the sorted halves, and one window.

> **Note:** In JavaScript a `Number` is exact up to `2^53`, about `9 · 10^15`. Our prefix sums stay below `2 · 10^14`, `L` and `R` below `10^15`, and the answer below `2.1 · 10^10`, so plain Numbers are exact here. In C++ and Java, use `long long` and `long`.

## Testing / Reflection

Let's watch the code on the first sample. Every right value of every merge shows its window and what it adds; after each merge you see the sorted range.

[[visual:range-sum-dry-run]]

### What is the time complexity?

Each call does three linear things on its range: the window pass (the two pointers and `j` each move at most over their half), the merge, and the copy back. So each level of the recursion tree costs `O(n)`, and there are about `log2 n` levels. The time complexity is **`O(n log n)`**: about `2 · 10^5 · 18 ≈ 3.6 · 10^6` pointer steps, against `2 · 10^10` for the double loop.

Let's put the numbers side by side, so the size of the gap is clear:

```text
n            stretches (double loop)      merge sort steps (about 3 n log2 n)
1000         500500                        about 30000
70000        about 2.45 * 10^9             about 3.4 * 10^6
200000       about 2 * 10^10               about 1.1 * 10^7
```

The double loop grows with the square of `n`; merge sort grows a little faster than `n`. At `n = 7 · 10^4` the double loop is already near the limit in C++, and at `2 · 10^5` it is far over.

### What is the space complexity?

`O(n)`: the array `p`, the shared buffer, and `O(log n)` stack frames.

### Interesting observations

- The problem looks like it is about stretches of days, but after prefix sums it is about **pairs of numbers**. Many "count subarrays" problems turn into "count pairs of prefix sums".
- Merge sort is useful here even though nobody asked for a sorted list. We sort only to make the counting easy; the sorted `p` is thrown away at the end.
- The sorted halves give us two things: cross pairs always have `i < j`, and the good partners of a value form one block. Sorting turned a messy condition into a window.
- Inversion count is the special case `L = −∞`, `R = −1` of this problem (pairs with `p[j] − p[i] < 0`). If you can solve this problem, you can solve inversions too.
- The two pointers move in the same direction as `j`. That is what makes the pass linear. A pointer that resets for every `j` would make it quadratic again.

### Common mistakes

- Forgetting `p[0] = 0`, or starting the top call at 1: stretches from day 1 are lost.
- `<` and `<=` swapped in one of the window loops: totals exactly `L` (or exactly `R`) are lost or wrongly added.
- `int` prefix sums or an `int` count: both overflow on the big tests.
- Resetting `first` and `past` for each `j`: correct, but `O(n^2)` in the worst case.
- Counting inside the merge loop, as for inversions: the merge compares `p[i]` with `p[j]`, but the window needs `p[j] − R` and `p[j] − L`. Do a separate pass.
- Sorting `a` instead of `p`: the stretches are destroyed.
- Trying a sliding window on `a`: it needs positive values, and here they can be negative.

Before trusting the fast solution, compare it with the brute force on many small random arrays: different `n`, negative and positive values, and `L`, `R` chosen as totals of real stretches, so that the ends are hit exactly. Such a **stress test** finds the `<` versus `<=` slip in seconds. Random `L` and `R` would almost never land exactly on a total, and the bug would hide.

### Edge cases our tests check

One day inside and outside the range, `L = R`, all zeros with `L = R = 0` (every stretch counts, up to `20000100000`), ranges of only negative totals, alternating profits, steady stretches that start on day 1, ranges that no total reaches (answer 0), running totals that pass `2147483647`, and arrays of `2 · 10^5` days where the double loop runs out of time.

### Interview follow-ups

- "What if all profits are positive?" Then a sliding window works: count the stretches with total `≤ R`, subtract those with total `≤ L − 1`, each in `O(n)` with two pointers on the days.
- "Count stretches with total exactly `k`?" Use a hash map of prefix sums: `O(n)`. Our method also works with `L = R = k`.
- "Can you do it without recursion?" Yes: bottom-up merge sort. Merge runs of width 1, 2, 4, ... and do the window pass before every merge.
- "What if the array changes and you must answer again and again?" That needs a data structure that counts values in a range as they are added, such as a Fenwick tree over the compressed prefix sums. It is a later chapter; merge sort is the tool when all the data is known at the start.
- "Return one steady stretch, not the count?" During the window pass, when `past − first > 0`, any left value in the window with the current `p[j]` is a steady stretch. Keep the original positions next to the values to report the days.

**Reflection links a new idea to an old one: an inversion is a pair `i < j` where the difference `p[j] − p[i]` is negative, and here we only moved the limits of that difference to `[L, R]`. The merge sort count still works, because sorted halves keep every cross pair in order and turn the condition into a window.**
