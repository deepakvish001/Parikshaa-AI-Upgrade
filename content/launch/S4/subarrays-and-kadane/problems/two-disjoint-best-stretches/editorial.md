## Problem

**Given the daily earnings `a[1..n]` of a mela stall, 2 clubs each pick 1 block of consecutive days, at least 1 day long, and the 2 blocks may not share a day. Print the largest total the 2 blocks can earn together.**

```
Input:
6
3 -2 4 -7 5 -1

Output:
10
```

The Maths club takes days 1 to 3 and earns `3 - 2 + 4 = 5`. The Art club takes day 5 and earns `5`. Together they earn `10`. Days 4 and 6 are losses, so the stall stays shut on those days.

## Understand The Problem

Let's not jump to code. This looks like the plain "best block" problem from the lesson, but with 2 blocks, and the small words in the statement change a lot. So let's read it slowly.

- **The input** is 1 row of `n` numbers. A number can be positive (a profit), 0, or negative (a loss).
- **A block** is a run of consecutive days, like days 3 to 7. It is a subarray, not a subsequence: a club cannot pick days 3, 5 and 9 and skip the days between.
- **There are exactly 2 blocks.** Each one has **at least 1 day**. A club cannot say "we pick nothing".
- **The 2 blocks may not share a day.** They can touch: one block can end on day 4 and the other start on day 5. They can also have shut days between them.
- **The answer** is the sum of the 2 block totals.

Here is Sample 1 as a row:

| day | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a | 3 | -2 | 4 | -7 | 5 | -1 |
| club | Maths | Maths | Maths | shut | Art | shut |

Notice that the Maths club keeps day 2, a loss of 2. Why? Because day 2 joins day 1 and day 3. Dropping it would split the Maths block into 2 blocks, and a club may have only 1. Paying 2 to join 3 and 4 is a good deal.

> **Note:** In an interview, ask these 3 things before you write a line: "Can a block be empty?", "Can the 2 blocks touch or overlap?" and "Can the numbers be negative?". Each answer changes the code. Here the answers are: no, they may touch but not overlap, and yes.

The shape of the solution, before we know it:

```
read n and a[1..n] -> some passes over the array -> print 1 number
```

### Questions about the input

- How many days? **From 2 to 2 · 10^5.** There are always at least 2 days, so 2 blocks of 1 day always fit.
- How big is an earning? **From -10^9 to 10^9.** It can be 0, and it can be negative.
- Can every day be a loss? **Yes.** Then both clubs still run, and the answer is negative.
- Can every day be a profit? **Yes.** Then the 2 blocks together cover every day, and the answer is the total of all days.

### Questions about the output

- How many numbers? **1.**
- Can the answer be negative? **Yes,** when there are too few good days. It can also be 0.
- How big can it get? 2 blocks together hold at most `n` days, each up to 10^9 in size, so the answer is at most `2 · 10^5 · 10^9 = 2 · 10^14` in size. An `int` holds only up to `2,147,483,647`, about `2.1 · 10^9`. Just 3 days of 10^9 pass it. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** Sample 1, `3 -2 4 -7 5 -1` → `10`.

**Why this example?** It has profits and losses mixed, a block that must keep a small loss inside it (day 2), and 2 shut days. It is small enough to hold in your head, and its best pair is not obvious at first look.

**Example 2:** `-4 -2 -7 -3` → `-5`.

**Why this example?** Every day is a loss. The answer is the 2 smallest losses on different days, `-2` and `-3`. Any code that starts its best at 0 prints 0 here, which is not a real choice: a club must run at least 1 day.

**Example 3:** `6 -1 6` → `12`.

**Why this example?** The best single block is all 3 days, `6 - 1 + 6 = 11`. But with 2 blocks we can skip day 2: `6` and `6` give 12. This is the example that breaks the greedy idea, as we will see.

**Example 4:** `-5 10 -5 -5 -5` → `5`.

**Why this example?** There is only 1 good day. One club takes it. The other club must take a loss, and the smallest loss is `-5`. So the answer is `10 - 5 = 5`, not `20`. A solution that lets both clubs use day 2 prints 20.

Let's start with Example 1 and try things by hand, from index 0. The code uses 0-based indexes, so day 1 is index 0; below we use indexes too: `a = [3, -2, 4, -7, 5, -1]`.

