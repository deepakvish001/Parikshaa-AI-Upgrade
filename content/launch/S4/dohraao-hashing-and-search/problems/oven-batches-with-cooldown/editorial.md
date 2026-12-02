## Problem

**Given `n` batches with types and a rest gap `c`, a tandoor bakes 1 batch per minute, and 2 batches of the same type must be at least `c + 1` minutes apart (idle minutes allowed). Print the fewest minutes needed to bake everything.**

```
Input:
7 2
5 5 5 9 9 3 9

Output:
8
```

Types 5 and 9 have 3 batches each, type 3 has 1. The order `5, 9, 3, 5, 9, idle, 5, 9` takes 8 minutes: each 5 is 3 minutes after the one before it (2 other minutes in between), and so is each 9. With 7 minutes it cannot be done.

## Understand The Problem

This is a timed checkpoint problem, and the statement is a story about a wedding kitchen. No technique is named. Let's first pin the rules down exactly, because an off-by-one in the rules is an off-by-one in the answer.

- The tandoor bakes **1 batch per minute**. A minute can also be **idle**.
- If a batch of type `x` is baked in minute `m`, the next batch of type `x` can be baked in minute `m + c + 1` at the earliest. So 2 batches of the same type are at least `c + 1` minutes apart, with at least `c` other minutes in between.
- Different types never block each other.
- We choose the order freely. We want the smallest `T` such that everything is baked in minutes `1..T`.

Here is Sample 1 as a timeline, with `c = 2`:

| minute | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| batch | 5 | 9 | 3 | 5 | 9 | idle | 5 | 9 |

The 5s are in minutes 1, 4, 7: gaps of 3 = `c + 1`. The 9s are in minutes 2, 5, 8: also gaps of 3. Minute 6 is idle, because the only batches left are a 5 (allowed from minute 7) and a 9 (allowed from minute 8).

> **Note:** "At least `c` minutes between" means the next batch is at `m + c + 1`, not `m + c`. Write 1 tiny case by hand (`c = 1`, 2 batches of 1 type: minutes 1 and 3, answer 3) before you trust any formula.

The shape of the solution, before we know it:

```
read n, c and the types -> count the batches of each type -> combine the counts into 1 number -> print it
```

### Questions about the input

- How many batches? **From 1 to `2 · 10^5`.**
- How big is the gap? **From 0 to `10^9`.** With `c = 0` there is no waiting at all.
- What is a type? **A number from 1 to `10^9`.** It is only a label: what matters is which batches share a type. Because labels go up to `10^9`, we count them in a **hash map**, not in an array indexed by type.
- Is the order of the batches in the input meaningful? **No.** We may bake them in any order.

### Questions about the output

