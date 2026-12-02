## Problem

**Given the days a student was present (in any order, with repeats) and `k` certificates that each turn 1 missing day into a present day, print the length of the longest run of consecutive present days she can have.**

```
Input:
7 3
3 9 4 7 10 3 14

Output:
8
```

The present days are 3, 4, 7, 9, 10 and 14 (day 3 is written twice). With 3 certificates for days 5, 6 and 8, the days 3 to 10 are all present: a run of 8 days.

## Understand The Problem

Let's not jump to code. This is a review problem, so no chapter title gives the tool away. We read the statement slowly and write down the facts.

- **The register lists present days by number, in no order.** Two teachers sometimes mark the same day, so a day can appear twice. It is still 1 present day.
- **A run is a block of consecutive day numbers, all present.** Days 3, 4, 5 are a run of 3; days 3, 4, 6 are not a run.
- **A certificate turns 1 missing day into a present day.** At most `k` of them can be used, and each one covers exactly 1 day.
- **A certificate can be used on any day,** even a day after the last day in the register.
- **We print 1 number:** the length of the longest run after using at most `k` certificates.

The shape of the solution, before we know it:

```
read n, k and the days -> sort and clean the days -> look at blocks of them cleverly -> print 1 length
```

> **Note:** Before solving, ask "where may the extra days go?". Here they may go anywhere, also after the last present day. That small fact decides whether leftover certificates add to the answer, and it is easy to miss.

### Questions about the input

- How many entries? **From 1 to 2 · 10^5.**
- How big is a day number? **From 1 to 10^9.**
- How big is `k`? **From 0 to 10^9.** With `k = 0` the answer is the longest run that is already there.
- Are the days sorted? **No.**
- Can they repeat? **Yes,** and a repeat adds nothing.

### Questions about the output

- What do we print? **1 integer, a number of days.**
- Can it be 0? **No.** There is at least 1 present day, so the answer is at least `1 + k`.
- How big can it be? At most the number of different present days plus `k`, so about `2 · 10^5 + 10^9`. That fits in an `int`, but it is close enough to the limit that we use 64-bit numbers anyway and stop worrying.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

**Example 1:** Sample 1, days `3 9 4 7 10 3 14`, `k = 3` → `8`.

**Why this example?** It has a repeat, an unsorted register, and several blocks of days that could be joined. The best run (days 3 to 10) joins 5 present days with all 3 certificates, while the block 7 to 14 would need 4 certificates and does not fit.

A word on Example 1's answer. Is there another run of 8? A run of 8 days that contains 5 present days needs exactly 3 certificates, so it must be a block of 5 present days with at most 3 missing days between them. The only blocks of 5 are `3..10` (3 missing) and `4..14` (6 missing). So the run 3 to 10 is the only one, and the answer is unique even though the problem only asks for its length.

**Example 2:** Sample 2, days `5 6 6 8`, `k = 0` → `2`.

**Why this example?** With no certificates the answer is the longest run that already exists: days 5 and 6. Day 6 is written twice; if it counted twice, the run would look like 3 days.

**Example 3:** Sample 3, day `100`, `k = 4` → `5`.

**Why this example?** There is nothing to join, so every certificate goes after the only present day: days 100 to 104. A solution that only counts the days between present days prints 1.

**Example 4:** days `1 2 10`, `k = 5` → `7`.

**Why this example?** Joining days 2 and 10 would need 7 certificates, more than 5. So the best is the block 1, 2, plus 5 certificates for days 3 to 7: a run of 7. The certificates do not have to close a gap to be useful.

Let's start from the first day and work Example 1 by hand. First we clean the register: sorted and each day once, it is `3 4 7 9 10 14`. Between neighbours, the missing days are:

| between | 3 and 4 | 4 and 7 | 7 and 9 | 9 and 10 | 10 and 14 |
|---|---|---|---|---|---|
| missing days | 0 | 2 (5, 6) | 1 (8) | 0 | 3 (11, 12, 13) |

