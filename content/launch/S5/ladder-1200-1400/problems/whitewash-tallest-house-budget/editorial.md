## Problem

**`n` houses stand in a row with heights `h[i]`. A run of houses `l..r` costs `(tallest house in the run) × (number of houses)`. Print the length of the longest run that costs at most `B`, and its 1-based start (the leftmost on ties), or `0 0` if no house fits.**

```text
Input              Output
7 12               3 2
6 2 3 1 4 2 1
```

Runs of 4 houses all cost 16 or more. The run `2 3 1`, houses 2 to 4, costs `3 × 3 = 9`. Three other runs of 3 houses also fit (they cost 12), but house 2 is the leftmost start.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. The clue "the longest run of neighbours with a rule that gets harder as the run grows" points to **two pointers** (a sliding window that can stretch and shrink). The second clue, "the tallest in the run", needs the **maximum of a moving window**, which is the monotonic deque. Two S5 tools, working together.

Let's break the statement into its **key parts**:

- A run is a block of **neighbouring** houses `l..r`.
- Its cost is the **maximum** height in the block times the **length** of the block.
- We want the **longest** block with cost at most `B`.
- Ties: the **leftmost** start.
- No block fits: print `0 0`. That happens exactly when every house alone costs more than `B`.
- Up to `200000` houses, heights up to `10^9`, `B` up to `10^18`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<int, int> longestRun(const vector<long long>& h, long long budget);  // {length, 1-based start}
```

### Questions about the input

- Can one house cost more than `B`? **Yes.** Then no run may contain that house.
- Can `B` be huge? **Yes**, up to `10^18`. Read it as a 64-bit number.
- Are heights sorted? **No.** They are in the order along the gali.

### Questions about the output

- Two numbers? **Yes**: the length and the start.
- Is the start 1-based? **Yes.** House 1 is the first house.
- What if nothing fits? **`0 0`.**
- Ties? **The leftmost start.** This is easy to get wrong with one character, `>` against `>=`.

### Questions about the speed

- How many runs are there? About `n^2 / 2`, `2 · 10^10` for `n = 200000`. **Too many** to check each one.
- Can one pass do it? **Yes**, if the start only moves forward. That is the two-pointer property, and we will prove it below.
- Can a cost overflow? **Yes.** `10^9 × 200000 = 2 · 10^14` does not fit in 32 bits.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
B = 12, h = 6 2 3 1 4 2 1   ->  3 2
```

**Why this example?** It is the first sample. The tall house 6 at the very start makes every run that contains it expensive, so the start must move past it. Later, the 4 makes all runs of 4 houses too expensive. Several runs of length 3 tie, which tests the leftmost rule.

```text
B = 6, h = 1 1 7 2 2 9 1 1   ->  2 1
```

**Why this example?** It is the second sample. The houses 7 and 9 cost more than `B` all alone, so they split the gali into three parts. Each part has 2 houses and fits, so all three tie, and the answer is the leftmost, house 1. A code that keeps the last tie prints `2 7`.

```text
B = 9, h = 9 1 1 1 1 1   ->  5 2
```

**Why this example?** After the tall house leaves the run, the run is priced by the low houses again: five houses of height 1 cost 5. A code that remembers "the tallest house so far" and never lowers it still prices the run at 9 and finds only 1 house. The window maximum must be able to go **down**.

### Which tool, and why

Two facts make this a two-pointer problem. First, if a run fits the budget, every run **inside** it fits too: its tallest house is not taller, and it is shorter. Second, as a consequence, when the right end moves right, the best start for it can only stay or move right. So one left pointer and one right pointer, each moving only forward, visit everything we need. Inside that window we need the **maximum**, and the window's left end moves, so a plain running maximum is not enough. A **monotonic deque** gives the maximum of a sliding window in amortized O(1), and the window here slides with variable width, which the deque handles the same way. Both tools are from S5; together they give O(n).

### Brute force

Try every start, and walk right from it:

```text
best = (0, 0)
for l in 1 .. n:
    mx = 0
    for r in l .. n:
        mx = max(mx, h[r])
        if mx * (r - l + 1) > B: break
        if r - l + 1 > best length: best = (r - l + 1, l)
```

It is correct: for each start, the costs only grow as `r` moves right, so once a run is too expensive, every longer run from the same start is too. Our `brute.py` is even simpler: it tries every pair `l, r`. But when `B` is large, nothing ever breaks, and each start walks to the end: about `2 · 10^10` steps for `n = 200000`. Our C++ version of this takes about 20 seconds on such a test.

### Optimal

**Step 1: shorter runs inside a good run are good.** Take a run `l..r` with cost at most `B`. For any `l ≤ l2 ≤ r2 ≤ r`, the tallest house in `l2..r2` is at most the tallest in `l..r`, and the length is at most `r - l + 1`. Both factors are positive, so the cost of `l2..r2` is at most the cost of `l..r`, so at most `B`.

**Step 2: the best start never moves left.** For each end `r`, let `L(r)` be the smallest start such that `L(r)..r` fits (or `r + 1` if even house `r` alone does not fit). Claim: `L(r + 1) ≥ L(r)`. Suppose not: `L(r + 1) < L(r)`, so the run `L(r + 1)..r + 1` fits. By Step 1, the shorter run `L(r + 1)..r` inside it also fits. But that run starts before `L(r)`, which contradicts the choice of `L(r)` as the smallest start for `r`. So the start never moves left.

**Step 3: two pointers.** Keep `l` and move `r` from left to right. After adding house `r`, move `l` right while the run `l..r` costs more than `B`. When the loop stops, `l` is exactly `L(r)`, because every start before it was already too expensive for some earlier end, and by Step 1 it stays too expensive. The best run ending at `r` is `l..r`. Keep the longest of these.

**Step 4: the tallest house of `l..r`, fast.** The cost needs `max(h[l..r])`, and both ends move. We keep a deque `dq` of indexes such that:

- the indexes in `dq` are inside `l..r` and increase from front to back;
- their heights **fall** from front to back.

So the front is the tallest house of the run. When house `r` arrives, every index at the back with a height `≤ h[r]` can never be the maximum again (house `r` is at least as tall and stays in the window longer), so we pop them and push `r`. When `l` moves past the front index, the front leaves. Each index is pushed once and popped once, so all deque work is O(n) in total.

```text
l = 0; best = (0, 0)
for r in 0 .. n - 1:
    pop back while h[back] <= h[r]; push r
    while l <= r and h[front] * (r - l + 1) > B:
        if front == l: pop front
        l += 1
    if r - l + 1 > best length: best = (r - l + 1, l + 1)
```

**Step 5: ties and the empty case.** We update the answer only when a run is **strictly** longer. Runs of the same length are met in order of their end `r`, and for equal lengths a smaller end means a smaller start. So the first longest run we meet is the leftmost one. If no house fits, the length stays 0 and the start stays 0, which is exactly `0 0`.

The `l <= r` test in the inner loop matters when house `r` alone is too tall. Then `l` moves to `r + 1`, the window is empty, and the deque is empty too (its last index `r` left the front). The loop must stop there and not read `h[front]` from an empty deque.

### Hand run of the first sample

`B = 12`, `h = 6 2 3 1 4 2 1` (0-based indexes inside the code, 1-based houses in the output).

```text
r = 0: dq = 0          cost 6 * 1 = 6     fits, best = (1, 1)
r = 1: dq = 0 1        cost 6 * 2 = 12    fits, best = (2, 1)
r = 2: dq = 0 2        cost 6 * 3 = 18 -> front 0 == l: drop, l = 1
                       cost 3 * 2 = 6     fits
r = 3: dq = 2 3        cost 3 * 3 = 9     fits, best = (3, 2)
r = 4: dq = 4          cost 4 * 4 = 16 -> l = 2; cost 4 * 3 = 12 fits
r = 5: dq = 4 5        cost 4 * 4 = 16 -> l = 3; cost 12 fits
r = 6: dq = 4 5 6      cost 4 * 4 = 16 -> l = 4; cost 12 fits
answer: 3 2
```

