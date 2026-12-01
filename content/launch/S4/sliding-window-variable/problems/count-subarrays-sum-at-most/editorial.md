## Problem

**Given the rain of `n` days, `r[1..n]` (never negative), and a limit `S`, count the stretches of days in a row whose total rain is at most `S`.**

```
Input:
6 5
2 1 3 0 4 1

Output:
13
```

All 6 single days are dry, since each has at most 5 mm. The 5 pairs total 3, 4, 3, 4 and 5, all at most 5. Of the 4 triples, `1 + 3 + 0 = 4` and `0 + 4 + 1 = 5` are dry, while `2 + 1 + 3 = 6` and `3 + 0 + 4 = 7` are not. Every longer stretch contains one of those wet triples. So the count is `6 + 5 + 2 = 13`.

## Understand The Problem

Let's not jump to code. Let's first be exact about what we count and what can go wrong.

A **stretch** is a pair `(l, r)` with `l ≤ r`: the days `l` to `r`, all of them, no gaps. With `n` days there are `n · (n + 1) / 2` stretches. We count the ones whose **total is at most `S`**. "At most" includes "equal": a total of exactly `S` is dry. That is the opposite of the product problem in this chapter, where equal to `K` lost, so read the word carefully every time.

The facts that decide the method:

- **Rain is never negative.** Adding a day to a stretch adds 0 or more, so the total goes up or stays the same. Removing a day lowers it or keeps it.
- **So the rule is monotone.** If the stretch `l..r` is too wet, every stretch that contains it is too wet. If `l..r` is dry, every stretch inside it is dry.
- **Days with 0 rain are allowed,** and they matter: a long row of 0s makes a huge number of dry stretches.
- **The numbers are big.** One day can have `10^9` mm and `S` can be `10^14`. A total of 3 days of `10^9` is already more than an `int` holds. And with `10^5` days of 0, all `5000050000` stretches are dry, which also needs 64 bits.

The shape of the solution, before we know it:

```
read r, S -> for each last day, find how many dry stretches end there -> add them up -> print
```

> **Note:** The window method needs "growing never helps". With sums, that is true only when no value is negative. When you see a sum window, check the input range for negative numbers first; if they are allowed, the window's total can fall as it grows, and the method breaks.

### Questions about the input

- How many days? **From 1 to 10^5.**
- How much rain per day? **From 0 to 10^9.** Zero is allowed, negative is not.
- How big is `S`? **From 0 to 10^14.** It needs a 64-bit type even to read.
- Can `S` be 0? **Yes.** Then only stretches made entirely of 0-rain days are dry.

### Questions about the output

- Can the answer be 0? **Yes,** when every single day already has more than `S`.
- How big can it be? **Up to `5000050000`,** when every stretch is dry.
- Is there one right answer? **Yes,** it is a count.

Short questions, but each one changes the code: 64-bit `S`, total and count, `<=` in the rule, and attention to zeros.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few cases by hand.

**Example 1:** `S = 5`, rain `2 1 3 0 4 1` → `13`.

**Why this example?** The window has to shrink twice, and the second time by 2 days at once. It has a 0, and a stretch whose total is exactly `S` (`0 + 4 + 1 = 5`). Small enough to do on paper.

**Example 2:** `S = 0`, rain `0 0 0 0` → `10`.

**Why this example?** Every stretch totals 0, and `0 ≤ 0`, so all `4 · 5 / 2 = 10` stretches count. It shows "at most" includes equality, and it is the tiny version of the test that makes the count huge.

**Example 3:** `S = 4`, rain `5 1 2 6 3` → `4`.

**Why this example?** Some single days are already too wet. At such a day the window must become empty, and the number of dry stretches ending there is 0. A careless count goes wrong exactly there.

Let's start from index 0 on Example 1 (0-based) and fix the **last day** of the stretch:

- Last day 0 (rain 2): `2`. 1 dry stretch.
- Last day 1 (rain 1): `1`, `2 1` = 3. 2 dry.
- Last day 2 (rain 3): `3`, `1 3` = 4, `2 1 3` = 6. 2 dry.
- Last day 3 (rain 0): `0`, `3 0` = 3, `1 3 0` = 4, `2 1 3 0` = 6. 3 dry.
- Last day 4 (rain 4): `4`, `0 4` = 4, `3 0 4` = 7. 2 dry.
- Last day 5 (rain 1): `1`, `4 1` = 5, `0 4 1` = 5, `3 0 4 1` = 8. 3 dry.

`1 + 2 + 2 + 3 + 2 + 3 = 13`. Correct.

For a fixed last day, the dry stretches are always the **shortest ones**, and they form one run of starts: from some `left` up to the last day itself. Once a start makes the stretch too wet, every earlier start is too wet as well. So the number of dry stretches ending at `right` is `right - left + 1`.

Observations:

- **For each last day, the dry starts are one range `left..right`.**
- **`left` never moves backward** when the last day moves forward, because a stretch that was too wet stays too wet with one more day added.
- **We count stretches by their last day,** so each stretch is counted exactly once.
- **The window can become empty.** When one day alone is above `S`, `left` moves past `right`, and the count for that day is 0.

### Brute force

The plain way tries every start and adds days forward.

```
count = 0
for l = 0 to n - 1:
    total = 0
    for j = l to n - 1:
        total = total + r[j]
        if total > S: break      // every longer stretch from l is too wet
        count = count + 1
print count
```

It is clearly correct: for each start, it counts the dry stretches until the first wet one, and the `break` is safe because the total never goes down.

How slow is it? If the totals pass `S` quickly, each start stops after a few days. But in a long dry spell, with all 0s and `S ≥ 0`, nothing ever passes `S`, and each start walks to the last day. That is `n · (n + 1) / 2` steps, about **`5 · 10^9`** for `n = 10^5`. With roughly `10^9` simple steps per second, that is several seconds against a 1-second limit. Our tests include `10^5` days of 0. On small tests the brute force is our checker, `brute.py`.

> **Note:** For counting problems, the input with the **largest answer** is often the one that kills a brute force, because a brute force that touches each counted item once does at least "answer" steps. Here the largest answer is about `5 · 10^9`, so any method that counts stretches one by one is too slow.

### Optimal

The answer can be `5 · 10^9`, so we must count many stretches in one step. The window from the lesson does that.

Keep `left`, the window `r[left..right]`, and its `total`. For each `right`:

1. **Grow:** `total += r[right]`.
2. **Shrink while too wet:** while `total > S`, do `total -= r[left]` and `left++`.
3. **Count:** add `right - left + 1`, the number of dry stretches that end at `right`.

Does the shrink loop need a guard like `left <= right`? Here, no. If `left` passes `right`, the window is empty and its total is 0, and `0 ≤ S` because `S ≥ 0`. So the loop always stops by then. With `left = right + 1`, step 3 adds `right - (right + 1) + 1 = 0`. That is exactly the count for a day that is too wet alone.

Let's walk Example 1. `S = 5`, `left = 0`, `total = 0`, `count = 0`.

- `right = 0`: `total = 2`. Add 1. `count = 1`.
- `right = 1`: `total = 3`. Add 2. `count = 3`.
- `right = 2`: `total = 6 > 5`. Remove day 0 (2): `total = 4`, `left = 1`. Add 2. `count = 5`.
- `right = 3`: `total = 4`. Add 3. `count = 8`.
- `right = 4`: `total = 8 > 5`. Remove day 1 (1): 7, `left = 2`. Still above 5. Remove day 2 (3): 4, `left = 3`. Add 2. `count = 10`.
- `right = 5`: `total = 5`, not above 5. Add 3. `count = 13`.