Now a run that starts at present day 3 and ends at present day 10 needs `0 + 2 + 1 + 0 = 3` certificates: allowed. Extending it to day 14 needs 3 more: not allowed. A run from day 4 to day 14 needs `2 + 1 + 0 + 3 = 6`: not allowed. A run from day 7 to day 14 needs `1 + 0 + 3 = 4`: not allowed. The best block is days 3 to 10, which holds 5 present days, and it uses all 3 certificates, so the run is 8 days long.

What if a block does not use every certificate? Take the block 9 to 10 with `k = 3`: it needs 0 certificates, so the 3 spare ones go on days 11, 12 and 13, and the run is 9 to 13, 5 days. **In general a block of present days `d[l..r]` that needs `g ≤ k` certificates gives a run of `(r - l + 1) + g` days inside it, plus `k - g` more days after it, so `(r - l + 1) + k` in all.** The certificates are always all used; the only question is how many present days the run contains.

### Reading the clues

This is a review chapter, so let's say which words point to which tool.

- **"in no order"** and **"consecutive days"**: "consecutive" is about the order of the day numbers, and the input has none. That is the "sort it first" clue. After sorting, neighbours in the list are neighbours in time, and the missing days between them are just `d[i + 1] - d[i] - 1`.
- **"a day can appear twice"**: remove repeats, or a repeated day counts as 2 present days. After a sort that is 1 pass.
- **"longest run"** with **"at most `k`"**: we want the longest block of the sorted list whose cost stays within a budget. The cost of a block only grows when the block grows on either side, because every gap costs at least 0. That is exactly the setting of a **variable sliding window**: grow on the right, shrink from the left while over budget.
- **"`k` up to `10^9`"** and **"days up to `10^9`"**: we cannot walk day by day; we must work on the list of present days.

What does the window keep? For a block `d[l..r]`, the span from `d[l]` to `d[r]` has `d[r] - d[l] + 1` days, and `r - l + 1` of them are present. So

```
missing(l, r) = (d[r] - d[l]) - (r - l)
```

days need certificates. On Example 1 with `l = 0` (day 3) and `r = 4` (day 10): `(10 - 3) - (4 - 0) = 3`. That matches the table.

Observations:

- **The answer is `k` plus the largest block with `missing ≤ k`.** Leftover certificates are never wasted, because they can go after the last day.
- **Missing days only grow when the block grows.** Adding a day on the right adds a gap that is at least 0. Removing a day on the left removes a gap that is at least 0.
- **So if a block is over budget, every larger block that contains it is too.** That is the property that lets the left end move only forward.
- **Repeats break the formula.** With repeats, `r - l` is too big, and `missing` can even become negative.

**A wrong turn first.** It is natural to measure a run by its span and stop there: the longest `d[r] - d[l] + 1` with `missing ≤ k`. On Sample 3 the only block is day 100, its span is 1, and the answer printed is 1. **But this gives the wrong answer!** The answer is 5: the 4 certificates go on days 101 to 104. **Lesson: when a budget is "at most `k`", ask what happens to the part you did not spend. Here it still lengthens the run.**

**A second wrong turn.** Someone shrinks the window while its span `d[r] - d[l]` is more than `k`, as if every day of the span cost a certificate. On Example 1 the block 3 to 10 has span 7, more than 3, so it is rejected; the best accepted block is then 7, 9, 10 (span 3), and the answer printed is `3 + 3 = 6`. **But this gives the wrong answer!** Present days are free; only the missing days cost a certificate. **Lesson: write the cost of a window as a formula and check it on 1 block by hand before coding the loop.**

### Brute force

Try every block of the sorted, repeat-free days.

```
sort the days and remove repeats -> d[0..m-1]
best = 0
for l = 0 .. m - 1:
    r = l, used = 0
    while r + 1 < m and used + (d[r + 1] - d[r] - 1) <= k:
        used += d[r + 1] - d[r] - 1
        r += 1
    best = max(best, r - l + 1)
print best + k
```

