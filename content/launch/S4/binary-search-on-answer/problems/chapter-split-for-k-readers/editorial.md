## Problem

**Given `n` chapters with `p[1..n]` pages and `k ≤ n` volunteers, cut the chapters, in order, into `k` non-empty blocks of consecutive chapters so that the largest block total (the largest load) is as small as possible. Print that smallest largest load, and the first chapter of each volunteer. On a tie, volunteer 1 reads as many chapters as possible, then volunteer 2, and so on.**

```
Input:
6 3
4 2 6 3 5 1

Output:
9
1 3 5
```

With a limit of 9 pages the loads are `4 + 2 = 6`, `6 + 3 = 9` and `5 + 1 = 6`, so the largest is 9. No split does better: with a limit of 8, the chapters need 4 volunteers (`4 + 2`, `6`, `3 + 5`, `1`). Volunteer 1 cannot also take chapter 3 (`6 + 6 = 12`), so the volunteers start at chapters 1, 3 and 5.

## Understand The Problem

Let's not jump to code. This problem has 2 parts, and it helps to see them separately:

1. **A number:** the smallest possible largest load.
2. **A split:** where each volunteer starts, chosen by the tie rule.

The first part is the classic "minimise the maximum". The second part is where most wrong answers come from, so we will treat it with care.

What does a split look like? The chapters stay in order, and each volunteer reads a run of consecutive chapters. So a split is just `k - 1` cut points in the line of chapters. Volunteer 1 starts at chapter 1, always. Volunteer `j` starts right after volunteer `j - 1` ends. Every volunteer reads at least 1 chapter, so there are exactly `k` blocks, none of them empty.

Now let's pin down the tie rule with an example. Take Example 2 below: chapters `1 1 1 1 10` and `k = 4`. The answer is 10 (the last chapter alone has 10 pages). Several splits reach 10:

- `1 1 / 1 / 1 / 10`: volunteers start at 1, 3, 4, 5.
- `1 / 1 1 / 1 / 10`: starts 1, 2, 4, 5.
- `1 / 1 / 1 1 / 10`: starts 1, 2, 3, 5.

The rule says volunteer 1 reads as many chapters as possible. In the first split volunteer 1 reads 2 chapters, in the others only 1. Could volunteer 1 read 3? Then 2 chapters would be left for 3 volunteers, impossible. So the first split is the one to print: `1 3 4 5`.

The details that decide the output:

- **Every volunteer reads at least 1 chapter.** With `k ≤ n` this is always possible.
- **A chapter is never split,** so the answer is at least `max(p)`.
- **The answer is at most `sum(p)`,** and it equals `sum(p)` when `k = 1`.
- **The second line has exactly `k` numbers,** starting with 1, strictly increasing.

The shape of the solution, before we know it:

```
binary search the smallest limit x that needs at most k volunteers -> build the split for that x with the tie rule -> print both
```

### Questions about the input

- How many chapters? **From 1 to 10^5.**
- How many volunteers? **From 1 to `n`.**
- How long is a chapter? **From 1 to 10^9 pages.**
- How big can a load be? **Up to `10^5 · 10^9 = 10^14`.** That is far beyond a 32-bit `int` (about 2.1 · 10^9). Every sum, `lo`, `hi` and `mid` must be 64-bit: `long long` in C++, `long` in Java. Even Example 3, with just 2 chapters of 10^9 in 1 block, passes the `int` limit.

### Questions about the output

