## Problem

**Given the sales of `n` days, `a[1..n]` (each at least 1), and a target `S`, find the smallest number of days in a row whose total sales are at least `S`. If no block reaches `S`, print 0.**

```
Input:
8 15
2 5 1 8 3 4 9 1

Output:
3
```

Days 4 to 6 sell `8 + 3 + 4 = 15`, exactly the target, and "at least `S`" allows it. Days 5 to 7 sell 16, also 3 days. No 2 days in a row reach 15, so the answer is 3.

## Understand The Problem

Let's not jump to code. First let's pin down what a good block is and what we print.

We choose a **block of consecutive days**, from day `l` to day `r`. Its total is `a[l] + ... + a[r]`. The block is **good** when that total is at least `S`. Among all good blocks we want the **shortest**, and we print only its length, `r - l + 1`.

This is the mirror image of the previous problem, `budget-longest-stretch`. There a block was valid when its total was **small enough**, and we wanted it **long**. Here a block is good when its total is **big enough**, and we want it **short**. The window template is the same; what changes is when we shrink and when we record.

The details that decide the output:

- **Every day sells at least 1.** No day is 0 and no day is negative. Adding a day always raises the total, removing one always lowers it.
- **Equal counts.** A total of exactly `S` is good.
- **The answer can be 0.** If all `n` days together sell less than `S`, no block is good. Then we print 0, not `n` and not -1.
- **The answer can be 1.** If one day alone sells `S` or more, no block can be shorter.
- **We print a length.** Which good block of that length we found does not matter.

The shape of the solution, before we know it:

```
read a and S -> look at blocks of days -> keep the shortest one whose total >= S -> print its length, or 0
```

> **Note:** "Shortest" problems need a value that means "nothing found yet". If you start the best at 0, every `min` keeps 0. If you start it at `n`, you cannot tell "the whole list" from "nothing". Use `n + 1` (or a big number) and turn it into 0 at the end.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big are the sales? **From 1 to 10^9** each day.
- How big is the target? **From 1 to 10^15.** It can be far more than all the sales together.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. 3 days of 10^9 already make 3 · 10^9, more than an `int` holds.

### Questions about the output

- Is there always a good block? **No.** Then we print 0.
- Can the answer be `n`? **Yes,** when only the whole list reaches `S`.
- Can several outputs be right? **No.** The shortest length is 1 number.

Each answer changes the code: the 64-bit total, the "not found" value, and the final `0` when nothing was found.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, S = 15`, sales `2 5 1 8 3 4 9 1` → `3`.

**Why this example?** The answer block, days 4 to 6, totals exactly `S`, so it checks the `≥`. The window has to shrink several times, and a solution that records the length after removing a day gets 2 here, which is wrong.

**Example 2:** `n = 4, S = 100`, sales `10 20 30 5` → `0`.

**Why this example?** All 4 days sell only 65. No block is good, so the answer is 0. A solution that starts the best at `n` and never lowers it prints 4, a block that does not reach the target.

**Example 3:** `n = 5, S = 7`, sales `3 7 2 9 1` → `1`.

**Why this example?** One day alone reaches the target. The window grows to include day 2 and then has to shrink all the way down to that single day, and even past it. It checks that the code handles a window that becomes empty.

Let's start from index 0 on Example 1 and try the blocks that start on day 1:

- Days 1 to 1: 2. Days 1 to 2: 7. Days 1 to 3: 8. Days 1 to 4: 16. Good, length 4.

Should we try days 1 to 5? No. It is longer than 4 and we want short blocks, so any good block that starts on day 1 and is longer than 4 is useless. **Once a block reaches the target, making it longer on the right never helps.** The only useful move is to drop days on the left and see if it still reaches the target.

Observations:

- **Longer means bigger.** Every day sells at least 1, so adding a day raises the total.
- **If `l..r` is good, then `l..r + 1` is good but longer:** never useful for "shortest".
- **If `l..r` is not good, then `l + 1..r` is not good either:** it is smaller. So when a window is below the target, removing days on the left is pointless. We must grow on the right.
- **The best block can be anywhere.** We need a way to check every useful block without rechecking.

### Brute force

The plain way tries every start day and walks right until the target is reached.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total >= S:
            if best == 0 or r - l + 1 < best: best = r - l + 1
            stop this walk
print best
```

The "stop this walk" is the observation at work: once the block from `l` reaches `S`, longer blocks from `l` are not shorter.

This is clearly correct: for each start it finds the shortest good block with that start, and the shortest of those is the answer.

