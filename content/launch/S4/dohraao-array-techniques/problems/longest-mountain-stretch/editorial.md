## Problem

**Given `n` heights `h[1..n]` along a route, find the longest block of neighbouring readings that goes strictly up and then strictly down, with at least 1 step up and at least 1 step down. Print how many readings it has, or 0 if there is no such block.**

```
Input:
13
3 5 4 1 4 7 3 2 5 6 8 5 1

Output:
6
```

The route has 3 hills: `3 5 4 1` (top 5, 4 readings), `1 4 7 3 2` (top 7, 5 readings) and `2 5 6 8 5 1` (top 8, 6 readings). The longest has 6 readings, so we print 6.

This is a checkpoint problem. The statement does not say which technique to use, so the first job is to recognise the shape of the question.

## Understand The Problem

Let's not jump to code. Let's first be exact about what a hill is, because every word in the definition becomes an `if` in the code.

A hill is a block `h[l..r]` of readings that are next to each other. Inside it there is a **top** `t`, strictly between `l` and `r`. Before the top, every step climbs: `h[l] < h[l + 1] < ... < h[t]`. After the top, every step drops: `h[t] > h[t + 1] > ... > h[r]`.

Read it slowly and pull out the rules:

- **Contiguous.** We may not skip readings. A hill is a block, not any subsequence.
- **Strict.** `<` and `>`, never `≤` or `≥`. 2 equal readings in a row are a flat step, and a flat step is neither a climb nor a drop. It breaks a hill.
- **Both sides.** At least 1 climbing step and at least 1 dropping step. So the top is never the first or last reading of the block, and a hill has **at least 3 readings**.
- **The answer is a count of readings,** `r - l + 1`, not a count of steps (`r - l`).
- **If no hill exists, print 0.** A road that only climbs, only drops, or is flat has no hill. Any input with `n < 3` has no hill.

Some shapes to have in mind:

- `1 3 2`: a hill of 3.
- `1 3 3 2`: not a hill; the top is flat.
- `5 3 1 2 4`: a valley, not a hill; the answer is 0.
- `1 2 1 2 1`: 2 hills, `1 2 1` and `1 2 1`, sharing the middle `1`.

The last one matters: **2 hills can share a reading.** The lowest point between them is the last reading of the first hill and the first reading of the next. A solution that "uses up" a reading in 1 hill and starts the next hill after it will be wrong.

The shape of the solution, before we know it:

```
read h -> look at every possible top -> how far can the climb reach to its left, and the drop to its right? -> longest -> print
```

> **Note:** For a timed round, sketch the numbers as a line going up and down on paper before you code. A 10-second drawing of `3 5 4 1 4 7 3 2 5 6 8 5 1` shows the 3 hills and the shared valleys at once, which is much faster than reasoning from the list.

### Questions about the input

- How many readings? **From 1 to 10^5.** Very short inputs have answer 0.
- How big is a height? **From 0 to 10^9.** Compare them directly; we never add heights, so there is no overflow.
- Can 2 neighbours be equal? **Yes.** Equal neighbours break hills.
- Is the list sorted? **No.** It can go up and down any number of times.

### Questions about the output

- Smallest answer? **0** (no hill). The smallest non-zero answer is **3**.
- Largest? **`n`,** when the whole route is 1 hill.
- Can several hills tie? **Yes,** but we print only the length, so ties do not matter.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `3 5 4 1 4 7 3 2 5 6 8 5 1` → 6.

**Why this example?** It has 3 hills of different lengths, and 2 of the valleys (`1` and `2`) are shared by neighbouring hills. The longest hill is the last one, and it starts at a shared valley. A solution that mishandles shared valleys prints 5 here.

**Example 2:** `1 2 3 4 5` → 0.

**Why this example?** It climbs all the way and never drops. Only half a hill. A solution that forgets "both sides" prints 5.

**Example 3:** `1 2 2 3 2 1 4` → 4.

**Why this example?** It has a flat step `2 2`. With `≥` instead of `>`, the whole `1 2 2 3 2 1` looks like a hill and you print 6. The real hill starts at the second `2`: `2 3 2 1`, 4 readings.

**Example 4:** `1 2 1 2 1 2 1` → 3.