The first club's block must end before the second club's block starts. So somewhere there is a line between them. Let's try each line:

- Line after index 0: left side `[3]`, right side `[-2, 4, -7, 5, -1]`. Best on the left is 3. Best on the right is 5 (`[5]`, or `[4]` gives only 4, `[4, -7, 5]` gives 2). Total `3 + 5 = 8`.
- Line after index 1: left `[3, -2]`, best 3. Right `[4, -7, 5, -1]`, best 5. Total 8.
- Line after index 2: left `[3, -2, 4]`, best `3 - 2 + 4 = 5`. Right `[-7, 5, -1]`, best 5. Total 10.
- Line after index 3: left `[3, -2, 4, -7]`, best still 5. Right `[5, -1]`, best 5. Total 10.
- Line after index 4: left best 5 (adding `-7` and `5` gives `3 - 2 + 4 - 7 + 5 = 3`, worse). Right `[-1]`, best -1. Total 4.

The largest is 10. That matches.

Observations:

- **Every valid pair of blocks has a line between them.** If the first block ends at index `e` and the second starts at index `s > e`, any line after index `k` with `e ≤ k < s` separates them. So "try every line" covers every pair.
- **For a fixed line, the 2 sides are independent.** The best pair with this line is "best block on the left" plus "best block on the right". The left choice does not limit the right choice in any way.
- **"Best block on one side" is the plain Kadane problem.** We already know how to solve it in O(n) for one array.
- **The best on the left can only grow as the line moves right.** The left side gets more days, so it has more blocks to choose from. The same is true for the right side as the line moves left.

**A wrong turn first.** The lesson taught us how to find the best single block. The natural idea: give the first club the best single block, then give the second club the best block among the days left over. On Example 3, `6 -1 6`, the best single block is all 3 days, total 11. No day is left for the second club at all! Even if we let the second club take "nothing", the total is 11. **But this gives the wrong answer!** The answer is 12. A milder case: `5 -2 5 -20 -1`. The best single block is `5 -2 5` with 8. The days left are `-20` and `-1`, and the best of them is `-1`. Greedy says `8 - 1 = 7`. The true answer is `5 + 5 = 10`: cut the best block in two and skip the `-2`. **Lesson: the best 2 blocks are not "the best block, plus the best of what is left". When 2 choices interact, choose them together. Fix the thing that links them (here, the line between them) and optimise each side alone.**

**A second wrong turn.** Someone writes the left-and-right passes, but joins `best inside 0..i` with `best inside i..n-1`. Both ranges contain index `i`. On Example 4, `-5 10 -5 -5 -5`, the line at index 1 gives left best 10 and right best 10, total 20. **But this gives the wrong answer!** Both clubs used day 2. The true answer is 5. **Lesson: when 2 ranges must not share an element, check the borders: one side is `0..i` and the other is `i + 1..n - 1`.**

### Brute force

The plain way follows the observations: try every line, and for each line, run Kadane on each side.

```
ans = -infinity
for k = 0 .. n - 2:                  # the line is after index k
    bestL = Kadane on a[0..k]
    bestR = Kadane on a[k+1..n-1]
    ans = max(ans, bestL + bestR)
print ans
```

It is correct because every pair of blocks has some line between them, and for that line the best pair is exactly `bestL + bestR`.

How slow is it? For each of the `n - 1` lines, Kadane walks all `n` days once (`k + 1` on the left, `n - k - 1` on the right). That is about `n^2 = 4 · 10^10` steps for `n = 2 · 10^5`. Even at 10^9 simple steps per second, that is 40 seconds against a 1 second limit. In our tests the C++ version runs for more than 20 seconds before it is stopped. It is a fine checker for small inputs.

An even simpler brute force tries every pair of blocks: 4 nested loops, about `n^4 / 24` pairs. It is correct and clearly too slow, but it is the safest checker when `n ≤ 30`.

Where is the waste in the O(n^2) version? Look at the left side. For line `k` we run Kadane on `a[0..k]`. For line `k + 1` we run Kadane on `a[0..k+1]`, which repeats every step of the previous run and adds 1 more. **Kadane is already a left-to-right scan. Its best-so-far after index `k` is exactly the best block inside `a[0..k]`.** So 1 run gives the left answer for every line at once. The right side is the same scan, run from the other end.