We print 13. The amounts 1, 2, 2, 3, 2, 3 match the hand count. Notice `right = 5`: the total is exactly 5 and we keep it, because the shrink condition is `total > S`, the exact opposite of "dry" (`total <= S`).

Example 3 shows the empty window. `S = 4`, rain `5 1 2 6 3`. At `right = 0`, `total = 5 > 4`, remove day 0, `total = 0`, `left = 1`. Add `0 - 1 + 1 = 0`. At `right = 1` and `right = 2` the window is `1` and `1 2`: add 1 and 2. At `right = 3`, `total = 9`; remove the 1, the 2 and the 6 itself; `left = 4`, add 0. At `right = 4`: window `3`, add 1. Total `0 + 1 + 2 + 0 + 1 = 4`. Correct.

**Why is it correct?** After the shrink, `left` is the smallest start with a dry stretch `left..right`. Any start before it was removed because some stretch from it, ending at or before `right`, was too wet, and adding days never makes a stretch drier. Every start from `left` to `right` gives a stretch inside the window, whose total is at most the window total, so it is dry. So exactly `right - left + 1` dry stretches end at `right`, and summing over all `right` counts each dry stretch once, by its last day.

**Why is it O(n)?** Each run of the shrink loop moves `left` by 1, and `left` only goes from 0 to `n`. So, over the whole program, the shrink loop runs at most `n` times. Each day is added once and removed at most once: about `2n` steps.

Now the tempting wrong turns.

The first is counting **only the window itself**. After the shrink, it feels natural to say "I found a dry window, count 1". On Example 1 that gives 6, one per day. **But this gives the wrong answer!** The window `1 3 0` at `right = 3` is not the only dry stretch ending there: the shorter `3 0`, and `0` alone, are dry too. The window is the **longest** dry stretch ending at `right`; every shorter one ending at `right` is also dry, and there are `right - left + 1` of them in all. The lesson: in a counting window, you add the window's length, not 1.

The second wrong turn is the **order of the steps**: adding `right - left + 1` before the shrink. On Example 1 at `right = 2`, the window is still `2 1 3` with total 6, and this order adds 3 instead of 2, counting the wet stretch `2 1 3`. The fix is simple: shrink first, then count. The window must be valid when you read its length.

The third is the **types**. In Java or C++, an `int` count is fine on random tests, and fails only when the answer passes `2147483647`. A row of `10^5` days of 0 gives `5000050000`. An `int` total fails too: three days of `10^9` make `3 · 10^9`. Use `long long` / `long` for `S`, `total` and `count`.

> **Note:** If you swap `total > S` for `total >= S` in the shrink loop, you get "total strictly below `S`". That is the same program with one character changed, and it shows the at-most trick from the lesson: the count of stretches with total **exactly** `S` is `atMost(S) - atMost(S - 1)` (when `S ≥ 1`), since all values are whole numbers.

**C++: the counting window in `long long`.**

```cpp
int left = 0;
long long total = 0, count = 0;
for (int right = 0; right < n; right++) {
    total += r[right];
    while (total > S) {
        total -= r[left];
        left++;
    }
    count += right - left + 1;
}
cout << count << "\n";
```

**Java: the same with `long`.**

```java
int left = 0;
long total = 0, count = 0;
for (int right = 0; right < n; right++) {
    total += r[right];
    while (total > S) {
        total -= r[left];
        left++;
    }
    count += right - left + 1;
}
System.out.println(count);
```

`S` must be read as a 64-bit number too: `in.nextLong()` in Java, `long long S` in C++. Reading `10^14` into an `int` already gives a wrong value before any window moves.

## Writing The Solution

If the walk is clear, the code is short. Sanity checks first:

- Is the shrink condition `total > S`, so a total of exactly `S` stays?
- Is the count added **after** the shrink?
- Is it `right - left + 1`, not 1?
- Are `S`, `total` and `count` all 64-bit?
- Does an empty window work (a day above `S` adds 0)?

[[code-tabs]]