It is correct: for each first day it extends the block as far as the budget allows, which is the largest block starting there, and the best over all starts is the best block.

How slow is it? When `k` is large, every walk goes to the end of the list, so it does about `m^2 / 2` steps. For `m = 2 · 10^5` that is `2 · 10^10`. In our largest test with `1.45 · 10^5` different days and `k = 10^9`, the C++ version of this loop took more than 5 seconds, against a limit of 1 second.

An even plainer idea walks the calendar: for every present day, step forward day by day, spend a certificate on each missing day, and stop when they run out. With a hash set of present days each step is O(1), but a run can be up to `10^9 + 2 · 10^5` days long, so a single walk can take `10^9` steps. Working on the list of present days instead of on the calendar is what makes the sizes manageable: we jump over a whole gap in 1 subtraction.

Where is the waste? After the walk from `l` stops at `r`, the walk from `l + 1` starts again from `l + 1` and walks over `l + 2, ..., r` once more. But we already know that the block `l + 1 .. r` fits, because it is inside `l .. r`. So the next walk could start at `r` instead. That is the sliding window.

### Optimal

Keep a window `d[l..r]` with `missing(l, r) ≤ k`. Move `r` from left to right. After adding `d[r]`, while the window is over budget, move `l` to the right. Then the window is the largest valid block ending at `r`, and `r - l + 1` is a candidate.

```
l = 0, best = 0
for r = 0 .. m - 1:
    while (d[r] - d[l]) - (r - l) > k: l += 1
    best = max(best, r - l + 1)
print best + k
```

Let's walk Example 1: `d = 3 4 7 9 10 14`, `k = 3`.

| `r` | `d[r]` | `l` after shrinking | `missing(l, r)` | window size | `best` |
|---|---|---|---|---|---|
| 0 | 3 | 0 | 0 | 1 | 1 |
| 1 | 4 | 0 | 0 | 2 | 2 |
| 2 | 7 | 0 | 2 | 3 | 3 |
| 3 | 9 | 0 | 3 | 4 | 4 |
| 4 | 10 | 0 | 3 | 5 | 5 |
| 5 | 14 | 3 | 3 | 3 | 5 |

At `r = 5`, the window `3..14` misses 6 days, so `l` moves: `4..14` misses 6, `7..14` misses 4, `9..14` misses 3. Now it fits, with size 3. The best size is 5, so we print `5 + 3 = 8`.

Sample 2, `d = 5 6 8`, `k = 0`: the window `5, 6` fits (0 missing), then adding 8 makes `5..8` miss 1 day, so `l` moves to 6, and `6..8` still misses 1, so `l` moves to 8. The best size is 2: we print `2 + 0 = 2`.

Example 4, `d = 1 2 10`, `k = 5`: `1, 2` fits, then `1..10` misses 7 and `2..10` misses 7, so `l` moves to 10. The best size is 2: we print `2 + 5 = 7`.

> **Note:** The shrinking `while` can run many times in 1 step, but `l` only moves forward and never passes `r`. Over the whole loop it moves at most `m` times, so the 2 loops together do O(m) work, not O(m^2).

**C++.**

```cpp
sort(d.begin(), d.end());
d.erase(unique(d.begin(), d.end()), d.end());
long long best = 0;
long long l = 0;
for (long long r = 0; r < (long long)d.size(); r++) {
    while ((d[r] - d[l]) - (r - l) > k) {
        l++;
    }
    best = max(best, r - l + 1);
}
cout << best + k << '\n';
```

The indexes are `long long` so that `(d[r] - d[l]) - (r - l)` is 1 type all the way through. `l` never passes `r`, because a window of 1 day misses 0 days, which always fits.

**Java.**

