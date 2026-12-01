## Problem

**Given `n` daily loads `a[1..n]`, each 0 or more, and a quota `S`, print the length of the longest block of consecutive days whose loads add up to exactly `S`. If no block of at least 1 day adds up to `S`, print `-1`.**

```
Input:
8 4
2 0 3 1 0 0 4 2

Output:
5
```

Days 2 to 6 carry `0 + 3 + 1 + 0 + 0 = 4` kilograms. That is a run of 5 days. Every longer block adds day 1 (load 2) or day 7 (load 4), and its total is no longer 4.

## Understand The Problem

Let's not jump to code. First let's look at what makes this problem different from the other window problems of this chapter.

- **The loads are never negative.** A day adds 0 or more kilograms. This one fact is what makes a sliding window work at all.
- **Zeros are allowed.** A day with load 0 does not change the total, but it does make the block 1 day longer. Since we want the **longest** block, every zero that can be added to a run must be added.
- **The total must be exactly `S`.** Not "at most `S`" and not "at least `S`". A window that is a little under or a little over does not count.
- **The block has at least 1 day.** A block of 0 days has total 0, but it is not a run. This matters when `S = 0`.

Here is Sample 1 with every day numbered, and the best run marked:

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| load | 2 | 0 | 3 | 1 | 0 | 0 | 4 | 2 |
| in the best run | | yes | yes | yes | yes | yes | | |

Notice the shape of the best run: it **starts with a zero and ends with 2 zeros**. The "real" kilograms, 3 and 1, sit in the middle. The block `3 1` alone also adds up to 4, but it is only 2 days long. The zeros at both ends are free days for the bonus, and a correct solution must collect all of them.

> **Note:** In an interview, ask early whether the numbers can be negative and whether they can be 0. "Non-negative" allows a sliding window. "Can be negative" kills it, and you need prefix sums with a hash map instead. "Can be 0" decides whether you shrink on `>` or on `>=`. Each answer changes the code.

The shape of the solution, before we know it:

```
read n, S and a[1..n] -> walk the days once with a window -> print 1 length (or -1)
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is a load? **From 0 to 10^9.** Days with 0 are normal, and long runs of zeros are possible.
- How big is the quota? **From 0 to 2 · 10^14.** It can be 0, and it can be bigger than the total of all days.
- Can 2 different blocks have the same longest length? **Yes.** We only print the length, so it does not matter which one we found.

### Questions about the output

- What do we print? **1 integer: a length from 1 to `n`, or `-1`.**
- When is it `-1`? **When no block of at least 1 day has total exactly `S`.** For example, when `S` is bigger than the total of all days, or when `S = 0` and no day has load 0.
- How big can the totals get? Up to `2 · 10^5 · 10^9 = 2 · 10^14`. An `int` holds only up to `2,147,483,647`, so 3 loads of 10^9 already break it. **The window total and `S` need 64 bits:** `long long` in C++, `long` in Java. The answer itself is a length, at most `2 · 10^5`, so it fits in an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few logs by hand.

**Example 1:** Sample 1, `a = 2 0 3 1 0 0 4 2`, `S = 4` → `5`.

**Why this example?** The best run has a zero at its left end and 2 zeros at its right end. A solution that throws zeros away, at either end, finds a shorter run. It also has a window that must shrink by 3 days in one go (on day 7), which tests that the shrinking is a loop and not a single step.

**Example 2:** Sample 2, `a = 0 0 5 0 0 0`, `S = 0` → `3`.

**Why this example?** A quota of 0 means the run may contain only zero days. The window starts with total 0, and the day with load 5 pushes it over 0, so the window must empty itself completely and start again after day 3. It checks the case where the window has no days left.

**Example 3:** Sample 3, `a = 3 4 2 5`, `S = 10` → `-1`.

**Why this example?** No block hits 10: the totals jump from 9 to 11. The answer `-1` must come out when nothing ever matches, so the starting value of the answer matters.

**Example 4:** `a = 1 2 3 4 5`, `S = 0` → `-1`.

**Why this example?** Every day pushes the total over 0, so the window empties on every day. An empty window has total 0, which equals `S`. If the code records it, it prints 0. But a block of 0 days is not a run, so the answer is `-1`.

Let's start from day 1 and answer Example 1 by hand, the slow way first. For each starting day we add days to the right and note when the total is exactly 4:

- Start at day 1 (load 2): totals 2, 2, 5. Already over 4 at day 3, and loads are never negative, so it can never come back. No run starts here.
- Start at day 2 (load 0): totals 0, 3, 4 (days 2 to 4, length 3), 4 (to day 5, length 4), 4 (to day 6, length 5), 8. Over. Best so far: 5.
- Start at day 3: totals 3, 4 (length 2), 4 (length 3), 4 (length 4), 8. Best stays 5.
- Start at day 4: totals 1, 1, 1, 5. No run.
- Start at day 5: totals 0, 0, 4 (days 5 to 7, length 3), 6. Best stays 5.
- Start at day 6: totals 0, 4 (length 2), 6.
- Start at day 7: totals 4 (length 1), 6.
- Start at day 8: total 2.

The longest run is days 2 to 6, length 5.

Observations:

- **Once a total is over `S`, walking further right never helps.** The loads are 0 or more, so the total can only stay or grow. That is why every walk above stopped at the first total over 4.
- **When the start moves right, the end can only move right too.** The run from day 2 reached day 6. The walks from days 3, 4 and 5 stopped at days 7, 7 and 8: never before the previous stop. So the start and the end of a good block both only go forward.
- **For a fixed end, the best start is the leftmost one that keeps the total at most `S`.** Moving the start left can only add kilograms, and adding a zero day adds length for free. So for each end day we want to push the start as far left as the quota allows.
- **Zeros are the whole difficulty.** Without zeros every block has a different total from its neighbours and there is at most 1 matching block per end day. With zeros, several starts give the same total, and we must keep the leftmost.

**A wrong turn first.** The lesson of this chapter has 2 templates. For the shortest window we shrink **while the condition holds**: `while (total >= S)`. That habit is strong, so let's try it here: grow the window, and while the total is at least `S`, record the window if the total is exactly `S`, then drop the left day. On Example 1, at day 4 the window is days 2 to 4 with total 4: we record length 3, then drop day 2 (load 0, total still 4), record length 2, drop day 3 (total 1). Then days 5 and 6 come in with load 0, and the total stays 1. **But this gives the wrong answer!** It prints 3 (days 5 to 7, found later), not 5. The zero at day 2 was thrown away the moment the total reached 4, and the zeros at days 5 and 6 arrived after the window had already given up the 3. **Lesson: for the longest window, shrink only while the window is broken, which here means the total is over `S`. A total equal to `S` is a good window, and a good window must be allowed to keep growing.**

**A second wrong turn.** With the shrink loop fixed to `while (total > S)`, someone writes `if (total == S) best = max(best, r - l + 1)`. Try Example 4: `a = 1 2 3 4 5`, `S = 0`. On day 1 the total is 1, which is over 0, so day 1 leaves and the window is empty: `l = r + 1` and the total is 0. Now `total == S` is true, and the code records `r - l + 1 = 0`. **But this gives the wrong answer!** It prints 0 instead of `-1`. **Lesson: when the shrink loop is allowed to run until the window is empty, check that the window still has a day before you record it.**

### Brute force

The plain way is the slow hand run above: start a block at every day, walk right, and stop as soon as the total is over `S`.

```
best = -1
for i = 1 .. n:
    total = 0
    for j = i .. n:
        total += a[j]
        if total > S: break
        if total == S: best = max(best, j - i + 1)