All 5 programs grow the window by one day, drop days from the left while the total is above `S`, and add the number of dry stretches ending at `right`. C, C++ and Java use 64-bit integers for `S`, the total and the count. In JavaScript, totals stay below about `10^14` and the count below `5 · 10^9`, both exact in a `Number` (exact up to `2^53`). Java reads with the `In` reader, which handles 10^5 numbers quickly.

## Testing / Reflection

Let's run the code on Example 1 and watch the window shrink and the count grow.

[[visual:dry-window-dry-run]]

The window grows to `2 1 3`, which totals 6, so the 2 leaves. It grows to `1 3 0 4`, which totals 8, so the 1 and the 3 leave. The amounts added are 1, 2, 2, 3, 2 and 3, and the count ends at 13.

**Time complexity:** O(n). The right end moves `n` times and `left` moves at most `n` times in total, so the work is about `2n` steps. For `n = 10^5` that is `2 · 10^5` steps, against about `5 · 10^9` for the brute force on a dry spell of zeros.

**Space complexity:** O(1) beyond the input.

Interesting observations:

- **Counting by the last day turns a quadratic answer into a linear method.** We never list stretches; we add how many end at each day.
- **The empty window needs no guard here,** because an empty total is 0 and `S ≥ 0`. In the product problem it does need one, since the empty product 1 can fail `< K`.
- **`>` in the shrink means `≤` in the rule.** The shrink condition is always the negation of "valid".
- **Zeros are the stress test.** They keep windows long, the answer large and the brute force slow.
- **Negative values would break everything.** With a negative day, a longer stretch can be drier, and `left` might need to move back.

How we tested it:

- The brute force, adding forward from every start, checked every small test.
- Stretches with a total of exactly `S` check that `<=` is used.
- Single days above `S` check the empty window.
- `10^5` days of 0 make the count `5000050000` and catch an `int` count; the same test makes the brute force do about `5 · 10^9` steps.
- Days of `10^9` with `S` up to `10^14` check 64-bit totals.
- Samples where the window is too wet before the shrink catch counting before shrinking; almost any test catches adding 1 per day.

Common mistakes:

- Adding 1 for each day instead of `right - left + 1`.
- Adding before the shrink.
- `total >= S` in the shrink, which drops stretches of exactly `S`.
- An `int` count, an `int` total, or reading `S` as an `int`.
- Restarting the sum from every start, O(n^2) on long dry spells.
- Using this window when values can be negative.

Related problems in this chapter: `count-subarrays-product-below` (the same counting skeleton with a product and a strict limit), `budget-longest-stretch` (the same window, but the longest stretch instead of a count), and `shortest-stretch-reach-target` (the shortest stretch whose total reaches a target, which shrinks while the window is valid).

Interview follow-ups:

- **What if values can be negative?** The window fails. Use prefix sums: a stretch `l..r` is dry when `pre[r] - pre[l - 1] ≤ S`, so for each `r` count the earlier prefix sums at least `pre[r] - S`, with a sorted structure such as a Fenwick tree over compressed values, in O(n log n).
- **What if you need the stretches with total exactly `S`?** With non-negative whole numbers, `atMost(S) - atMost(S - 1)`. With any integers, a hash map of prefix sums counts `pre[r] - S` in O(n).
- **What if you need the longest dry stretch?** The same window; keep the largest `right - left + 1` instead of adding.
- **What if there are many queries with different `S`?** Each query is O(n) with this window; for very many queries, sort the queries and think about which windows each `S` allows.
- **What if the answer must be given modulo some number?** Add modulo it; the window itself does not change.

**Revision card:** for each `right`: `total += r[right]`; `while total > S: total -= r[left], left++`; `count += right - left + 1`; 64-bit `S`, total and count; empty window totals 0, so no guard is needed; O(n).

**In a counting window, the window is the longest good block ending here, and every shorter one ending here is good too: add its length, not 1, and add it only after the window is valid.**