```java
Arrays.sort(t);
int m = 0;
long[] d = new long[n];
for (int i = 0; i < n; i++)
    if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
long best = 0;
int l = 0;
for (int r = 0; r < m; r++) {
    while ((d[r] - d[l]) - (r - l) > k) {
        l++;
    }
    best = Math.max(best, r - l + 1);
}
System.out.println(best + k);
```

Java has no `unique`, so we copy each new value once into `d`, which works because equal values sit next to each other after the sort. `d[r] - d[l]` is a `long`, and `r - l` is an `int` that Java widens to `long` before subtracting.

**Why is it correct?** For each `r`, let `L(r)` be the smallest `l` with `missing(l, r) ≤ k`. Because `missing` grows when `l` moves left, every `l` from `L(r)` to `r` fits and every smaller `l` does not, so the largest valid block ending at `r` is `L(r)..r`. And `L(r)` never decreases as `r` grows, because a block that is over budget stays over budget when it grows on the right. So the left pointer only has to move forward, and after the `while` it is exactly `L(r)`. The best block over all `r` is found, and the answer is its size plus `k`.

**Another way: binary search for the left end.** Let `miss[i] = d[i] - d[0] - i`, the missing days from the first present day up to `d[i]`. It never goes down, and the missing days of a block are `miss[r] - miss[l]`. So for each `r` you could binary search the smallest `l` with `miss[r] - miss[l] ≤ k`. That is O(m log m), also fast enough. On Example 1, `miss = 0 0 2 3 3 6`; for `r = 5` we need `miss[l] ≥ 6 - 3 = 3`, and the first such `l` is 3, the same as the window found. The window is simpler and does not need the extra array, but it is good to see that the 2 tools from this module, binary search and 2 pointers, can both answer "the farthest left end that still fits".

**Complexity boxes.** The brute force is O(m^2). The input is unsorted and "consecutive" needs order, so O(n log n) for sorting is the natural floor here. After sorting, the window is O(m). A hash set could find the runs that already exist in O(n), as in the chapter on hash sets, but joining runs with a budget needs the order of the gaps, so sorting is the right tool.

## Writing The Solution

Sanity checks first:

- Are the days sorted, and are the repeats removed?
- Is the cost of a window `(d[r] - d[l]) - (r - l)`, the missing days, not the span?
- Does the `while` shrink only while the cost is **more than** `k`?
- Is `k` added to the best size at the end?
- Are the numbers 64-bit, so nothing near `10^9 + 2 · 10^5` can overflow?

**About sorting in JavaScript.** `array.sort()` without a compare function sorts numbers as strings, so `10` comes before `9`. Use a typed array (`Float64Array` sorts by value) or pass `(a, b) => a - b`. It is a classic slip, and here it would give silent wrong answers.

**About types.** Every value here fits in a 32-bit `int`: days are at most `10^9`, the missing count of a block is at most `10^9`, and the answer is at most `10^9 + 2 · 10^5`, which is below `2,147,483,647`. But `best + k` already reaches about half of that limit, and a later change to the limits, such as `k` up to `2 · 10^9`, would break it silently. Using `long long` and `long` costs nothing here, so we use them.

**Test it against the brute force.** A stress test with up to 10 days from 1 to 20 and `k` from 0 to 4 runs the brute force in no time. It finds the span-only mistake at once (almost every case has leftover certificates) and the repeat mistake within a few tries. For the span-as-cost mistake, any block with a present day inside it shows the difference.

[[code-tabs]]

The 5 programs do the same thing: sort, remove repeats, then 1 pass with 2 pointers. C++ uses `sort` and `unique`; Java and C copy each new value once; Python uses `sorted(set(...))`; JavaScript sorts a `Float64Array`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window of present days grow on the right and shrink on the left, and the best size so far.

[[visual:sick-leave-streak-dry-run]]

The window grows to `3..10` with 5 present days and 3 missing ones. Day 14 makes it miss 6, so the left end moves 3 times. The best stays 5, and `5 + 3 = 8` is printed.