**Why this example?** Many tiny hills, each 3 readings, each sharing its valleys with its neighbours. It is the smallest pattern where sharing happens again and again.

Let's start from index 0 on Example 1 and look for hills by hand. Walk from the left and write each step as up, down or flat:

```
heights: 3  5  4  1  4  7  3  2  5  6  8  5  1
steps:     U  D  D  U  U  D  D  U  U  U  D  D
```

A hill is a run of `U` steps immediately followed by a run of `D` steps. The runs here are `U DD`, `UU DD` and `UUU DD`. Each gives a hill with (number of steps + 1) readings: `1 + 2 + 1 = 4`, `2 + 2 + 1 = 5`, `3 + 2 + 1 = 6`. The answer is 6.

That already looks like the solution. But let's first see what the straightforward ideas cost, and how to recognise the pattern quickly.

The recognition step. Which words point to which tool?

- **"neighbouring readings", "block"**: a contiguous subarray. Not pairs, not subsequences.
- **"strictly up and then strictly down"**: a shape made of 2 **runs**. A run of climbs that ends at the top, and a run of drops that starts at the top. Runs ending at each index are a **prefix-style** quantity (built left to right), and runs starting at each index are a **suffix-style** quantity (built right to left).
- **"longest"**: we want a maximum length, so we will compute 1 candidate per possible top and keep the largest.
- **The block length is not fixed.** So this is not a fixed window. And we are not asked for a sum, so prefix sums of values do not help directly. What helps is the same idea of carrying information from the left (and from the right) so each position is answered in O(1).

Observations:

- **Every hill has exactly 1 top.** So we can find every hill by looking at every reading as a possible top.
- **For a fixed top, the best hill is forced.** Extend the climb as far left as it goes and the drop as far right as it goes. Stopping early only makes it shorter, and it stays a hill as long as both sides have at least 1 step.
- **The climb to the left of `i` is a "how many in a row" count that grows by 1 from `i - 1` to `i`.** If `h[i] > h[i - 1]`, the climb into `i` is the climb into `i - 1` plus 1 step. Otherwise it is 0.
- **Valleys are shared.** The left end of a hill is a valley (or the route start) and can also be the right end of the hill before it.

### Brute force

The most direct idea: try every block `l..r` and check whether it is a hill.

```
best = 0
for l = 1 to n:
    for r = l + 2 to n:
        j = l
        while j < r and h[j + 1] > h[j]: j = j + 1      // climb
        top = j
        while j < r and h[j + 1] < h[j]: j = j + 1      // drop
        if j == r and top > l and top < r:
            best = max(best, r - l + 1)
print best
```

It is clearly correct: it follows the definition word for word. The check walks the block once: climb as far as possible, then drop as far as possible, and the block is a hill if the walk reaches `r` with a top strictly inside.

How slow is it? There are about `n^2 / 2` pairs `(l, r)`. For `n = 10^5` that is **5 · 10^9 pairs**, before counting the walk inside each one. On 1 long climb, each walk is long too, so the real count is closer to `n^3 / 6`. Even the pair count alone is several seconds of C++, and the limit is 1 second. Our big tests time this solution out by a wide margin.

### Better

Notice that for a fixed start `l`, the longest hill starting at `l` is forced. From `l`, the road must climb (a hill starts with a climb). Climb as far as it goes: if you stopped climbing early, the next step would still be a climb, not a drop, so you could not turn. Then drop as far as it goes. If both parts have at least 1 step, that walk is the longest hill starting at `l`.

```
best = 0
for l = 1 to n:
    r = l
    while r < n and h[r + 1] > h[r]: r = r + 1
    top = r
    while r < n and h[r + 1] < h[r]: r = r + 1
    if top > l and r > top: best = max(best, r - l + 1)
print best
```

This drops a whole loop. It is our `brute.py`, the checker for small tests, because it is short and easy to trust.

But it is still O(n^2) in the worst case. Think of 1 long climb of 10^5 readings followed by a short drop. Every start inside the climb walks all the way to the end. That is about `1 + 2 + ... + 10^5 = 5 · 10^9` steps. In C++ we measured about 2 seconds on such a test, against a limit of 1 second.