- Is there always an answer? **Yes,** because `k ≤ n`.
- Is the split unique? **Yes,** the tie rule picks exactly 1.
- How long is the output? **Up to 10^5 numbers on line 2.** Build the line in a buffer and print it once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, k = 3`, pages `4 2 6 3 5 1` → `9`, starts `1 3 5`.

**Why this example?** The answer, 9, is strictly between `max(p) = 6` and `sum(p) = 21`, and the limit 8 fails by just 1 volunteer. It is small enough to try every split by hand.

**Example 2:** `n = 5, k = 4`, pages `1 1 1 1 10` → `10`, starts `1 3 4 5`.

**Why this example?** The answer is `max(p)`, decided by 1 long chapter. Only 2 blocks are needed for the limit 10, but 4 volunteers must each read something. This is where a careless split prints only 2 starts.

**Example 3:** `n = 3, k = 2`, pages `10^9 10^9 10^9` → `2000000000`, starts `1 3`.

**Why this example?** The answer does not fit in an `int`. Any 32-bit sum makes it wrong.

Let's try Example 1 by hand. There are only 10 ways to put 2 cuts among 5 gaps. Here are some, with their largest load:

| split | loads | largest |
|---|---|---|
| `4 / 2 / 6 3 5 1` | 4, 2, 15 | 15 |
| `4 2 / 6 / 3 5 1` | 6, 6, 9 | 9 |
| `4 2 / 6 3 / 5 1` | 6, 9, 6 | 9 |
| `4 2 6 / 3 / 5 1` | 12, 3, 6 | 12 |
| `4 / 2 6 / 3 5 1` | 4, 8, 9 | 9 |
| `4 2 / 6 3 5 / 1` | 6, 14, 1 | 14 |

The best largest load is 9, and 3 splits reach it. Volunteer 1 reads 2 chapters in 2 of them and 1 in the third. Between `4 2 / 6 / 3 5 1` and `4 2 / 6 3 / 5 1`, volunteer 2 reads more in the second. So the answer is starts `1 3 5`.

Trying every split works for 6 chapters, but the number of splits is "n - 1 choose k - 1", which explodes. We need a better idea.

Observations:

- **The answer lies between `max(p)` and `sum(p)`.**
- **For a fixed limit `x`, the fewest volunteers needed is easy to count:** hand out chapters in order while they fit.
- **That count never goes up when `x` goes up.**
- **The tie rule is about the split, not the number.** We can first find the number, then build the split.

### Brute force

The first idea that is fast enough on small inputs: try every limit from the bottom.

```
x = max(p)
while fewest_volunteers(x) > k:
    x = x + 1
answer = x
```

`fewest_volunteers(x)` is 1 pass over the chapters. Is the loop correct? Yes: it stops at the first limit that needs at most `k` volunteers (we will see below why "at most `k`" is the right test). But how many limits does it try? The answer minus `max(p)`. In a test with 10^5 chapters of up to 9999 pages and `k = 2`, the answer is about half the total, around 2.5 · 10^8, while `max(p)` is below 10^4. So about 2.5 · 10^8 passes, each of up to 10^5 chapters: around 10^13 steps. Even at 10^9 steps per second, that is hours. Our tests include exactly this case, and the C++ version of this loop runs far over the 1 second limit.

Our `brute.py` is even plainer: it tries every way to place the `k - 1` cuts, and applies the tie rule directly. It is only for tiny tests, but it checks both the number and the split, and it does not share any logic with the fast solution.

### Optimal

Turn the optimisation into a **decision question**: **"If nobody may read more than `x` pages, can `k` volunteers cover all the chapters?"**

How do we answer it for 1 value of `x`? First, find the **fewest** volunteers that a limit of `x` needs. Give chapters to volunteer 1 in order while the load stays within `x`. When the next chapter does not fit, volunteer 2 starts with it, and so on:

```
blocks = 1, cur = 0
for each chapter v:
    if cur + v > x: blocks = blocks + 1, cur = v
    else:           cur = cur + v
```

This greedy gives the fewest blocks, for the same reason as in `tempo-capacity-in-d-days`: taking as many chapters as fit never leaves a later volunteer worse off. After every block, the greedy has reached at least as far along the line as any other way of cutting with the same limit.

**Why is "at most `k`" the right test, when every volunteer must read?** Suppose the greedy needs `m ≤ k` blocks. Every chapter has at most `max(p) ≤ x` pages, so a single chapter is always a valid block. Take any block with 2 or more chapters and cut off its last chapter as a new block: both parts are still within `x`, and the count goes up by 1. Repeat until there are exactly `k` blocks. This never runs out, because `k ≤ n` and we stop at `n` blocks of 1 chapter each. So "the fewest blocks is at most `k`" means "a split into exactly `k` non-empty blocks within `x` exists". And if the fewest is more than `k`, no split into `k` blocks exists at all.

**Why is it monotone?** If a limit `x` works, then `x + 1` works: every block that was within `x` pages is also within `x + 1` pages, so the same split is still valid. In plain words: **if the readers manage with a strict limit, they manage with a looser one.** And if `x` fails, every smaller limit fails. So, as `x` grows from `max(p)` to `sum(p)`, the answers are `false, ..., false, true, ..., true`. We want the **first true**.

**Choosing `lo` and `hi`.** `lo = max(p)`: a smaller limit cannot hold the longest chapter, and `max(p)` itself can be the answer (Example 2). Starting there also keeps the greedy count honest, because it assumes every single chapter fits. `hi = sum(p)`: 1 volunteer reading everything is within it, so it surely works, and it is the answer when `k = 1`. `ans` starts at `hi`.

With the chapter's template:

```
lo = max(p), hi = sum(p), ans = sum(p)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if blocks(mid) <= k:     // mid works: remember it, try a stricter limit
        ans = mid
        hi = mid - 1
    else:                    // mid is too strict: the answer is bigger
        lo = mid + 1
