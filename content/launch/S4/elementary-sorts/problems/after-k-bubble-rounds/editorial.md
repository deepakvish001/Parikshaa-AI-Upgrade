## Problem

**Given a row of `n` weights `a[1..n]` and a number `k`, do exactly `k` rounds of bubble sort (each round walks left to right and swaps every neighbouring pair whose left weight is strictly larger) and print the row after them.**

```
Input:
10 5
48 15 93 27 60 71 36 52 8 80

Output:
15 27 36 8 48 52 60 71 80 93
```

After 5 rounds, the 5 heaviest sacks, 52 60 71 80 93, stand at the right end in order. But the front is not sorted: the light sack 8 started at place 9, moved 1 place to the left in each round, and has only reached place 4.

## Understand The Problem

Let's not jump to code. Let's first pin down what 1 round does, and what it does **not** do.

**1 round** looks at the pairs of neighbours from the left: places 1 and 2, then 2 and 3, and so on up to `n - 1` and `n`. Each pair is looked at once, in that order, and a swap happens when the left weight is **strictly larger**. Because the round goes left to right, a swap at one pair changes what the next pair sees. That is why bubble sort is called bubble sort: a heavy sack, once picked up, keeps being swapped to the right, like a bubble rising, until it meets a heavier one.

Now the details that decide the output:

- **`k` counts rounds.** Round 1, round 2, up to round `k`. With `k = 0` nothing happens.
- **Equal weights are never swapped.** Only "strictly heavier on the left" causes a swap.
- **A round on a sorted row changes nothing.** So once the row is sorted, more rounds are harmless.
- **`k` can be as large as `n`.** Bubble sort needs at most `n - 1` rounds to sort any row, so for `k ≥ n - 1` the answer is simply the sorted row.
- **We print all `n` weights,** from the left, on 1 line.

The shape of the solution, before we know it:

```
read n, k, a -> do rounds 1..k (or something equivalent) -> print the row
```

> **Note:** Before you simulate any process, write the smallest possible case by hand and count: here, `2 1` with `9 4`. 1 round, 1 pair, 1 swap, `4 9`. Five seconds of this catch most off-by-one errors in the loop bounds.

### Questions about the input

- How many sacks? **From 1 to 3000.**
- How many rounds? **From 0 to `n`.**
- How heavy is a sack? **From 1 to 10^9.** It fits in an `int`, and we only compare and swap, never add.
- Can weights repeat? **Yes.** Equal sacks are not swapped.
- Is the row already sorted? **Maybe.** Then every round does nothing.

### Questions about the output

- How many numbers? **Always `n`.**
- Is the result sorted? **Not in general.** Only after enough rounds.
- Can several outputs be right? **No.** The rounds are fixed.

Short questions, but they fix the comparison (`>`, not `>=`), the round count and the case `k = 0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 10, k = 5`, weights `48 15 93 27 60 71 36 52 8 80` → `15 27 36 8 48 52 60 71 80 93`.

**Why this example?** It is long enough to show both effects of a round: heavy sacks travel far to the right, and light sacks creep 1 place to the left. The light 8 near the end shows that the front is **not** sorted after `k` rounds, which is the trap of this problem.

**Example 2:** `n = 5, k = 5`, weights `3 1 2 5 4` → `1 2 3 4 5`.

**Why this example?** Round 1 already sorts it, and rounds 2 to 5 change nothing. It shows that extra rounds are harmless and that `k = n` is allowed.

**Example 3:** `n = 6, k = 2`, weights `7 7 1 7 1 2` → `1 7 1 2 7 7`.

**Why this example?** Repeated weights. Equal 7s are never swapped. After 2 rounds the last 2 places hold the two largest weights, both 7, but the front `1 7 1 2` is still unsorted.

Let's start from index 0 on Example 1 and run round 1 pair by pair:

- `48 15`: 48 is heavier, swap. Row: `15 48 93 27 60 71 36 52 8 80`.
- `48 93`: no swap. Now 93 is the sack moving right.
- `93 27`: swap. `15 48 27 93 60 71 36 52 8 80`.
- `93 60`: swap. `93 71`: swap. `93 36`: swap. `93 52`: swap. `93 8`: swap. `93 80`: swap.
- After round 1: `15 48 27 60 71 36 52 8 80 93`.

Look at what happened. 93, the heaviest, went all the way to the end. Every sack it passed, 27, 60, 71, 36, 52, 8 and 80, moved exactly 1 place to the left. Round 2 does the same with the heaviest of the rest, 80, and so on:

- After round 2: `15 27 48 60 36 52 8 71 80 93`.
- After round 3: `15 27 48 36 52 8 60 71 80 93`.
- After round 4: `15 27 36 48 8 52 60 71 80 93`.
- After round 5: `15 27 36 8 48 52 60 71 80 93`.

That hand run is the brute force in words: do the rounds exactly.

Observations:

- **Round `p` carries the heaviest sack of places 1 to `n - p + 1` to place `n - p + 1`.** Once the heavy sack is picked up, it wins every comparison until the end of that range.
- **So after `p` rounds, the last `p` places hold the `p` heaviest sacks, in order, and they never move again.**
- **A sack moves to the left at most 1 place per round.** It can only move left when a heavier sack passes it, and in 1 round only 1 heavier sack passes any given sack (the one being carried).
- **So the front is neither sorted nor the input.** The 8 in Example 1 is the proof. This is different from insertion sort, where the untouched part is still the input.
- **If a round makes no swap, the row is sorted,** because every pair of neighbours is in order.

### Brute force

The plain way does exactly `k` full rounds over all `n - 1` pairs.

```
repeat k times:
    for j = 0 to n - 2:
        if a[j] > a[j + 1]:
            swap a[j] and a[j + 1]
print a
```

This is clearly correct: it is the statement, line by line. The `>` keeps equal sacks in place.

How slow is it? It makes `k · (n - 1)` comparisons. At the limits, `k = n = 3000`, that is about **9 · 10^6** comparisons. In C++ or Java that takes a few milliseconds. So, honestly: **the brute force passes in compiled languages.** This is an L1 problem about understanding bubble sort, not about beating a time limit. In plain Python, 9 · 10^6 loop steps take a few seconds, which is close to the limit; our Python solution uses a trick for that, explained below. The brute force is our `brute.py`, and the judge runs it on the small tests.

> **Note:** For an L1 simulation, the brute force often *is* the intended solution. The real work is getting it exactly right: the comparison, the loop bounds and the number of rounds. Write it plainly first, then improve only what is safe to improve.

### Optimal

The observations give 2 safe improvements. Neither changes the output.

**Improvement 1: shrink each round.** After `p - 1` rounds, the last `p - 1` places are final. Comparing pairs there is wasted work: the left sack is never heavier, so nothing happens. So round `p` only needs the pairs `(j, j + 1)` with `j + 1 ≤ n - p` in 0-based indices, that is, up to the place `n - p + 1` in 1-based places. Round 1 still looks at all `n - 1` pairs; round `p` looks at `n - p` pairs. In total, at most `n · k - k · (k + 1) / 2` comparisons, about half of the brute force when `k = n`.

**Improvement 2: stop early.** If a round makes no swap, every neighbour pair is in order, so the row is sorted, and every later round would also make no swap. We can stop and print. This turns a sorted or almost sorted row into O(n) work.

Why is this still exactly "`k` rounds"? Because the rounds we skip, and the pairs we skip, would not change anything. We print the same row Bhola would leave.

```
for p = 1 to k:
    swapped = false
    for j = 0 while j + 1 <= n - p:
        if a[j] > a[j + 1]:
            swap a[j] and a[j + 1]
            swapped = true
    if not swapped: break
print a
```