> **Note:** "From every start, walk right" is the usual hidden O(n^2). Ask yourself: when I start at `l + 1`, am I walking over the same readings I just walked from `l`? Here, yes: the climb from `l + 1` is the climb from `l` minus 1 step. That repeated work is what the optimal solution removes.

### Optimal

Turn the walk inside out. Instead of starting at the left end and walking, **stand on the top** and ask 2 questions:

1. How many climbing steps end exactly at `i`? Call it `up[i]`.
2. How many dropping steps start exactly at `i`? Call it `down[i]`.

Both can be filled in with 1 pass each, because each one grows from its neighbour:

```
up[1] = 0
for i = 2 to n:
    up[i] = (h[i] > h[i - 1]) ? up[i - 1] + 1 : 0

down[n] = 0
for i = n - 1 down to 1:
    down[i] = (h[i] > h[i + 1]) ? down[i + 1] + 1 : 0
```

`up` is built left to right, like a prefix count that resets to 0 whenever the run breaks. `down` is the mirror image, built right to left, like a suffix count.

Now every reading `i` with `up[i] > 0` and `down[i] > 0` is a top. Its hill reaches `up[i]` readings to the left and `down[i]` readings to the right, so it has `up[i] + down[i] + 1` readings. The answer is the largest such value, or 0 if no reading is a top.

Let's fill the arrays for Example 1, from index 0:

```
i:      1  2  3  4  5  6  7  8  9 10 11 12 13
h:      3  5  4  1  4  7  3  2  5  6  8  5  1
up:     0  1  0  0  1  2  0  0  1  2  3  0  0
down:   0  2  1  0  0  2  1  0  0  0  2  1  0
```

Check a few by hand. `up[6] = 2`: `1 < 4 < 7`, 2 climbing steps end at the 7. `down[2] = 2`: `5 > 4 > 1`, 2 dropping steps start at the 5. `up[4] = 0`: the 1 is lower than the 4 before it, so no climb ends there. `down[4] = 0`: the 1 is lower than the 4 after it, so no drop starts there. The valley has both 0.

The tops are the readings where both are positive:

- `i = 2` (height 5): `1 + 2 + 1 = 4`. Best 4.
- `i = 6` (height 7): `2 + 2 + 1 = 5`. Best 5.
- `i = 11` (height 8): `3 + 2 + 1 = 6`. Best 6.

We print 6, the same as the step pattern `U DD`, `UU DD`, `UUU DD`.

Notice what happened to the shared valleys. The `1` at position 4 is the end of the first hill (it is inside `down[2]`) and the start of the second (it is inside `up[6]`). The arrays never "use up" a reading. Each top looks left and right independently, so sharing just works.

Example 3, `1 2 2 3 2 1 4`:

```
i:      1  2  3  4  5  6  7
h:      1  2  2  3  2  1  4
up:     0  1  0  1  0  0  1
down:   0  0  0  2  1  0  0
```

At the flat step, `h[3] > h[2]` is false, so `up[3] = 0`. The climb restarts from position 3. The only top is `i = 4`: `1 + 2 + 1 = 4`. Correct.

Example 2, `1 2 3 4 5`: every `down` is 0, so there is no top and the answer is 0.

**Why is it correct?** By induction on `i`, `up[i]` is the length (in steps) of the longest strictly climbing block that ends at `i`: if the last step climbs, that block is the one ending at `i - 1` plus 1 step; if not, it is empty. The same holds for `down[i]` from the right. Every hill has a unique top `t`, and the longest hill with top `t` uses the full climb into `t` and the full drop out of `t`, which have `up[t]` and `down[t]` steps. It is a hill exactly when both are at least 1. So the maximum of `up[t] + down[t] + 1` over valid tops is the longest hill, and if there is no valid top, there is no hill and 0 is right.

Now the tempting wrong turns.

The first is `≥` instead of `>`. It is easy to write `h[i] >= h[i - 1]` without thinking, especially if your last problem allowed ties. On Example 1 it still prints 6. **But this gives the wrong answer!** On Example 3 it treats `2 2` as a climb, so `up` at the 3 becomes 3, and it prints 6. The statement says strictly, and a flat road is not a hill. The lesson: when a definition says "strictly", turn that word into `<` or `>` immediately and test an input with equal neighbours.