```

Let's walk Example 1, `lo = 6, hi = 21`:

- `mid = 6 + (21 - 6) / 2 = 13`. Blocks `4 2 6`, `3 5 1`: 2 ≤ 3. Works: `ans = 13`, `hi = 12`.
- `mid = 6 + (12 - 6) / 2 = 9`. Blocks `4 2`, `6 3`, `5 1`: 3 ≤ 3. Works: `ans = 9`, `hi = 8`.
- `mid = 6 + (8 - 6) / 2 = 7`. Blocks `4 2`, `6`, `3`, `5 1`: 4 > 3. Too strict: `lo = 8`.
- `mid = 8`. Blocks `4 2`, `6`, `3 5`, `1`: 4 > 3. Too strict: `lo = 9`.
- `lo = 9 > hi = 8`: stop. `ans = 9`.

**Stopping early.** In the check we can return as soon as `blocks` passes `k`: the answer "too strict" is already known. This matters for speed when `k` is small and `x` is far too small: the check reads only a few chapters before it gives up.

**Building the split.** Now we know `X = ans`. We must give each volunteer a block within `X` pages, exactly `k` non-empty blocks, with volunteer 1 reading as many chapters as possible, then volunteer 2, and so on.

The natural plan: volunteer `j` takes chapters while they fit. But that alone is the plain greedy of the check, and on Example 2 it gives `1 1 1 1` to volunteer 1 and `10` to volunteer 2, and then nothing is left for volunteers 3 and 4. So we add 1 more condition. Volunteer `j` (counting from 0) takes the next chapter only if, after taking it, **the chapters still left are at least the volunteers still to come**, `k - 1 - j`:

```
pos = 0
for j = 0 to k - 1:
    start = pos, cur = 0
    while pos < n and cur + p[pos] <= X and n - (pos + 1) >= k - 1 - j:
        cur = cur + p[pos], pos = pos + 1
    starts[j] = start + 1