- What is printed? **1 integer, the fewest minutes.**
- How small? **At least `n`**, since the tandoor bakes 1 batch per minute.
- How big? With all `2 · 10^5` batches of 1 type and `c = 10^9`, the batches are at minutes `1, 1 + (10^9 + 1), ...`, and the last is at `(2 · 10^5 - 1) · (10^9 + 1) + 1`, about `2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. Sample 3 already gives `3000000004`, more than an `int` holds.

## Coming Up With The Solution

The chapter is a review of hashing, sorting, binary search and greedy. Let's read the clues.

- **"batch `i` is of type `t[i]`"**, **"a number that names the dish"**, up to `10^9` → the labels do not matter, only how often each label appears. That is a **frequency count in a hash map**.
- **"the same type ... at least `c` other minutes"** → the type with the most batches is the bottleneck: its batches must be spread out, whatever we do with the others.
- **"the fewest minutes"** with idle minutes allowed → a **greedy** question. For greedy answers we want 2 things: a **lower bound** that no schedule can beat, and a **schedule** that reaches it.
- **"the answer can reach `2 · 10^14`"** → 64-bit, and no minute-by-minute simulation.

Let's work some examples by hand.

**Example 1:** Sample 1, `c = 2`, types `5 5 5 9 9 3 9` → `8`.

**Why this example?** 2 types tie for the most batches (3 each). The tie costs an extra minute at the end: the last 5 and the last 9 cannot share a minute. It also has an idle minute in the middle.

**Example 2:** Sample 2, `c = 1`, types `1 2 3 1 2 4` → `6`.

**Why this example?** There are many types, so the gaps fill up with other batches and no minute is idle. The answer is simply `n = 6`, larger than what the most frequent type alone needs.

**Example 3:** Sample 3, `c = 10^9`, types `7 7 7 7` → `3000000004`.

**Why this example?** 1 type only, with a huge gap. Almost every minute is idle, so any minute-by-minute simulation dies, and `int` overflows.

**Example 4:** `c = 1`, types `4 4 5` → `3`.

**Why this example?** It is the smallest case where another type fills a gap: `4, 5, 4`. Without the 5 it would be `4, idle, 4`, also 3 minutes. Adding the 5 costs nothing.

Let's solve Example 1 by hand, minute by minute, always baking the allowed type with the most batches left.

- Minute 1: 5 and 9 both have 3 left. Bake 5. Next 5 allowed at minute 4.
- Minute 2: 9 has 3 left, allowed. Bake 9. Next 9 at minute 5.
- Minute 3: only 3 is allowed. Bake 3.
- Minute 4: 5 is allowed again. Bake 5 (next at 7).
- Minute 5: 9 is allowed. Bake 9 (next at 8).
- Minute 6: 5 waits until 7, 9 until 8. Idle.
- Minute 7: bake 5. Minute 8: bake 9.

8 minutes. Observations from the hand run:

- **The most frequent type sets a rhythm.** Its batches come every `c + 1` minutes. With `top` batches, its first and last are at least `(top - 1) · (c + 1)` minutes apart.
- **Every type tied with it adds 1 minute at the end.** The last 5 and the last 9 must be in different minutes, after the rhythm of `top - 1` rounds.
- **Other batches fill the gaps.** Type 3 sat in a gap and cost nothing.
- **When there are more batches than gap minutes, nothing is idle.** Then the answer is just `n`.

**Recap.** The schedule looks like `top - 1` rounds of `c + 1` minutes, then a short last round with 1 minute per tied type. The others fill the holes. If they overflow the holes, the rounds just get longer and the answer is `n`.

**A wrong turn first.** Counting the rhythm as "`c` minutes per round" gives `(top - 1) · c + ties`. On Example 1 that is `2 · 2 + 2 = 6`, and with `n = 7` the answer would be 7. **But this gives the wrong answer!** The answer is 8. A round is the batch itself plus `c` rest minutes: `c + 1` minutes. **Lesson: when a rule says "at least `c` in between", the period is `c + 1`. Check it on a 2-batch case by hand.**

**A second wrong turn.** With the round length right, it is tempting to finish with "`+ 1` for the last batch": `(top - 1) · (c + 1) + 1`. On Example 1 that gives `2 · 3 + 1 = 7`. **But this gives the wrong answer!** Both 5 and 9 have a third batch, and they cannot share minute 7. **Lesson: when several types share the maximum, each of them needs its own minute in the last round. Count the ties.**

### Brute force

The plain way simulates the kitchen: minute by minute, bake the allowed type with the most batches left, or stay idle.

```
left[type] = count of each type, ready[type] = 1
minute = 0, done = 0
while done < n:
    minute += 1
    best = the type with ready[type] <= minute and the most batches left
    if there is none: continue          (an idle minute)
    left[best] -= 1, ready[best] = minute + c + 1, done += 1