At `r = 2` the height 3 pushes out the 2 at index 1, because a house of height 2 to the left of a house of height 3 can never be the tallest again. At `r = 4` the 4 pushes out everything. The best stays `(3, 2)`, because the later runs of length 3 are not strictly longer.

### Hand run of the second sample

`B = 6`, `h = 1 1 7 2 2 9 1 1`. This one shows the empty window.

```text
r = 0: dq = 0        cost 1 * 1 = 1      best = (1, 1)
r = 1: dq = 0 1      cost 1 * 2 = 2      best = (2, 1)
r = 2: dq = 2        cost 7 * 3 = 21 -> l = 1: 7 * 2 = 14 -> l = 2: 7 * 1 = 7
                     front 2 == l: drop, l = 3   (empty window: l > r)
r = 3: dq = 3        cost 2 * 1 = 2
r = 4: dq = 4        cost 2 * 2 = 4      length 2, not longer
r = 5: dq = 5        cost 9 * 3 = 27 -> ... -> drop, l = 6 (empty again)
r = 6: dq = 6        cost 1 * 1 = 1
r = 7: dq = 6 7      cost 1 * 2 = 2      length 2, not longer
answer: 2 1
```

At `r = 2` the start walks over three houses: the two 1s, and then the 7 itself, because even the run with only the 7 costs 7. The deque front is the 7 (index 2), and it leaves exactly when `l` moves past index 2. The window is then empty, and the `l <= r` test stops the inner loop before it reads the front of an empty deque. The two later runs of length 2 are not strictly longer, so `(2, 1)` stays.

### The deque, step by step on its own

It helps to see the deque without the budget. For the heights `4 2 3 3 1`:

```text
push 0 (4):  dq = 0             front height 4
push 1 (2):  dq = 0 1           2 < 4, keep both
push 2 (3):  pop 1 (2 <= 3)     dq = 0 2
push 3 (3):  pop 2 (3 <= 3)     dq = 0 3
push 4 (1):  dq = 0 3 4         heights 4 3 1, falling
```

Index 1 (height 2) left as soon as a taller house came after it: from then on, any window that contains house 1 and reaches the current end also contains that taller house, so house 1 can never be the tallest. That is the whole reason the deque stays short and fast. If the start now moves past index 0, the front leaves and the tallest becomes 3 at once, with no search.

### Wrong turns

**Wrong turn 1: a running maximum.** It is tempting to keep `mx = max(mx, h[r])` and use it as the cost's height. It is right for the brute force (where `l` is fixed), but in the two-pointer loop the left end moves, and the tallest house can leave the window. Then `mx` is too big forever. On `9 1 1 1 1 1` with `B = 9`, the 9 leaves at once, but `mx` stays 9, so the code finds only runs of length 1 and prints `1 1` instead of `5 2`.

**Wrong turn 2: an `int` cost.** In Java and C++, `h[front] * (r - l + 1)` with two `int`s is computed in `int`. Heights near `10^6` and runs of `50000` houses give `5 · 10^10`, which wraps round, often to a small or negative number that looks cheaper than `B`. Then the code accepts a run that is far too expensive. Cast one factor to `long` first.

**Wrong turn 3: `>=` on ties.** Writing `if (len >= bestLen)` keeps the **last** longest run. The second sample catches it: it prints `2 7`.