**Time complexity:** O(n log n) for sorting and removing repeats, then O(m) for the window, because each pointer moves at most `m` times. For `n = 2 · 10^5` that is a few million steps.

**Space complexity:** O(n) for the sorted days.

Interesting observations:

- **"Consecutive" in an unsorted input means sort first.** Once sorted, a gap is 1 subtraction.
- **Sorting turns 2 cleaning jobs into 1.** After the sort, repeats sit side by side and gaps are differences of neighbours, so removing repeats and measuring gaps both become single passes over the same array.
- **The cost of a block is its missing days.** `(d[r] - d[l]) - (r - l)` counts them without looking inside the block.
- **A budget that can be spent outside the window adds to every window.** So the answer is "largest window plus `k`", and the window search only needs to find the largest block.
- **With `k = 0` this is the longest run that already exists.** That is the classic hash-set problem from earlier in the course; sorting plus a window solves it too, and the budget is the only new part.
- **The window works because the cost is monotone.** Every gap is at least 0, so a block over budget never becomes valid by growing.

How we tested it:

- The brute force checked every small test, trying every first day.
- Sample 3 and many hidden tests leave certificates unspent, which catches printing the span only.
- Registers where most days are written 2 or 3 times catch keeping the repeats.
- Blocks with present days inside them catch using the span as the cost.
- `k = 0` tests check that the answer is the longest run that already exists.
- Runs of consecutive days with small gaps make many windows of medium size.
- `1.45 · 10^5` different days with `k = 10^9` make every walk of the brute force reach the end, which is far too slow.
- Days near `10^9` and `k = 10^9` give the largest answers.

Common mistakes:

- Forgetting to add the leftover certificates.
- Keeping repeated days.
- Using the span `d[r] - d[l]` as the cost instead of the missing days.
- Shrinking with `>=` instead of `>`, which wastes the last certificate.
- Sorting numbers as strings in JavaScript.

Edge cases tested: 1 present day; every day the same; `k = 0`; `k` larger than every gap together, so all days join; days given backwards; gaps exactly equal to the budget; and the largest day numbers.

Related problems in this chapter: `kth-free-locker` (sorted distinct numbers and missing numbers counted the same way), `trim-k-outliers` (sort, then look at windows of neighbours) and `stretches-averaging-target` (stretches again, but in an array whose order is fixed).

Interview follow-ups:

- **What if the run must stay inside the term, days 1 to `D`?** Spare certificates can then go before the block (down to day 1) or after it (up to day `D`), but the run cannot be longer than the term, so a block gives `min(size + k, D)`. The window search itself does not change.
- **What if each missing day has a different cost, like 2 certificates for a Saturday?** The cost of a window becomes a sum over its gaps, still monotone; keep a running sum of gap costs instead of the formula, and the same window works.
- **What if there are 2 kinds of certificates, medical ones for any day and sports ones only for Saturdays?** The cost of a window is now 2 numbers, missing Saturdays and other missing days, and a Saturday can use either kind. The window still works if you check, for each window, that the other days fit in the medical ones and the rest fit in what is left; both counts only grow as the window grows.
- **What if you must also print where the run starts?** Store `d[l]` whenever `best` improves; the run starts at `d[l]` and the leftover days go after `d[r]`.
- **What if the days arrive one at a time and you must answer after each?** Sorting is no longer possible up front. Keep the days in an ordered structure and recompute around the new day, or answer offline after sorting all days with their arrival times.

**Revision card:** sort, remove repeats; the window `d[l..r]` misses `(d[r] - d[l]) - (r - l)` days; grow `r`, shrink `l` while that is more than `k`; answer = largest window size + `k`; O(n log n).

**When a run of consecutive values must be built from unsorted data with a budget for the holes, sort and clean the data, measure each block by its holes, and let a sliding window find the largest block the budget can pay for.**