### Optimal

Let's name 2 arrays.

- `left[i]` = the best block inside indexes `0..i`.
- `right[i]` = the best block inside indexes `i..n-1`.

Then the answer is the largest `left[k] + right[k + 1]` over `k = 0..n-2`.

**Filling `right` with Kadane from the right end.** Let `run` be the best block that **starts** at index `i`. Such a block is either just `a[i]`, or `a[i]` followed by the best block that starts at `i + 1`. We extend only when that helps, that is, when `run` from `i + 1` is positive:

```
run = a[i] + max(run, 0)
right[i] = max(right[i + 1], run)      # the best block inside i..n-1 starts at i, or later
```

This is the "start fresh or extend" rule of the lesson, mirrored. `run` starts at 0 before index `n - 1`, so at `i = n - 1` it becomes `a[n - 1]`, and `right[n - 1] = a[n - 1]`.

**The left side, on the fly.** We do not even need a `left` array. Walk `i` from 0 to `n - 2`, keep `cur` (best block that ends at `i`) and `leftBest` (best block inside `0..i`):

```
cur = a[i] + max(cur, 0)
leftBest = max(leftBest, cur)
ans = max(ans, leftBest + right[i + 1])
```

Let's run it on Example 1, `a = [3, -2, 4, -7, 5, -1]`. First from the right:

| i | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|
| a[i] | -1 | 5 | -7 | 4 | -2 | 3 |
| run | -1 | 5 | -2 | 4 | 2 | 5 |
| right[i] | -1 | 5 | 5 | 5 | 5 | 5 |

At `i = 4`, the `run` from index 5 is -1, which is not positive, so we start fresh: `run = 5`. At `i = 3`, `run = -7 + 5 = -2`. At `i = 2`, the `run` of -2 is not worth keeping, so `run = 4`. At `i = 1`, `run = -2 + 4 = 2`. At `i = 0`, `run = 3 + 2 = 5`.

Then from the left:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| cur | 3 | 1 | 5 | -2 | 5 |
| leftBest | 3 | 3 | 5 | 5 | 5 |
| right[i + 1] | 5 | 5 | 5 | 5 | -1 |
| sum | 8 | 8 | 10 | 10 | 4 |
| ans | 8 | 8 | 10 | 10 | 10 |

The answer is 10, the same as the hand run. The 5 sums in the table are exactly the 5 lines we tried by hand.

Example 2, `-4 -2 -7 -3`. From the right, `run` is -3, -7, -2, -4 (every `run` before it is negative, so each index starts fresh), and `right` is -3, -3, -2, -2 read from index 3 down to 0, so `right = [-2, -2, -3, -3]`. From the left, `leftBest` is -4, -2, -2, and the sums are `-4 + right[1] = -6`, `-2 + right[2] = -5`, `-2 + right[3] = -5`. The answer is -5. No 0 appears anywhere, because no block is empty.

Example 3, `6 -1 6`: `right = [11, 6, 6]`. From the left, `leftBest` is 6 at `i = 0` and 6 at `i = 1` (`cur = -1 + 6 = 5`). The sums are `6 + 6 = 12` and `6 + 6 = 12`. The answer is 12, and nothing had to know about the "best single block" of 11.

> **Note:** Start `leftBest` and `ans` at the smallest possible value, `LLONG_MIN` in C++ and `Long.MIN_VALUE` in Java, never at 0. A 0 start silently invents an empty block worth 0, and on an all-loss input that empty block wins. Adding to `LLONG_MIN` would overflow, so we update `leftBest` before we add it to anything: `leftBest + right[i + 1]` only runs after `leftBest` holds a real total.

**C++.**

```cpp
vector<long long> right(n);
long long run = 0;
for (int i = n - 1; i >= 0; i--) {
    run = a[i] + max(run, 0LL);
    right[i] = (i == n - 1) ? run : max(right[i + 1], run);
}
long long cur = 0, leftBest = LLONG_MIN, ans = LLONG_MIN;
for (int i = 0; i + 1 < n; i++) {
    cur = a[i] + max(cur, 0LL);
    leftBest = max(leftBest, cur);
    ans = max(ans, leftBest + right[i + 1]);
}
```