**Wrong turn 4: restarting the window.** "When the run gets too expensive, start again from house `r`." That throws away good starts in between. Take `3 1 1 1` with `B = 6`. The run `3 1` costs 6 and fits; adding the next 1 costs 9, so the restart jumps to the third house and later finds `1 1`. It prints `2 1`. But the run `1 1 1`, houses 2 to 4, costs 3 and is longer: the answer is `3 2`. The good start was the house right after the tall one, and only moving `l` one step at a time finds it.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is house `r` pushed before the cost check? Yes, the run `l..r` includes it.
- Are smaller **or equal** heights popped from the back? Yes. Keeping equal heights is also correct; popping them keeps the deque shorter.
- Is the front dropped exactly when it equals `l` and `l` moves? Yes.
- Is the cost computed in 64 bits? Yes.
- Does the inner loop stop at an empty window (`l <= r`)? Yes.
- Is the update strict (`>`)? Yes, for the leftmost tie.

A few notes on the languages:

- **C++**: `deque<int>` for indexes, and `h[dq.front()] * (long long)(r - l + 1)` for the cost.
- **Java**: an `int[]` deque with `head` and `tail`, and `(long)` on the length.
- **Python**: `collections.deque`; integers never overflow.
- **C**: an `int` array as the deque, `long long` for the cost and `B`.
- **JavaScript**: `B` can be `10^18`, above `2^53`, so it is a `BigInt`. A cost is at most `2 · 10^14`, which is exact as a plain number, and it is turned into a `BigInt` only for the compare.

[[code-tabs]]

The code is the sliding window maximum from the monotonic deque chapter, with a left end that moves by a rule instead of by a fixed width.

## Testing / Reflection

Let's watch the code on the first sample: the start moving right when the run gets too expensive, the tall house leaving the front of the deque, and the best run growing.

[[visual:whitewash-dry-run]]

### What is the time complexity?

`r` moves `n` times. `l` moves at most `n` times in total, because it never moves back. Every index is pushed into the deque once and popped at most once (from the back or the front). Every check of the inner loop either moves `l` or ends the loop. So the **time complexity** is O(n): for `n = 200000`, a few hundred thousand steps against `2 · 10^10` for the brute force.

### What is the space complexity?

O(n) for the deque in the worst case: with falling heights no index is ever popped from the back, so all of them can sit in the deque at once. Rising heights are the opposite case: every new house pops everything, and the deque never holds more than one index.

### Why the inner `while` is not O(n^2)

A `while` loop inside a `for` loop looks quadratic. Count differently: each pass of the inner loop moves `l` one step right, and `l` can move at most `n` steps in the whole run. So all inner passes together are at most `n`. This is the same amortized argument as for the deque itself, and as for every two-pointer method: charge each step to the pointer that moves, and each pointer moves at most `n` times.

### Reading the code once more

The two `while` loops have different jobs. The first one (at the back of the deque) keeps the deque's order when a new house arrives. The second one (the start) keeps the run within the budget. They touch different ends of the deque, and the second one only removes the front when the front index **is** `l`. If you dropped the front whenever the cost was too high, you could drop the tallest house while it is still inside the run.

The answer uses `l + 1` because the output is 1-based. Mixing 0-based and 1-based starts is one of the most common reasons for a wrong answer on a correct idea, so print the first sample and check it before anything else.

### Why the slow idea is really slow

With `B = 10^18` and heights below 1000, every run fits, so the brute force never breaks. Start 1 walks 200000 houses, start 2 walks 199999, and so on: `n (n + 1) / 2 ≈ 2 · 10^10` steps, each with a `max` and a multiplication. That is about 20 seconds in C++ on our judge. The two pointers do `r` 200000 times and `l` never moves at all: the whole gali is one run.

### When two pointers are allowed, and when not

Two pointers are a strong tool, but they need the property from Step 1: **a good window stays good when it shrinks**. Before you use them, check it with one question: "if I remove a house from either end, can the run become worse?" Here the answer is no, because the tallest house can only get lower or stay, and the length gets shorter.

Change the cost a little and the property can break. Suppose the rent were `(tallest house) × (length)` **minus** a discount of 10 rupees per house shorter than the tallest one. Now removing a short house removes a discount, and a shorter run can cost **more**. The start could need to move back, and two pointers would give wrong answers. In such a case you fall back to something slower, like a binary search on the answer or checking each start with a better structure. The habit to build: name the monotone property out loud before writing the two loops.