print minute
```

Is this greedy correct? Yes (we checked it against an exhaustive search over all schedules on thousands of tiny inputs, and the optimal section below proves the answer it reaches). Taking the type with the most batches left keeps the bottleneck type moving as early as possible.

**Why "the most batches left" and not "any allowed type"?** A simpler simulation bakes any allowed type. Take `c = 1` and types `1 1 1 2 2`. If it starts with 2, it can go `2, 1, 2, 1, idle, 1`: 6 minutes, because the three 1s are left to the end and must rest between them. Starting with the most frequent type gives `1, 2, 1, 2, 1`: 5 minutes, and the formula agrees, `(3 - 1) · 2 + 1 = 5`. The bottleneck type must start early and never be kept waiting while it is allowed. A greedy that ignores the counts is not just slow, it is wrong.

How slow is it? It loops once per minute, and the answer can be about `2 · 10^14` minutes, almost all of them idle. Even skipping the idle minutes, each step scans every type. Our C++ version, which scans all types each minute, runs for more than 10 seconds on the large tests against a 1 second limit, and for Sample 3 alone it would loop `3 · 10^9` times. A version that jumps over idle minutes is a fine checker for small tests; that is our brute force.

Where is the waste? The simulation decides, minute by minute, things that only depend on the counts. The answer is fixed by 3 numbers: `n`, the largest count `top`, and how many types have it.

### Optimal

**Step 1: count.** Put every type in a hash map and count its batches. Let `top` be the largest count and `ties` the number of types whose count is `top`.

**Step 2: the formula.**

```
answer = max(n, (top - 1) * (c + 1) + ties)
```

Sample 1: `top = 3`, `ties = 2`, `c = 2`: `(3 - 1) · 3 + 2 = 8`, and `max(7, 8) = 8`.
Sample 2: `top = 2`, `ties = 2`, `c = 1`: `1 · 2 + 2 = 4`, and `max(6, 4) = 6`.
Sample 3: `top = 4`, `ties = 1`, `c = 10^9`: `3 · 1000000001 + 1 = 3000000004`.
Example 4: `top = 2`, `ties = 1`, `c = 1`: `1 · 2 + 1 = 3`, and `max(3, 3) = 3`.

**Why can no schedule do better? (the lower bound)** 2 reasons, and the answer must respect both.

1. The tandoor bakes 1 batch per minute, so `n` batches need at least `n` minutes.
2. Take the `ties` types with `top` batches. Each of them has a first batch, and these first batches are in **different** minutes, all at least 1. So the latest of those first batches is at minute `ties` or later. That type still has `top - 1` batches after its first, each at least `c + 1` minutes after the one before. Its last batch is at minute `ties + (top - 1) · (c + 1)` or later.

So every schedule needs at least `max(n, (top - 1) · (c + 1) + ties)` minutes.

**Why can we always reach it? (the construction)** Think of `top - 1` **rounds**, each `c + 1` minutes wide, followed by a last round of `ties` minutes. Write them as rows of a table, 1 row per round, so the columns are positions inside a round.

- Put the tied types in the first `ties` columns of every row, including the last row. Each of them is then exactly `c + 1` minutes apart from row to row.
- Fill the remaining cells **column by column**, top to bottom, with the other batches, types with more batches first. A type with `top - 1` batches fills a whole column, so its batches are again `c + 1` apart. A type with fewer batches may wrap from the bottom of 1 column to the top of the next; its copies are then in different rows at distance at least `2 · (c + 1) - 1`, still more than `c`.
- If the other batches do not fill the table, the empty cells are idle minutes, and the total is `(top - 1) · (c + 1) + ties`.
- If they overflow it, add columns: widen every row. Rows get longer than `c + 1`, so same-column batches are even farther apart, and no minute is idle, so the total is `n`.

Either way the schedule takes `max(n, (top - 1) · (c + 1) + ties)` minutes, which matches the lower bound. Sample 1 in this table, `c = 2`, rows of 3:

| round | col 1 | col 2 | col 3 |
|---|---|---|---|
| 1 | 5 | 9 | 3 |
| 2 | 5 | 9 | idle |
| last | 5 | 9 | |

Read row by row, it is exactly the hand schedule `5, 9, 3, 5, 9, idle, 5, 9`.

**The construction on Sample 2.** `c = 1`, types `1 2 3 1 2 4`: `top = 2`, `ties = 2` (types 1 and 2). The table has `top - 1 = 1` round of `c + 1 = 2` minutes and a last round of 2 minutes, 4 cells. But there are 6 batches, so the other batches (3 and 4) do not fit: we widen every row to 3 columns, then 4 is still left, so the rows become `1 2 3` and `1 2 4`. Read row by row: `1, 2, 3, 1, 2, 4`. The two 1s are 3 minutes apart and so are the two 2s, more than the 2 needed, and no minute is idle. 6 minutes, exactly `n`.

**The lower bound on 3 tied types.** Take `c = 2` and types `1 1 2 2 3 3`. All 3 types have `top = 2` batches. Their first batches are in 3 different minutes, so the last of them is at minute 3 or later, and its second batch is at least `c + 1 = 3` minutes after that: minute 6 or later. The formula says `(2 - 1) · 3 + 3 = 6`, and `1, 2, 3, 1, 2, 3` reaches it with no idle minute. Here the 2 parts of the bound are equal: `n = 6` as well.

**C++.**

```cpp
unordered_map<long long, long long> freq;
for (int i = 0; i < n; i++) {
    long long t;
    cin >> t;
    freq[t]++;
}
long long top = 0, ties = 0;
for (auto& [t, f] : freq) {
    if (f > top) {
        top = f;
        ties = 1;
    } else if (f == top) {
        ties++;
    }
}
long long frame = (top - 1) * (c + 1) + ties;
long long ans = max((long long)n, frame);
```

`c` is read as `long long`, so `(top - 1) * (c + 1)` is computed in 64 bits. If `c` and `top` were `int`, the product would overflow before it reached the `long long` variable. `max((long long)n, frame)` needs the cast because `std::max` wants 2 arguments of the same type.

**Java.**

```java
HashMap<Long, Integer> freq = new HashMap<>();
for (int i = 0; i < n; i++) {
    long t = in.nextLong();
    freq.merge(t, 1, Integer::sum);
}
long top = 0, ties = 0;
for (int f : freq.values()) {
    if (f > top) {
        top = f;
        ties = 1;
    } else if (f == top) {
        ties++;
    }
}
long frame = (top - 1) * (c + 1) + ties;
long ans = Math.max(n, frame);
```

`top` and `c` are `long`, so the product is a `long` product. `Math.max(n, frame)` widens the `int n` to `long` by itself.

**Another way to count, with sorting.** Sort the types; equal types now stand in runs, and each run's length is a frequency. 1 pass over the runs finds `top` and `ties`. That is O(n log n) and needs no hash map; our C solution does it this way.

**Complexity boxes.** The simulation is O(T · types), where `T` can be `2 · 10^14`. Counting is O(n) with a hash map, and the formula is O(1). We must read all `n` types, so O(n) is the best possible.

## Writing The Solution

The code is a count and a formula. Sanity checks first:

- Is a round `c + 1` minutes, not `c`?
- Are **all** types with the largest count counted in `ties`?
- Is the result `max(n, ...)`, so many small types are handled?
- Are `top`, `c` and the product 64-bit?
- Does `c = 0` give `n`? (`(top - 1) · 1 + ties ≤ n` always, since the tied types alone have `top · ties` batches.)
- Does 1 batch give 1? (`top = 1`, `ties = 1`: `0 + 1 = 1`.)

**When every type is different.** Then `top = 1` and `ties` is the number of types, which is `n`. The frame is `0 · (c + 1) + n = n`, so the answer is `n` whatever `c` is: no type ever repeats, so no type ever rests. The formula needs no special case here, but it is a good test of the code: a solution that starts `top` at 1 and `ties` at 0, and then only counts types with a count strictly bigger than the current `top`, gets `ties` wrong exactly in this case.

**About the input size.** The largest tests have `2 · 10^5` types, about 800 KB. C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`. In Java a `HashMap<Long, Integer>` boxes every key; for `2 · 10^5` batches that is fine.