`max(run, 0LL)` needs the `LL`: `max` wants both arguments of the same type, and a plain `0` is an `int`. The left loop stops at `n - 2` because `right[i + 1]` must exist; the second club needs at least 1 day after the line.

**Java.**

```java
long[] right = new long[n];
long run = 0;
for (int i = n - 1; i >= 0; i--) {
    run = a[i] + Math.max(run, 0L);
    right[i] = (i == n - 1) ? run : Math.max(right[i + 1], run);
}
long cur = 0, leftBest = Long.MIN_VALUE, ans = Long.MIN_VALUE;
for (int i = 0; i + 1 < n; i++) {
    cur = a[i] + Math.max(cur, 0L);
    leftBest = Math.max(leftBest, cur);
    ans = Math.max(ans, leftBest + right[i + 1]);
}
```

The array `a` is `long[]` too. If `a` were `int[]`, `a[i] + Math.max(run, 0L)` would still be computed in `long`, because one side is `long`, but it is easy to slip and write `int run`. Keeping every total `long` from the start removes the question.

**Why is it correct?** Take any valid pair: a first block inside `0..k` and a second block inside `k + 1..n-1` for some line `k`. Its total is at most `leftBest(k) + right[k + 1]`, because each of those is the best on its side. So `ans` is at least as large as every real pair. And every value we compare is a real pair: `leftBest(k)` is the total of some block inside `0..k`, `right[k + 1]` of some block inside `k + 1..n-1`, and those 2 blocks do not share a day. So `ans` is exactly the best pair.

**Complexity boxes.** The brute force is O(n^2). What could be better? Sorting is useless, because the order of the days is the whole point. Binary search needs something monotone; `leftBest` is monotone, but we do not need to search it, we can read it in order. O(n) means a constant number of passes, each with O(1) work per index, and that is what we have: 1 pass from the right and 1 from the left. We cannot do better, because every earning must be read at least once.

**Another way to see it, with 4 states.** Walk from the left and keep 4 numbers for "the best total so far that ends at index `i`" in 4 situations: inside the first block, after the first block (between the blocks), inside the second block, and after the second block. Each new day moves each state forward with 1 `max`. It also runs in O(n), and it uses O(1) memory, without the `right` array. It is the same idea as a small dynamic programming table, and it grows well to 3 or `k` blocks. The 2-pass version is easier to explain and to check, so we use it here.

## Writing The Solution

If the 2 tables above are clear, the code is short. Sanity checks first:

- Does the right pass go from `n - 1` down to 0, and does `right[n - 1]` equal `a[n - 1]`?
- Is `run` reset by `max(run, 0)`, so a negative tail is dropped, and is `right[i]` the `max` of `right[i + 1]` and `run`?
- Does the left loop stop at `i = n - 2`, so that `right[i + 1]` exists?
- Do the 2 sides use `0..i` and `i + 1..n-1`, with no shared index?
- Do `leftBest` and `ans` start at `LLONG_MIN` (or `Long.MIN_VALUE`), not at 0?
- Are `a`, `run`, `cur`, `leftBest`, `right` and `ans` all 64-bit?

**About the input size.** The largest tests have 2 · 10^5 numbers, which is up to about 840 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so there is nothing to speed up there.

**Test it against the brute force.** A short stress loop is the best friend of any Kadane variant: make random arrays with `n` from 2 to 8 and values from -5 to 5, run the fast code and the O(n^3) brute force, and stop at the first difference. Small values make many ties and many negative runs, which is where the border mistakes hide. Such a loop finds the "shared day" bug and the "start at 0" bug within a few tries. It will not find the `int` overflow, because small values give small totals; that needs a test with 10^9 on purpose, and the hidden tests have it.

[[code-tabs]]

The C++, Java and Python code match line by line: read `n` and the earnings, fill `right` from the right end, then walk from the left with `cur`, `leftBest` and `ans`. The C version is the same with plain arrays and a small `max2` helper. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about 9 · 10^15 exactly; our totals stay below 2 · 10^14 in size, so plain numbers are safe, and `-Infinity` plays the role of `LLONG_MIN`.

## Testing / Reflection

Let's run the code on Sample 1. First the right pass fills `right` from index 5 down to index 0. Then the left pass tries each line and keeps the best sum.