Let's check the bound on a case we know. `n = 10`, round `p = 1`: `j + 1 ≤ 9`, so `j` goes from 0 to 8, all 9 pairs. Round 5: `j + 1 ≤ 5`, so `j` goes from 0 to 4, the pairs up to places 5 and 6. Places 7 to 10 hold 60 71 80 93 after round 4, final already. Right.

Let's also check the early stop on Example 2. Round 1 swaps `3 1`, `3 2` and `5 4`, giving `1 2 3 4 5`. Round 2 makes no swap, so we stop. Rounds 3, 4 and 5 are never run, and the answer `1 2 3 4 5` is the same.

Now the tempting wrong turns.

The first is a wrong picture of a round. "Each round moves the largest sack to the end, and the rest stays put." With that picture you would take the `k` heaviest sacks, put them at the end in order, and keep the others in their old order. On Example 2 it happens to work, because `k = n` moves every sack into the sorted tail. On Example 1 it prints `48 15 27 36 8 52 60 71 80 93`. **But this gives the wrong answer!** The real row after 5 rounds is `15 27 36 8 48 52 60 71 80 93`. The lesson: a round moves *every* sack the carried sack passes, 1 place to the left. When you summarize an algorithm, check the summary on a hand run.

The second wrong turn is the shrinking bound. It is easy to write `j < n - p - 1` instead of `j < n - p` (or `j + 1 <= n - p`). The first version skips the last pair of the unsorted part. With `n = 2` and `k = 1`, `j < 0` runs no comparison at all, and `9 4` stays `9 4`. Check the bound on round 1: it must compare all `n - 1` pairs.

The third wrong turn is counting rounds. `for (p = 1; p < k; p++)` runs `k - 1` rounds. With `k = 1` it runs none. Count the rounds on `k = 1`: exactly 1.

> **Note:** Shrinking the range and stopping early are both safe because of a proof: "the last `p - 1` places are final" and "no swap means sorted". Write the proof down in 1 line before you add an optimization. If you cannot, the optimization may change the output.

**A Python note: the carry view of 1 round.** In Python, a loop of 9 · 10^6 steps is slow, so our Python solution computes a whole round at once. During a round, the sack being carried at position `j` is always the heaviest of `a[0..j]`. At the pair `(j, j + 1)`, the lighter of "the carried sack" and `a[j + 1]` stays at `j`, and the heavier is carried on. So after the round, place `j` holds `min(max(a[0..j]), a[j + 1])`, and the last place holds `max(a[0..m])`. `itertools.accumulate(seg, max)` gives all the running maxima, and `map(min, ...)` gives the new row, both running inside Python's C code. The round count and the early stop stay the same.

**C++: the shrinking rounds with the early stop.**

```cpp
for (int p = 1; p <= k; p++) {
    bool swapped = false;
    for (int j = 0; j + 1 <= n - p; j++) {
        if (a[j] > a[j + 1]) {
            swap(a[j], a[j + 1]);
            swapped = true;
        }
    }
    if (!swapped) break;
}
```

`swap(a[j], a[j + 1])` is the standard C++ swap. The condition `j + 1 <= n - p` says in words "the right sack of the pair is at most at index `n - p`".

**Java: the same, with a temporary variable.**

```java
for (int p = 1; p <= k; p++) {
    boolean swapped = false;
    for (int j = 0; j + 1 <= n - p; j++) {
        if (a[j] > a[j + 1]) {
            int t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
            swapped = true;
        }
    }
    if (!swapped) break;
}
```

Java has no swap for 2 elements of an `int[]`, so we use the 3-line swap with `t`. Print with a `StringBuilder` at the end.

## Writing The Solution

If the example and the 2 proofs are clear, this part is short. Sanity checks first:

- Does the round loop run exactly `k` times, `p = 1` to `k`?
- Does round 1 compare all `n - 1` pairs?
- Is the swap condition strict, `a[j] > a[j + 1]`?
- Is `swapped` reset to `false` at the start of every round?
- Does `k = 0` print the row unchanged, and does `n = 1` work?

[[code-tabs]]