**What overflow looks like.** In the test with `2 · 10^5` batches of 1 type and `c = 10^9`, the answer is 199999000200000. A Java solution that computes `(top - 1) * (c + 1) + ties` in `int` prints a wrapped value instead, sometimes negative and sometimes a plausible-looking small number. Nothing crashes.

**Test it against the brute force.** A small script that makes random inputs with up to 10 batches over 3 types and `c` up to 4, runs both programs and stops at the first difference, finds the missing `max(n, ...)`, the missing ties and the `c` instead of `c + 1` within a few tries. It will not find `int` overflow; that needs a test with a large `c`, which is why the samples and hidden tests have them.

[[code-tabs]]

The Python, C++ and Java versions count the types in a hash map and apply the formula. The C version sorts the types and counts runs. JavaScript computes the product with `BigInt` to be safe: `2 · 10^14` is below `2^53`, so plain numbers would also be exact here, but `BigInt` keeps working if the limits grow. The counts themselves are plain numbers.

## Testing / Reflection

Let's run the code on Sample 1. We watch the counts grow, then the frame and the answer.

[[visual:tandoor-dry-run]]

The counts end as 5: 3, 9: 3, 3: 1. The largest count is 3 and 2 types have it, so the frame is `(3 - 1) · 3 + 2 = 8`, and the answer is `max(7, 8) = 8`.