[[visual:two-clubs-dry-run]]

`right` becomes `[5, 5, 5, 5, 5, -1]`. From the left, the sums for the lines after index 0 to 4 are 8, 8, 10, 10 and 4, so the program prints 10.

**Time complexity:** O(n). The right pass and the left pass each touch every index once with O(1) work. For `n = 2 · 10^5` that is about `4 · 10^5` simple steps, against about `4 · 10^10` for the brute force.

**Space complexity:** O(n) for the `a` and `right` arrays. The 4-state walk from the previous section brings the extra memory down to O(1).

Interesting observations:

- **Fix the link, then split.** The 2 blocks interact only through "the first ends before the second starts". Fixing the line between them turns 1 hard problem into 2 easy, independent ones.
- **Kadane gives every prefix answer for free.** Its best-so-far after index `i` is the answer for `a[0..i]`. Run it from the other end and you get every suffix answer too. Many "2 parts" problems are this pair of passes.
- **Greedy fails when choices interact.** Taking the best block first destroys the better pair. When the best 1 thing and the best 2 things differ, choose the 2 together.
- **Empty is not allowed, and that is why 0 is wrong.** "At least 1 day" turns `max(0, ...)` from a harmless default into a bug. The all-loss input shows it at once.
- **Borders decide correctness.** `0..i` with `i..n-1` shares a day; `0..i` with `i + 1..n-1` does not. One index is the whole difference.

How we tested it:

- The O(n^3) brute force checked every sample, minimal, edge, random small and output edge test.
- All-loss inputs, including 2 days of losses and 2 · 10^5 days of losses, catch starting the best at 0.
- 1 big day among losses (including a large test with 1 peak) catches letting both clubs use the same day.
- The pattern `V, -1, V` among losses, and `6 -1 6`, catch the greedy "best block, then best of the rest".
- Both blocks at the far ends, with losses in between, check the first and last index.
- 4 days of 10^9, and 7 · 10^4 days of 10^9 and of -10^9, push the totals far past 2^31 - 1, which catches `int`.
- 2 · 10^5 days of random, wave and trap data catch the O(n^2) split-by-split solution.

Common mistakes:

- Joining `best inside 0..i` with `best inside i..n-1`, so 1 day counts for both clubs.
- Taking the best single block first and then the best of the rest.
- Starting `best`, `leftBest` or `ans` at 0, so an empty block sneaks in.
- Keeping totals in a 32-bit `int`.
- Letting the left loop reach `i = n - 1`, so `right[i + 1]` reads past the end.
- Running Kadane again for every split, which is O(n^2).

Related problems in this chapter: `circular-ring-best-sum` (the best block on a ring, where a wrapped block is "total minus the worst block"), `best-stretch-one-deletion` (one more state in Kadane: the best block with at most 1 day removed, again a left and a right view) and `alternating-sign-stretch` (Kadane with 2 states, where the sign of the next day depends on where the block started).

Interview follow-ups:

- **What if there are `k` clubs?** Keep a table `best[j][i]` = the best total of `j` blocks inside `0..i`, with "the `j`-th block ends at `i`" as a second table. Each day moves every `j` forward in O(1), so the whole thing is O(n · k).
- **What if the 2 blocks must have at least `g` shut days between them?** Join `leftBest(i)` with `right[i + g + 1]` instead of `right[i + 1]`. The loop stops `g` days earlier.
- **What if we want the largest difference between the 2 blocks, first minus second?** Keep the best block on the left and the worst block on the right (Kadane for the minimum), and the other way round too, then take the best of the 2 orders.
- **What if the stall runs in a circle, so day `n` is next to day 1?** Then 2 blocks on a ring can be seen as the complement of 2 "worst" blocks, or the problem is cut at every possible point; ask whether a block may wrap around.
- **Can it be done with O(1) extra memory?** Yes, with the 4-state walk: the best total so far inside block 1, between, inside block 2, and after block 2.

**Revision card:** `right[i]` = best block inside `i..n-1` (Kadane from the right); from the left keep `leftBest` = best block inside `0..i`; answer = max of `leftBest + right[i + 1]`; O(n); bests start at `LLONG_MIN`, totals 64-bit; never share a day, never take the best block first.

**When 2 choices must not overlap, fix the line between them: then each side is a problem you already know.**