The second is forgetting "both sides". If you take every `i` with `up[i] > 0` **or** `down[i] > 0`, a road that only climbs scores `n`. Example 2 prints 5 instead of 0. A one-sided block is a slope, not a hill.

The third is a **one-pass scan** that loses the shared valley. A popular O(n) trick keeps 2 counters, `up` and `down`, while walking once. When a climb starts right after a drop, a new hill begins, so you reset both counters. The trap is the order: if you reset and then forget to count the current climbing step (or reset 1 step too late), the new hill starts 1 reading after its real start. On Example 1, the second hill comes out as `4 7 3 2` (4 readings) and the third as `5 6 8 5 1` (5), so it prints 5 instead of 6. The two-array version avoids the problem completely, because it never resets a hill by hand.

> **Note:** If you write the one-pass version, test it on `1 2 1 2 1` (answer 3) and on Example 1 (answer 6). Both have hills that begin exactly where the previous one ended. If either is off by 1, your reset forgets the step into the new hill.

For the record, here is the one-pass version done right, because interviewers often ask for O(1) space. Keep 2 counters, `u` and `d`, for the current hill. For each step from `i - 1` to `i`:

- **Climb** (`h[i] > h[i - 1]`): if `d > 0`, the previous hill is over and the valley `i - 1` starts a new one, so set `u = 0, d = 0`. Then, in every case, `u = u + 1`.
- **Drop** (`h[i] < h[i - 1]`): if `u > 0`, we are on the way down a hill, so `d = d + 1`. If `u = 0`, there is no climb behind us, so this drop belongs to no hill; leave `d` at 0.
- **Flat** (`h[i] == h[i - 1]`): set `u = 0, d = 0`.
- After the step, if `u > 0` and `d > 0`, the current hill has `u + d + 1` readings; compare it with the best.

Hand run on Example 4, `1 2 1 2 1 2 1`: the steps are U D U D U D. After U: `u = 1`. After D: `d = 1`, hill of 3. After U: `d > 0`, so reset, then `u = 1`. After D: `d = 1`, hill of 3. The same twice more. The answer is 3, and every hill correctly starts at the shared valley. The only difference from the wrong version is the word "then" in the climb rule: reset **and then** count the step.

There is also a tempting shortcut: "find the highest reading and expand around it". The highest reading is not always the top of the longest hill. In Example 1 the highest reading is 8 and it happens to be right, but in `9 10 9 1 2 3 4 5 4` the highest is 10 with a hill of 4 readings (`9 10 9 1`), while the hill around 5, `1 2 3 4 5 4`, has 6 readings. Every top must be considered.

**C++: 2 passes and a scan over tops.**

```cpp
vector<int> up(n, 0), down(n, 0);
for (int i = 1; i < n; i++)
    if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
for (int i = n - 2; i >= 0; i--)
    if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
int best = 0;
for (int i = 0; i < n; i++)
    if (up[i] > 0 && down[i] > 0)
        best = max(best, up[i] + down[i] + 1);
cout << best << "\n";
```

The arrays are 0-based here. `up[0]` and `down[n - 1]` stay 0, which is right: nothing climbs into the first reading, and nothing drops out of the last. With `n = 1` the loops do nothing and the answer is 0.

**Java: the same with `int[]`.**

```java
int[] up = new int[n], down = new int[n];
for (int i = 1; i < n; i++)
    if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
for (int i = n - 2; i >= 0; i--)
    if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
int best = 0;
for (int i = 0; i < n; i++)
    if (up[i] > 0 && down[i] > 0)
        best = Math.max(best, up[i] + down[i] + 1);
System.out.println(best);
```

New `int[]` arrays in Java start filled with 0, so the "else 0" case needs no line. Heights up to 10^9 fit in an `int`, but the reference stores them as `long`, which costs nothing and stays safe if the limits ever grow.

## Writing The Solution

The idea is clear, so the checks are about edges:

- Are both comparisons strict, `>` in both passes?
- Does `up` go left to right and `down` right to left?
- Does a top need **both** `up[i] > 0` and `down[i] > 0`?
- Is the length `up[i] + down[i] + 1` (readings), not `up[i] + down[i]` (steps)?
- Does `n = 1` or `n = 2` give 0 without touching an index outside the array?
- Does the answer start at 0, so "no hill" prints 0?