```

Let's run it on Example 2, `X = 10`, chapters `1 1 1 1 10`, `k = 4`:

- Volunteer 1 (`j = 0`): takes chapter 1 (4 left ≥ 3), chapter 2 (3 left ≥ 3). Chapter 3 would leave 2 < 3: stop. Start 1.
- Volunteer 2 (`j = 1`): takes chapter 3 (2 left ≥ 2). Chapter 4 would leave 1 < 2: stop. Start 3.
- Volunteer 3 (`j = 2`): takes chapter 4 (1 left ≥ 1). Chapter 5 would leave 0 < 1: stop. Start 4.
- Volunteer 4 (`j = 3`): takes chapter 5 (0 left ≥ 0, and 10 ≤ 10). Start 5.

We print `1 3 4 5`, the split we found by hand.

On Example 3, `X = 2000000000`: volunteer 1 takes chapters 1 and 2 (2 · 10^9 pages, and 1 chapter is still left for volunteer 2); chapter 3 would not fit anyway. Volunteer 2 takes chapter 3. Starts `1 3`. Here the extra condition never stops anyone; the limit does. In Example 2 it was the other way round: the limit never stopped anyone, the condition did. A correct split needs both brakes.

**Why does this split always work, and why is it the one the tie rule wants?** 2 facts do the job.

- **Fact 1: a rest of the line can be cut into exactly `r` blocks within `X` exactly when its fewest blocks is at most `r` and it has at least `r` chapters.** This is the same "cut off single chapters" argument as above.
- **Fact 2: the fewest blocks of a rest of the line never goes up when the rest gets shorter.** Dropping chapters from the front cannot need more volunteers.

Now look at volunteer `j`. Before they start, we know (by induction) that the rest can be cut into exactly `k - j` blocks. Volunteer `j` stops at the **latest** end where their load is within `X` and enough chapters remain. At that latest end, the rest has enough chapters (we checked), and its fewest blocks is no more than at any earlier end (Fact 2), so it is at most `k - j - 1` because some valid split existed. By Fact 1, the rest can still be cut into exactly `k - j - 1` blocks. So the construction never gets stuck, the last volunteer takes everything that is left within `X`, and every volunteer reads at least 1 chapter. And because each volunteer, in order, takes the most chapters that still allow a valid split of the rest, no other valid split can give an earlier volunteer more chapters without breaking a later one: this is exactly the tie rule.

Why does volunteer `j` always get at least 1 chapter? When they start, at least `k - j` chapters are left (the previous volunteer made sure of it). Taking the first chapter leaves at least `k - j - 1`, which is exactly what the condition asks, and the chapter fits because `X ≥ max(p)`.

Now the tempting wrong turns.

The first one is the plain greedy split, which we just saw. It looks natural, "the check already splits the chapters, just print that". On Example 1 it even prints the right answer, `1 3 5`, because there the greedy needs exactly 3 blocks. **But this gives the wrong answer!** On Example 2 it prints `10` and `1 5`: 2 starts instead of 4. The lesson: **the check answers "is it possible?", the output asks "show me the best one".** Those can need different code.

The second wrong turn is 32-bit sums. In Java, `int total` for `sum(p)` is the first thing to break: 3 chapters of 10^9 already wrap it to a negative number, `hi` becomes smaller than `lo`, and the loop never runs. Every value that holds pages added together must be 64-bit, including `lo`, `hi`, `mid`, `ans` and the running `cur`.

The third wrong turn is `lo = 1`. With the same greedy check, a limit of 4 on `1 1 1 1 10` "works" with `k = 2`: the blocks are `1 1 1 1` and then `10`, which the line `cur = v` puts in a block even though it is over the limit. The search ends far below 10. Start at `max(p)`, or make the check fail when a single chapter is over the limit.

The fourth wrong turn is the slow linear scan from the brute force: correct, and fine on small tests, but a time limit exceeded on the big ones.

> **Note:** The numbers in "minimise the maximum" problems are often found by binary search, but the output may ask for more: a split, a schedule, an assignment. Find the number first, then build the object with a second greedy that respects the output rules. Here that second greedy needed 1 extra condition: leave enough chapters for the volunteers still to come.

**C++: the search and the split.**

```cpp
int blocksAt(const vector<long long>& p, long long x, int k) {
    int blocks = 1;
    long long cur = 0;
    for (long long v : p) {
        if (cur + v > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = v;
        } else {
            cur += v;
        }
    }
    return blocks;
}