**Time complexity:** O(n) expected for the counting with a hash map (O(n log n) with sorting), and O(1) for the formula. The simulation would need up to `2 · 10^14` minutes.

**Space complexity:** O(n) for the map, at most 1 entry per batch.

**What the answer looks like at the limits.** With `2 · 10^5` batches of 1 type and `c = 10^9`, the answer is 199999000200000, the largest in the tests. With 2 types of `10^5` batches each and the same gap, both types tie, and the answer is `99999 · 1000000001 + 2`. With `2 · 10^5` batches spread evenly over 999 types and `c = 5`, every type has about 200 batches, the frame is about `200 · 6 + 999`, far below `n`, so the answer is `n = 200000` and no minute is idle. Each of these is a hidden test.

Interesting observations:

- **The labels are irrelevant.** Only the multiset of counts matters, and of it only `n`, the maximum and how many reach it.
- **A greedy answer needs 2 proofs.** A lower bound that every schedule must respect, and a construction that reaches it. When both give the same number, the answer is proved.
- **The bound has 2 parts.** "1 per minute" (`n`) and "the bottleneck type" (the frame). Either can win, as Samples 1 and 2 show.
- **The construction is a table.** Rows of `c + 1` minutes, tied types in fixed columns, others filled column by column.
- **Simulation is the wrong tool for huge answers.** When most minutes are idle, a formula beats any step-by-step method.

How we tested it:

- The jumping simulation checked every small test, and an exhaustive search checked the formula on tiny inputs.
- Tied top types (2, 3, 20 or more) catch the missing `ties`.
- Many types with small counts catch the missing `max(n, ...)`.
- Small `c` with 2 batches of 1 type catches `c` instead of `c + 1`.
- `c` near `10^9` with many batches of 1 type pushes the answer to about `2 · 10^14` and catches `int`.
- Huge answers catch the minute-by-minute simulation.

Common mistakes:

- Taking a round as `c` minutes.
- Adding 1 for the last round instead of `ties`.
- Forgetting `max(n, ...)`.
- Computing the product in `int`.
- Counting types in an array indexed by type number, which fails for labels up to `10^9`.
- Trying to simulate the kitchen minute by minute.

Related problems in this chapter: `least-frequent-badge` (a count map, looking for the smallest count instead of the largest), `trim-k-outliers` (another answer that comes from counts, not from trying choices) and `matching-letter-tiles-pairs` (counts in a map, combined into 1 number).

Interview follow-ups:

- **What if you must also print a schedule?** Use the table construction, or the simulation with a priority queue of types by batches left plus a waiting queue for the resting types: O(n log types) steps once idle stretches are skipped.
- **What if each type has its own gap `c[x]`?** The simple formula no longer holds; a greedy with a priority queue over "ready time" and "batches left" is the usual approach.
- **What if there are 2 tandoors?** Each minute up to 2 batches, of different types or the same type in 2 ovens if allowed; the bound becomes `max(ceil(n / 2), ...)` and the frame changes accordingly.
- **What if batches must keep their input order?** Then there is no choice: walk the list and wait whenever the next batch is still resting, O(n) with a map of "last minute per type".
- **What if the gap counts only busy minutes, not idle ones?** Then idling never helps, and a schedule exists only if the counts allow it; the question becomes "can the batches be arranged with no 2 equal types within `c` places", which uses the same frame as a test.

**Revision card:** count per type in a map; `top` = largest count, `ties` = types with it; answer `max(n, (top - 1) · (c + 1) + ties)`; 64-bit; lower bound from the tied types' first minutes, construction from a table of rounds.

**When a schedule's length depends only on how many items of each kind there are, find the bottleneck kind, prove a lower bound from it, build a schedule that meets that bound, and never simulate the clock.**