How slow is it? If the target is reached quickly, each walk is short. But if the target is huge, for example more than all the sales together, no walk ever stops early: the walk from day 1 goes to day `n`, the walk from day 2 goes to day `n`, and so on. That is about `n^2 / 2` additions, **2 · 10^10 for `n = 2 · 10^5`**. The limit is 1 second, and even C++ needs many seconds for that. Our tests have exactly this case (and the case where only the whole list reaches `S`), so the slow version really fails.

> **Note:** For a brute force with an early `break`, the worst test is the one where the break never fires. In "shortest" problems that is the "impossible" input: nothing reaches the target, so every walk runs to the end.

### Optimal

The brute force forgets everything between walks. The walk from day 1 learned that days 1 to 4 total 16. The walk from day 2 adds days 2, 3, 4 again. But days 2 to 4 total `16 - 2 = 14`: we only had to subtract day 1.

So we keep a **window** `l..r` and its total, with 2 pointers that only move right.

- **Grow:** move `r` one day right and add `a[r]`.
- **While the window is good** (`total >= S`): it is a candidate, so **record** `r - l + 1`. Then **shrink**: subtract `a[l]`, move `l` right, and check again.
- When the window is no longer good, go back to growing.

Compare this with the longest problem. There we **shrank while the window was broken** and recorded after the loop. Here we **shrink while the window is good** and record inside the loop, **before** each removal. That is the whole difference, and it is exactly where people slip.

Why is this enough? Fix an end day `r`. The shortest good block that ends on `r` starts at the largest `l` that still reaches `S`. Our `while` keeps removing days from the left while the block is still good, and records each one, so it records the block that starts at that largest `l` (the last record before the total drops below `S`). And `l` never needs to go back: when we move to `r + 1`, any start to the left of the current `l` gives a longer block than one we already recorded, so it cannot be shorter.

Let's walk Example 1 with `S = 15`. Days are 1-based in the text.

- Days 1, 2, 3 join: totals 2, 7, 8. Not good yet.
- Day 4 joins: total 16. Good: record length 4 (days 1 to 4). Day 1 leaves: 14. Not good.
- Day 5 joins: 17. Good: record 4 (days 2 to 5). Day 2 leaves: 12. Not good.
- Day 6 joins: 16. Good: record 4 (days 3 to 6). Day 3 leaves: 15. **Still good:** record 3 (days 4 to 6). Day 4 leaves: 7. Not good.
- Day 7 joins: 16. Good: record 3 (days 5 to 7). Day 5 leaves: 13. Not good.
- Day 8 joins: 14. Not good.

The shortest recorded length is 3. Look at day 6: the window recorded twice in one `while`, once with 4 days and once with 3. A single `if` instead of the `while` would have recorded 4, removed day 3 and stopped, and it would never have seen days 4 to 6. **In a shortest problem, a single `if` really breaks**, unlike in the longest problem.

On Example 3 (`S = 7`, sales `3 7 2 9 1`), when day 2 joins the total is 10. Good: record 2. Day 1 leaves: 7. Still good: record 1. Day 2 leaves: 0. Now `l = 2` and `r = 1` (0-based), an empty window with total 0, and the `while` stops because 0 is less than `S`. Since `S ≥ 1`, the loop always stops at an empty window at the latest, so `l` never passes `r + 1`.

**How much work is that?** Every day joins once, when `r` reaches it, and leaves at most once, when `l` passes it. `l` never moves back. So all the `while` loops together run at most `n` times, and the whole program does at most `2n` steps: **amortised O(n)**.

Now the tempting wrong turns.

The first is the order inside the `while`. It feels natural to "shrink, then look": remove day `l`, then record `r - l + 1`. On Example 1, when day 4 joins, this removes day 1 (total 14) and records 3 for days 2 to 4, a block that sells only 14. **But this gives the wrong answer!** It ends up printing 2. The lesson: you may only record a window you have **just checked** to be good. Inside the `while`, that is before the removal.

The second wrong turn is the start value. Writing `best = n` looks safe, since no block is longer than `n`. On Example 1 it still prints 3. But on Example 2 nothing is good, `best` stays 4, and the program prints 4. The statement wants 0. Use a value that cannot be a real answer, `n + 1`, and print 0 if it is still there at the end.

The third wrong turn is the type. In Java, an `int` total wraps after 2^31 - 1. With 3 days of 10^9 and `S = 3 · 10^9`, the total of 3 days becomes a negative number, so the window never reaches the target and the program prints 0 instead of 3. Use `long`, and read `S` with `nextLong()`.

**C++: record, then shrink.**

```cpp
const int NONE = n + 1;
int best = NONE, l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    total += a[r];
    while (total >= S) {
        best = min(best, r - l + 1);
        total -= a[l];
        l++;
    }
}
cout << (best == NONE ? 0 : best) << "\n";
```