C++, Java, C and JavaScript run the shrinking rounds with the early stop, exactly as above. Python computes each round with the carry view, `accumulate` and `map`, and stops early when a round leaves the row unchanged. All 5 print the same row that `k` full rounds would leave.

## Testing / Reflection

Let's run the code on Example 1 and look at the row after every round.

[[visual:rice-rounds-dry-run]]

Round by round, 93, 80, 71, 60 and 52 settle at the right end. The 8 moves from place 9 to places 8, 7, 6, 5 and finally 4.

**Time complexity:** O(n · k). Round `p` makes `n - p` comparisons, so `k` rounds make at most about `n · k` of them, at most about 4.5 · 10^6 for `n = k = 3000`. With the early stop, a sorted row costs only O(n).

**Space complexity:** O(1) extra, the rounds work in place. The Python version uses O(n) for the copy of each round.

Interesting observations:

- **After `p` rounds, the last `p` places are final:** the `p` heaviest, in order.
- **A sack moves left at most 1 place per round.** So the number of rounds bubble sort needs is the largest number of places any sack must move left, plus 1 round to see that nothing moves.
- **The front after `k` rounds is neither sorted nor the input.** Compare with insertion sort, where the untouched part is the input.
- **Both optimizations come from 1-line proofs.** Shrinking: the tail is final. Early stop: no swap means sorted.
- **One round is a running maximum.** Place `j` gets `min(max(a[0..j]), a[j + 1])`.

How we tested it:

- The brute force, `k` full rounds, checked every small test.
- Tests with light sacks at the end catch "only the `k` heaviest move".
- Tests with `n = 2` and `k = 1`, and tests where the last pair of the unsorted part needs a swap, catch the inner loop that is 1 pair short.
- Tests with `k = 1` catch `k - 1` rounds.
- Tests with `k = 0`, `k = n`, sorted rows, decreasing rows and repeated weights check every end.

Common mistakes:

- Moving only the `k` heaviest sacks and leaving the rest in their old order.
- Writing the inner bound as `j < n - p - 1`.
- Running `k - 1` rounds.
- Using `>=`, which swaps equal sacks for nothing (the printed line is the same, but the work is wasted, and on records it would break stability).
- Forgetting to reset `swapped` in every round, so the early stop never fires or fires too early.

Related problems in this chapter: `bubble-swap-tally` (count every swap of a full bubble sort), `bubble-rounds-early-stop` (how many rounds bubble sort with the early stop runs) and `register-after-k-insertions` (the same "stop after `k`" question for insertion sort, with a very different answer).

Interview follow-ups:

- **What if `n` were 10^5 and `k` up to `n`?** Then O(n · k) is too slow. There is an O(n log k) way: after `k` rounds, place `i` (for `i ≤ n - k`) holds the smallest sack among the first `i + k` that is not already placed in front of it. A min-heap of size `k + 1` produces the front in order, and the last `k` places are the remaining heap, sorted.
- **How many swaps does the full bubble sort make?** Exactly the number of inversions, pairs `i < j` with `a[i] > a[j]`; each swap fixes exactly 1 of them. That is `bubble-swap-tally`.
- **What if the rounds went right to left?** Then the lightest sack is carried to the front each round, and the first `k` places become final instead of the last `k`.
- **What if rounds alternated directions?** That is cocktail shaker sort. It fixes the slow "light sack at the end" case, because a right-to-left round carries it all the way to the front at once.
- **Is bubble sort stable?** Yes: equal sacks are never swapped, so their order never changes. That is why the strict `>` matters for records with names.

**Revision card:** after `k` bubble rounds, the last `k` places hold the `k` largest in order, and every other element moved left at most `k` places; simulate with round `p` stopping before the final tail and an early stop on a round with no swap; O(n · k); check `k = 1` and `n = 2`.

**Before you speed up a simulation, prove what each step leaves fixed: the proof tells you which work is safe to skip, and the hand run tells you whether your summary of the step is true.**