print best
```

It is clearly correct: it looks at every block that could possibly add up to `S`, and the `break` only skips blocks whose total is already over `S`, which can never come back down. It uses a 64-bit `total`.

How slow is it? The `break` helps when `S` is small, but not when `S` is large. Take 2 · 10^5 days with loads 0 or 1 and a quota equal to the total of half the days. From almost every start the walk covers about half the log before the total passes `S`. That is about `2 · 10^5 · 10^5 = 2 · 10^10` steps. The C++ version runs for more than 10 seconds on our largest test, against a 1 second limit. It is a fine checker for small tests.

Where is the waste? When the walk from day `i` stops at day `j`, the walk from day `i + 1` goes over days `i + 1` to `j` again, adding the same loads. We already know the total of those days: it is the old total minus `a[i]`. So the next walk does not need to start from scratch.

### Optimal

Keep **1 window** `a[l..r]` and its total `s`. Move `r` from the first day to the last. For each new `r`:

1. **Grow:** add `a[r]` to `s`.
2. **Shrink while broken:** while `s > S`, subtract `a[l]` and move `l` right by 1.
3. **Record:** if `s == S` and the window still holds a day (`l <= r`), compare `r - l + 1` with the best length.

After step 2, `l` is the **leftmost start** whose block up to `r` has total at most `S`. If that total is exactly `S`, this block is the longest block ending at day `r` with total `S`: any start further left gives a total over `S`. So step 3 sees the best candidate for every end day, and the answer is the best of them.

Let's walk Example 1 with 0-based indexes, as in the code. `S = 4`.

| r | a[r] | after adding | shrink | window | total | best |
|---|---|---|---|---|---|---|
| 0 | 2 | 2 | none | 0..0 | 2 | -1 |
| 1 | 0 | 2 | none | 0..1 | 2 | -1 |
| 2 | 3 | 5 | drop a[0] = 2 | 1..2 | 3 | -1 |
| 3 | 1 | 4 | none | 1..3 | 4 | 3 |
| 4 | 0 | 4 | none | 1..4 | 4 | 4 |
| 5 | 0 | 4 | none | 1..5 | 4 | 5 |
| 6 | 4 | 8 | drop 0, 3, 1 | 4..6 | 4 | 5 |
| 7 | 2 | 6 | drop 0, 0, 4 | 7..7 | 2 | 5 |

The answer is 5, the window `1..5`, which is days 2 to 6 in the statement's 1-based numbering. Look at row 6: the total jumped to 8, and the loop dropped 3 days in a row. After that the window `4..6` has total 4 again, but its length 3 does not beat 5. Look at rows 4 and 5: the total stayed 4, and because we shrink only on `> S`, the window kept the zero at index 1 and gained the zeros at indexes 4 and 5.

And Example 2, `a = 0 0 5 0 0 0`, `S = 0`: indexes 0 and 1 give total 0 and lengths 1 and 2. Index 2 brings the total to 5, and the loop drops indexes 0, 1 and 2: the window is empty (`l = 3`, `r = 2`), so nothing is recorded. Then indexes 3, 4 and 5 give lengths 1, 2 and 3. The answer is 3.

> **Note:** The record step needs both checks, `s == S` and `l <= r`. The second one only ever matters when `S = 0`: for `S > 0` an empty window has total 0, which is not `S`. But tests with `S = 0` and no zero day exist exactly to catch the missing check.

**Why is it fast?** Each index enters the window once (when `r` reaches it) and leaves at most once (when `l` passes it). `r` moves `n` times and `l` moves at most `n` times in total, over the whole run. The `while` loop inside the `for` loop looks like it could be `O(n^2)`, but its total work across all days is at most `n`. This is the **amortised** argument from the lesson: count the moves of each pointer over the whole run, not per step.

**C++.**

```cpp
int best = -1, l = 0;
long long s = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S) {
        s -= a[l];
        l++;
    }
    if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
}
```

`s` and `S` are `long long`. The loop condition `s > S` is the "window is broken" test; keeping it inside the `while`, right where `l` moves, is the rule from the lesson. When the window empties, `s` is 0 and `S` is at least 0, so the loop stops by itself: `l` never runs past `r + 1`.

**Java.**

```java
int best = -1, l = 0;
long s = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S) {
        s -= a[l];
        l++;
    }
    if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
}
```

The Java code is the same program. `S` must be read with `nextLong()`, because it goes up to 2 · 10^14, and the loads can be stored in a `long[]` so that `s += a[r]` never mixes types. In Java an `int` that overflows does not crash: it wraps around to a negative number, `s > S` turns false, and the window stops shrinking. Nothing warns you.

**Why is it correct?** Fix an end index `r`. Let `L(r)` be the leftmost start such that `a[L(r)] + ... + a[r] <= S`. Because loads are non-negative, the totals of `a[x..r]` shrink (or stay the same) as `x` moves right, so every start at or after `L(r)` also gives a total at most `S`, and every start before it gives more than `S`. A block ending at `r` with total exactly `S` must start at or after `L(r)`, and the longest such block, if any, starts at `L(r)` itself, because the total of `a[L(r)..r]` is at least as big as any later start's total, and at most `S`. So the longest block ending at `r` exists if and only if the total from `L(r)` is exactly `S`. Next, `L(r)` never moves left as `r` grows, since adding `a[r + 1] >= 0` can only increase every total. The loop keeps `l = L(r)` after the shrink step: it starts from `L(r - 1)` and moves right exactly until the total is at most `S`. With `L(r)` correct for every `r`, the best of all recorded lengths is the answer.

**Why not prefix sums with a hash map?** That method finds the longest block with sum `S` even with negative numbers: store the first index of every prefix sum, and for each `r` look up `prefix[r] - S`. It works here too and costs `O(n)` time, but `O(n)` extra memory and a hash map. With non-negative loads, the window does the same job with `O(1)` memory and no hashing. The window is the tool this chapter teaches, and it is the one to reach for when you see "non-negative".

**Complexity boxes.** The brute force is `O(n^2)`. Could sorting help? No: a block is a set of consecutive days, and sorting destroys the order. Could binary search help? Yes, a little: with a prefix sum array, which is increasing because loads are non-negative, for each `r` we could binary search the leftmost start with total at most `S`. That is `O(n log n)`, a real "better" idea. But the window does the same search in `O(1)` amortised per day, because the answer for `r + 1` starts where the answer for `r` ended. `O(n)` is the best possible, since we must read all `n` loads.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is the shrink condition `s > S`, strictly greater?
- Is the record done **after** the shrink loop, not inside it?
- Does the record check `l <= r`, so that an empty window never counts?
- Does `best` start at `-1`, so that "never matched" prints `-1`?
- Are `s` and `S` 64-bit, and is `S` read as a 64-bit number?
- Is the input read fast? 2 · 10^5 numbers need `ios::sync_with_stdio(false)` in C++ and the `In` class in Java.

**About the input size.** A log of 2 · 10^5 loads of 10 digits each would be about 2.2 MB, over the size our tests allow. So the longest tests use short loads (digits, 0 and 1, mostly zeros), and the tests with loads near 10^9 stop at 8 · 10^4 days. Both kinds still push the totals far past `2^31 - 1`.

**Test it against the brute force.** A stress test is the fastest way to trust a window: random logs with `n` up to 10, loads from 0 to 3 so that zeros and matches are common, `S` from 0 to 8, and the brute force as the judge. Such a loop finds the `>=` shrink within a few tries, because almost every random log has a zero next to a match. It finds the empty-window bug as soon as it tries `S = 0` on a log with no zero. It will not find the `int` overflow, because small loads give small totals; that needs a test with loads of 10^9 on purpose, which is why the hidden tests have one.

**What overflow looks like.** In a test with 3 loads of 10^9 and `S = 3 · 10^9`, the answer is 3. A Java solution with `int s` adds 10^9, then 2 · 10^9, and the third add gives -1294967296: the true value minus `2^32`. That is less than `S`, so the window never shrinks and never matches, and it prints `-1`. The program runs, prints a plausible number and is wrong.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `S` and the loads, run the window, print `best`. The Python version is the same loop; Python integers never overflow, so it needs no special type. The C version uses `long long` and `scanf` with `%lld`. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our totals stay below `2 · 10^14`, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window grow, shrink when its total passes 4, and record the best length each time the total is exactly 4 and the window is longer than before.

[[visual:cane-quota-dry-run]]

The total reaches 4 at index 3 and stays 4 through indexes 4 and 5 while the window grows to 5 days. At index 6 the total 8 pushes 3 days out of the window, and at index 7 the total 6 pushes 3 more. The answer is 5.

**Time complexity:** `O(n)`. `r` moves `n` times, and `l` moves at most `n` times over the whole run, so the inner `while` loop does at most `n` steps in total. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against about `2 · 10^10` for the brute force on a long-walk test.

**Space complexity:** `O(1)` besides the input: 2 indexes, 1 total and the best length. The loads could even be read one at a time if they were not needed again, but the left pointer needs them, so we keep the array.

Interesting observations:

- **Non-negative numbers make the total monotone.** Growing a window never lowers its total, and shrinking never raises it. That is the property every sum window in this chapter stands on.
- **Longest and shortest differ in one character.** Shrink while broken (`> S`) for the longest window; shrink while valid for the shortest. Using the wrong one throws away exactly the zeros at the ends.
- **Exact equals "at most" plus a check.** The window keeps the longest block with total at most `S` for each end, and the answer only uses the ends where that total happens to be exactly `S`.
- **`S = 0` is a real case, not a corner to ignore.** It turns the task into "the longest run of zero days", and it is the only case where the window can be empty when we record.
- **Negative numbers would break all of this.** With a negative load, a total over `S` could come back down, so the `break` and the shrink would both be wrong. Then prefix sums with a hash map are the tool.

How we tested it:

- The brute force, trying every start, checked every small test.
- Logs with zeros on both sides of the only load, and zeros after the match, catch shrinking on `>=`.
- `S = 0` with no zero day, and a single day with a load above 0 and `S = 0`, catch recording an empty window.
- Loads of 10^9 with quotas in the billions catch an `int` total.
- 2 · 10^5 days of 0 and 1 loads with a quota of half the total catch the `O(n^2)` walk from every start.
- Quotas above the total of all days, and logs with no matching block, check the `-1`.
- A log of 2 · 10^5 zero days with `S = 0` checks the largest possible answer, `n`.

Common mistakes:

- Shrinking while `s >= S`, which drops zeros at the left end and cannot collect zeros at the right end.
- Recording inside the shrink loop instead of after it.
- Forgetting `l <= r` and printing 0 instead of `-1` when `S = 0`.
- Starting `best` at 0, which prints 0 when there is no run.
- Keeping `s` or `S` in a 32-bit `int`.
- Shrinking with an `if` instead of a `while`, which removes only 1 day when several must go (as on day 7 of Sample 1).

Related problems in this chapter: `budget-longest-stretch` (the longest window with total at most a budget: the same window without the exact check), `shortest-stretch-reach-target` (the shortest window with total at least a target, where shrinking while valid is right) and `count-subarrays-sum-at-most` (counting all the windows that the same loop builds).

Interview follow-ups:

- **What if loads can be negative?** The window breaks. Use prefix sums: store the first index where each prefix sum appears, and for each `r` look up `prefix[r] - S`. That is `O(n)` time and `O(n)` memory.
- **What if we want the shortest run instead?** Keep the same window but record only after shrinking off the zeros at the left end, or shrink while `s >= S` and record before each removal; zeros now hurt, so we drop them.
- **What if we want the number of runs, not the longest?** Count, for each `r`, how many starts give exactly `S`. That is `atMost(S) - atMost(S - 1)` with 2 windows, or prefix sums with a counting hash map.
- **What if we must also print where the run starts?** Store `l` together with `best` when you record. On ties, decide with the interviewer whether the first or the last run is wanted; recording only on `>` keeps the first.
- **What if the log is a circle, so day `n` is followed by day 1?** Run the window over the log written twice, and never let the window grow past `n` days.

**Revision card:** window `[l, r]`; add `a[r]`; `while (s > S)` drop `a[l]`; if `s == S` and `l <= r`, record `r - l + 1`; start `best` at `-1`; 64-bit `s` and `S`; `O(n)` because each day enters and leaves once.

**When the numbers are non-negative and you want the longest block with a given sum, shrink only while the window is over the target, so every free zero stays inside.**