[[code-tabs]]

All 5 programs build `up` and `down` in 2 passes and then scan for tops. C keeps the 3 arrays as static globals of size 10^5. The answer is at most 10^5, so it fits in a 32-bit integer, and the heights are only compared, never added.

## Testing / Reflection

Let's run the code on Example 1 and watch each top turn into a hill length.

[[visual:hill-dry-run]]

After the 2 scans, the arrays are `up = 0 1 0 0 1 2 0 0 1 2 3 0 0` and `down = 0 2 1 0 0 2 1 0 0 0 2 1 0`. The tops are the readings 5, 7 and 8, with hills of 4, 5 and 6 readings. The best ends at 6.

**Time complexity:** O(n). 3 passes of `n` steps each, about 3 · 10^5 simple steps for `n = 10^5`. The O(n^2) walk from every start needs up to 5 · 10^9 steps, and the check-every-block brute force even more.

**Space complexity:** O(n) for the 2 run arrays. The one-pass version needs O(1), at the cost of trickier resets.

Interesting observations:

- **A shape made of runs is answered by run lengths.** "Climb, then drop" is 2 runs that meet at a top; `up` and `down` measure them at every index.
- **Left-to-right and right-to-left passes are prefix and suffix ideas.** The same pattern gives "product of all others" with prefix and suffix products, and "nearest smaller to the left and right" later in the course.
- **Look from the special point.** Every hill has exactly 1 top. Iterating over tops instead of over (start, end) pairs removes a whole loop.
- **Sharing is free when nothing is consumed.** The 2-array method never marks a reading as used, so shared valleys need no special case.
- **"Strictly" is an operator.** Equal neighbours must break both runs.

How we tested it:

- The O(n^2) walk from every start checked every small test.
- Inputs with flat steps (in the climb, at the top, in the drop) catch `≥`.
- Inputs that only climb, only drop, or form a valley (answer 0) catch the one-sided mistake.
- Long chains of hills that share valleys catch the one-pass reset bug.
- 1 climb of 10^5 readings with a 2-step drop at the end makes the walk-from-every-start solution do about 5 · 10^9 steps, and the check-every-block brute force far more.
- `n = 1`, `n = 2` and the smallest hill `1 5 2` cover the small edges.

Common mistakes:

- Using `≥` or `≤`, so flat steps join runs.
- Accepting a block with only a climb or only a drop.
- Printing steps (`up + down`) instead of readings (`up + down + 1`).
- Resetting a one-pass scan at a valley and losing the valley itself.
- Expanding only around the highest reading.
- Reading `h[i - 1]` with `i = 0`, or `h[i + 1]` with `i = n - 1`.

Related problems in this chapter: `cheapest-k-day-pass` (a block of fixed length; here the length is free), `balanced-attendance-prefix` (a running value carried from the left), and `farthest-cheaper-earlier-day` (a prefix minimum from the left and a suffix maximum from the right, the same "both sides" idea).

Interview follow-ups:

- **Can you do it in O(1) extra space?** Yes, with the one-pass scan: keep `up` and `down` counters, reset both on a flat step, and when a climb follows a drop, reset and then count the current step as `up = 1`.
- **What if a flat top is allowed, like `1 3 3 2`?** Add a third run for the flat part at the top; the hill length becomes `up + flat + down + 1`.
- **What if you must print the start and end of the longest hill?** For the best top `t`, the block is `t - up[t]` to `t + down[t]`. On ties, decide a rule (for example the leftmost) and compare with `>` so the first one stays.
- **What if they ask for the number of hills, not the longest?** Count the tops: each top gives exactly 1 maximal hill.
- **What about the longest valley (down, then up)?** Swap the comparisons: `down` into `i` from the left and `up` out of `i` to the right.

**Revision card:** `up[i]` = strict climbs ending at `i` (left to right), `down[i]` = strict drops starting at `i` (right to left); a top has both > 0; hill = `up[i] + down[i] + 1`; answer = max or 0; O(n).

**When the shape is "rises, then falls", stand on the top and measure the run on each side; 2 passes replace every walk.**