long long lo = longest, hi = total;
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (blocksAt(p, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
vector<int> starts;
int pos = 0;
for (int j = 0; j < k; j++) {
    int start = pos;
    long long cur = 0;
    while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
        cur += p[pos];
        pos++;
    }
    starts.push_back(start + 1);
}
```

**Java: the same with `long`.**

```java
static int blocksAt(long[] p, long x, int k) {
    int blocks = 1;
    long cur = 0;
    for (long v : p) {
        if (cur + v > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = v;
        } else {
            cur += v;
        }
    }
    return blocks;
}

long lo = longest, hi = total;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (blocksAt(p, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int[] starts = new int[k];
int pos = 0;
for (int j = 0; j < k; j++) {
    int start = pos;
    long cur = 0;
    while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
        cur += p[pos];
        pos++;
    }
    starts[j] = start + 1;
}
```

`longest` and `total` are found while reading. `mid = lo + (hi - lo) / 2` is safe: `hi` is at most 10^14, and even `lo + hi` would fit in 64 bits, but the template habit costs nothing. The count `blocks` stays an `int`, because it never passes `k + 1`.

## Writing The Solution

Sanity checks first:

- Are `total`, `lo`, `hi`, `mid`, `ans` and every running `cur` 64-bit?
- Does the check start with `blocks = 1`, open a new block when `cur + v > x`, and stop once `blocks > k`?
- Is the range `lo = max(p)`, `hi = sum(p)`, with `ans = hi`?
- Is the search the first-true template: `ans = mid; hi = mid - 1` on "works", `lo = mid + 1` otherwise?
- Does the split check all 3 conditions: chapters left, `cur + p[pos] <= ans`, and `n - (pos + 1) >= k - 1 - j`?
- Does line 2 have exactly `k` numbers, 1-based, printed in 1 go?

[[code-tabs]]

All 5 programs binary search the smallest limit with a greedy, early-stopping block count in 64 bits, then build the split volunteer by volunteer, leaving at least 1 chapter for each volunteer still to come. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so sums of 10^14 are safe without `BigInt`. Java reads with the `In` reader and builds the output in a `StringBuilder`; C++ builds a `string`.

## Testing / Reflection

Let's run the code on Example 1: first the search, then the split.

[[visual:chapter-split-dry-run]]

The limits 13 and 9 work, 7 and 8 do not, so the answer is 9. Then volunteer 1 reads chapters 1 and 2 (6 pages), volunteer 2 reads chapters 3 and 4 (9 pages), and volunteer 3 reads chapters 5 and 6 (6 pages).

**Time complexity:** O(n · log(sum(p))). The search is **log(range) × the cost of 1 check**: the range `sum(p) - max(p)` is below 10^14, so at most 47 checks, each 1 pass over `n ≤ 10^5` chapters, about 4.7 · 10^6 steps. The split is 1 more pass, O(n). Against that, the linear scan of limits needs around 10^13 steps on our largest tests.

**Space complexity:** O(n) for the pages and the starts.

Interesting observations:

- **"At most `k`" is enough when `k ≤ n`.** A split with fewer blocks can always be cut further, because every single chapter fits.
- **The check and the output need different greedies.** The check takes everything that fits; the split also leaves room for the volunteers to come.
- **Both bounds can be the answer.** `max(p)` when there are many volunteers (Example 2), `sum(p)` when `k = 1`.
- **A tighter `lo` exists.** `ceil(sum(p) / k)` is also a lower bound: someone must read at least the average. `lo = max(max(p), ceil(sum(p) / k))` saves a few checks, but `max(p)` is already fast.
- **Early stopping is a real speed-up here.** For a limit far below the answer, the check gives up after a few blocks.

How we tested it:

- The brute force tried every split on small tests and checked both lines, number and starts.
- Tests where far fewer than `k` blocks are enough (many tiny chapters, `k` close to `n`, or 1 huge chapter) catch the plain greedy split.
- Tests with chapters of 10^9 and totals near 10^14 catch 32-bit sums.
- Tests with 1 long chapter among short ones catch `lo = 1`.
- Tests with `n = 10^5` and `k = 2`, where the answer is about 2.5 · 10^8 above `max(p)`, make the linear scan time out.
- Tests with `k = 1` and `k = n` check both ends of the range and the longest output line.

Common mistakes:

- Printing the check's greedy split.
- Using `int` for any sum, or for `lo`, `hi` and `mid`.
- Starting at `lo = 1` without checking that each chapter fits.
- Forgetting that the last volunteer must take everything left: if the split loop ends with `pos < n`, the limit was wrong.
- Printing starts 0-based, or printing block lengths instead of starts.
- Printing the numbers one by one with `endl` or `System.out.println` in a loop: slow for 10^5 numbers.

Related problems in this chapter: `tempo-capacity-in-d-days` (the same check with small weights and only the number printed), `mango-eating-speed-for-guests` and `ration-packet-size` (first-true searches whose check is a sum of rounded-up quotients).

Interview follow-ups:

- **What if the tie rule were the opposite: the last volunteer reads as many chapters as possible?** Run the same construction from the end of the line backwards.
- **What if volunteers could skip, so a volunteer might read nothing?** Then "at most `k`" is exactly the condition, and the split is just the plain greedy, padded with empty volunteers.
- **What if you must also minimise the number of volunteers who reach the largest load?** That needs more than a greedy check; dynamic programming over the chapters works for small `n`.
- **Can you solve it without binary search?** A dynamic program `dp[j][i]` = best largest load for the first `i` chapters and `j` volunteers is O(k · n^2), far slower. Binary search on the answer is the standard tool.
- **What if the chapters were in a circle, with no fixed first chapter?** Try each starting point, or binary search the limit and check all rotations with a jump table; that is a much harder problem.

**Revision card:** decision question "can `k` volunteers cover everything with nobody over `x` pages?"; greedy fewest blocks in 64 bits, stop when `> k`; "at most `k`" is enough because `k ≤ n`; monotone because a looser limit keeps every old block valid; `lo = max(p)`, `hi = sum(p)`; first true; split: take while `cur + p ≤ ans` and chapters left `≥` volunteers left; O(n · log(sum p)).

**First find the number with a yes or no question, then build the object it promises: when the output must be a split, make sure your second greedy leaves room for everyone still waiting.**