`min` here is `std::min` on 2 `int` values, so both sides have the same type. The total and `S` are both `long long`, so the comparison `total >= S` is done in 64 bits.

**Java: the same with `long`.**

```java
final int NONE = n + 1;
int best = NONE, l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    total += a[r];
    while (total >= S) {
        best = Math.min(best, r - l + 1);
        total -= a[l];
        l++;
    }
}
System.out.println(best == NONE ? 0 : best);
```

Store the sales in a `long[]` so every addition to `total` happens in 64 bits.

## Writing The Solution

If the walk through Example 1 is clear, the code is short. Sanity checks first:

- Is the total 64-bit, and is `S` read as a 64-bit number?
- Is the shrink a `while`, with the condition `total >= S`?
- Inside the `while`, is the length recorded **before** day `l` is removed?
- Does `best` start at a "none" value, and is 0 printed when it is still "none"?
- Does `l` only move right, so the program is O(n)?

[[code-tabs]]

All 5 programs grow the window by 1 day, then record and shrink while the total is at least `S`. C++, Java and C keep the total in 64 bits. JavaScript numbers are exact up to 2^53, so totals up to 2 · 10^14 and targets up to 10^15 are safe. Java reads the input with the `In` reader, because `Scanner` is slow on 2 · 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch each good window being recorded and then trimmed.

[[visual:mithai-window-dry-run]]

The first good window is days 1 to 4. Days 2 to 5 and days 3 to 6 are good too, still 4 days. Then removing day 3 keeps the total at exactly 15, and days 4 to 6 give 3. Days 5 to 7 also give 3. Nothing shorter appears.

**Time complexity:** O(n). Every day joins once and leaves at most once, so about 4 · 10^5 steps for the largest input, against 2 · 10^10 for the brute force when nothing reaches the target.

**Space complexity:** O(n) to store the sales; the window needs only `l`, `r` and the total.

Interesting observations:

- **Longest and shortest use the same two pointers,** with the loop condition flipped. Longest: shrink while broken, record after. Shortest: shrink while good, record before each removal.
- **The order inside the `while` decides the answer.** Record a window only right after you have checked that it is good.
- **A single `if` is not enough here.** The window may have to drop several days in one step to find the shortest good block.
- **Positive values are the reason it works.** With 0 or negative days the window logic breaks; with only positive days it is exact.

How we tested it:

- The brute force, adding every block from scratch, checked every small test.
- Tests where nothing reaches the target catch `best = n` and check the answer 0.
- Tests where only the whole list reaches `S` check the answer `n`.
- Tests where 1 day alone is enough check the answer 1 and the empty window.
- Tests like `4 1 1 1 1 5` with `S = 9` catch recording after removing a day.
- Tests with days of 10^9 and `S = 3 · 10^9` catch a 32-bit total.
- Tests with `n = 2 · 10^5` where nothing (or only the whole list) reaches the target make the brute force do about 2 · 10^10 additions.

Common mistakes:

- Recording `r - l + 1` after removing day `l`.
- Starting `best` at `n`, or at 0, and printing it without a check.
- Using `if` instead of `while` for the shrink.
- Using `total > S` and missing the blocks that total exactly `S`.
- Keeping the total in an `int`.

Related problems in this chapter: `budget-longest-stretch` (the mirror: the longest block whose total is at most a budget), `shortest-with-all-kinds` (the shortest window that contains every kind, the same record-then-shrink loop with a count map), and `shortest-k-ones-window` (the shortest window with at least `k` ones).

Interview follow-ups:

- **What if some days can have negative sales?** Then removing a day can raise the total, and the window is wrong. The standard fix uses prefix sums with a monotonic deque; it is the ⭐ problem `shortest-sum-at-least-with-negatives` later in this chapter.
- **What if you must print the first such block?** Record `l + 1` whenever `best` strictly improves; since `r` moves left to right, the first block of the shortest length is found first.
- **What if there are many targets?** Each target is a fresh O(n) window. With prefix sums and binary search, you can also answer each target in O(n log n) without a window.
- **What if you want the number of good blocks?** For each `r`, every start up to the largest good `l` works. Count with the "at least" trick: for each `r`, the number of good starts is `l` after the `while` (0-based), added to a 64-bit counter.

**Revision card:** for each `r`, add `a[r]`; while `total >= S`, record `r - l + 1`, then remove `a[l]` and move `l`. `best` starts at `n + 1`; print 0 if unchanged. 64-bit total. O(n).

**For the shortest good window, the window must prove it is good before you trust its length: check, record, then shrink, and keep shrinking while it still holds.**