### Interesting observations

- Only the window's **start** is monotone, not the answer. A single tall house can split the gali in two, and the best run can be on either side of it, far from where the window was a moment ago.
- If every house has the same height `x`, the answer is simply `min(n, B / x)` houses from house 1 (or `0 0` if `x > B`). That is a quick test for your code.
- If the cost were the **sum** of the heights instead of the maximum times the length, the same two pointers work, with a running sum instead of a deque. The deque is needed only because a maximum cannot be "un-added" when a house leaves.
- A binary search on the length also works: "is there a run of length `k` that fits?" is monotone in `k` (Step 1), and for a fixed `k` the window maximum gives the answer in O(n). That is O(n log n), slower but a good check.

### Quick checks on any answer

- The run you print must really fit: recompute `max × length` for it.
- The run one house longer at either end must not fit, or must not exist; otherwise it was not the longest.
- For all-equal heights the answer is `min(n, B / x)` from house 1.
- If some house fits alone, the answer length is at least 1.
- The printed start plus the length minus 1 must be at most `n`: the run must end inside the gali.

### How our anti tests are built

- **Huge budget**: `B = 10^18` with 200000 low houses. Every run fits, so every start walks to the end in the brute force: TLE.
- **Low houses with rare tall spikes**: the window keeps losing its tallest house, which breaks a running maximum.
- **Equal heights near `10^6`** with `B = 5 · 10^10`: the true runs have 50000 houses, and longer runs cost `10^11`, which wraps in `int` and looks cheap.
- **Blocks of equal heights**: many runs tie for the longest, against `>=`.

### How to test your own code

Compare with the brute force on thousands of random small tests with heights from 1 to 10 and budgets around the average height times a few houses. Add tests where every house is too tall, where all houses are equal, and where one tall house sits in the middle. Then run one big test with `B = 10^18` for speed.

### Common mistakes

Most mistakes are in the window, not in the idea.

- A running maximum that never goes down.
- An `int` cost, or reading `B` into an `int`.
- `>=` instead of `>` for the best run.
- Dropping the deque front when the cost is too high, not when the front index leaves.
- Forgetting `l <= r`, and reading an empty deque.
- 0-based starts in the output.
- Restarting the window instead of moving `l` one step at a time.

### Edge cases our tests check

One house that fits and one that does not, two houses where only one fits, the biggest budget with the tallest houses, only a short house in the middle fitting, every house too tall, an exact fit for the whole gali and a fit one rupee short, a tall house at the start and at the end, ties between short runs, rising heights, blocks of equal heights, spikes, a valley shape, and equal heights where the `int` product wraps.

### Where this shows up for real

Many costs are "the worst element times the count": renting equipment sized for the biggest item in a batch, paying a delivery van by its largest parcel and the number of stops, or a hall booked for a group that must fit its tallest banner. "Longest batch within a budget" is then this exact window. The same two-pointer-plus-deque pattern also answers "longest stretch where the maximum minus the minimum is at most `k`", which is the steady-batter problem in the monotonic deque chapter.

### Interview follow-ups

- "Print the number of runs that fit." For each `r`, every start from `l` to `r` fits (Step 1), so add `r - l + 1`. Use 64 bits: the count can reach `2 · 10^10`.
- "The cost is `(tallest - shortest) × length`." Keep two deques, one for the maximum and one for the minimum. The monotone property still holds.
- "Houses can be repainted (heights change) between questions." The window idea breaks; a segment tree for range maximum plus a binary search per start is the next tool.
- "Find the cheapest run of exactly `k` houses." That is a fixed-size sliding window maximum: the plain monotonic deque.
- "The gali is a circle." Double the array and limit the run length to `n`.

**Reflection: when a rule only gets harder as a window grows, the best start can only move forward, and two pointers visit every useful window in one pass. If the rule needs the window's maximum, a monotonic deque supplies it, and counting each pointer step once keeps the whole thing O(n).**
