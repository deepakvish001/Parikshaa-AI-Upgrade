## Problem

**A quiz show has `n` rounds, and each round has a score that can be negative. After every round, print the best single-round score so far.**

```
Input:
6
-5 3 2 8 -1 8

Output:
-5 3 3 8 8 8
```

After round 1 the best is -5. Round 2 brings 3, round 4 brings 8, and nothing later beats 8.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** In an interview, ask "can the values be negative?" before you pick a starting value. In this problem that one question decides whether your answer is right.

Break the statement into parts:

- **One score per round**, in order.
- **After every round**, one answer: so the output has `n` numbers, not 1.
- **The best so far** means the largest of `a_1, …, a_i`, including the current round.

The shape of the solution, before we know it:

```
best_so_far(a) -> list of n numbers
```

### Questions about the input

- How many rounds? **1 to 2 · 10^5.**
- How large or small can a score be? **From −10^9 to 10^9.** Both fit in a 32-bit `int`, which goes from about −2.1 · 10^9 to 2.1 · 10^9.
- Can every score be negative? **Yes.**

### Questions about the output

- How many numbers? Exactly `n`, on one line.
- Can a printed value be one that never appeared as a score? **No.** Every answer is one of the scores.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** `3 1 4 1 5` → `3 3 4 4 5`.

**Why this example?** The best changes only when a new record comes (4, then 5). Between records it stays the same.

**Example 2:** `-7 -3 -9 -3` → `-7 -3 -3 -3`.

**Why this example?** Every score is negative. It catches programs that start the best at 0.

**Example 3:** `5 4 3 2 1` → `5 5 5 5 5`.

**Why this example?** The first score is the largest, so the answer never changes. It checks that we do not lose the first score.

Now the key observation. Look at how round `i + 1` changes the answer. The best of `a_1, …, a_(i+1)` is the larger of two things: the best of `a_1, …, a_i`, which we already know, and the one new score `a_(i+1)`. Nothing else is new. So:

```
best(1)     = a_1
best(i + 1) = max(best(i), a_(i+1))
```

Why is this rule safe? Every score in rounds 1 to `i + 1` is either one of the first `i` scores, and so at most `best(i)`, or it is the new score `a_(i+1)`. The largest of all of them must be the larger of those two.

Let's walk sample 1 with this rule:

- Round 1: best = -5.
- Round 2: max(-5, 3) = 3.
- Round 3: max(3, 2) = 3.
- Round 4: max(3, 8) = 8.
- Round 5: max(8, -1) = 8.
- Round 6: max(8, 8) = 8.

The answers are `-5 3 3 8 8 8`, the same as the expected output.

### Brute force

The direct way follows the words of the statement: for each round, look at all scores so far.

```
for i in 1..n:
    m = a_1
    for j in 1..i:
        m = max(m, a_j)
    output m
```

This is correct. Now count the work. Round 1 looks at 1 score, round 2 at 2 scores, round `n` at `n` scores. In total that is 1 + 2 + … + n = n · (n + 1) / 2. For `n = 2 · 10^5` that is about 2 · 10^10 steps. A computer does about 10^8 simple steps per second, so this needs minutes. The verdict is Time Limit Exceeded.

See how the cost grows. For `n = 10^3` the brute force does about 5 · 10^5 steps, which is instant. For `n = 10^5` it is about 5 · 10^9. Making `n` 100 times bigger made the work 10000 times bigger. That is what O(n²) means.

> **Note:** Python's `max(a[:i + 1])` looks like 1 step, but it is a loop over `i + 1` values, plus a copy of the slice. Hidden loops count.

The brute force throws away what it learned. After round 10 it knows the best of 10 scores, and then in round 11 it starts again from nothing.

### Optimal

Keep the answer from the last round and update it:

```
best = a_1
for i in 1..n:
    best = max(best, a_i)
    output best
```

Each round is 1 comparison, so the whole thing is O(n): 2 · 10^5 steps instead of 2 · 10^10.

There is one tempting shortcut: start with `best = 0`, because "0 is smaller than any score". **But this gives the wrong answer!** Scores can be negative. For `-7 -3 -9 -3`, starting at 0 prints `0 0 0 0`, and no round ever scored 0. Start from the first score instead. Another safe start is the smallest possible value: `INT_MIN` in C++ or `Integer.MIN_VALUE` in Java, or `-10^9`, the smallest allowed score.

Two more details for C++ and Java:

- The output has up to 2 · 10^5 numbers. Build it in one `string` (C++) or `StringBuilder` (Java) and print once. In C++ also turn off the sync with `ios::sync_with_stdio(false)`.
- Reading 2 · 10^5 numbers in Java needs a fast reader. `StreamTokenizer` is fine here: every score is at most 10^9 in size, which a `double` holds exactly. `Scanner` is too slow.

## Writing The Solution

Sanity checks before the code:

- Does `best` start at the first score (or the smallest possible value), not at 0?
- Is `best` updated **before** it is printed, so that round `i` counts itself?
- Does the output have exactly `n` numbers with single spaces?
- Is the line built once and printed once?

[[code-tabs]]

## Testing / Reflection

Let's run the code on the first sample, `-5 3 2 8 -1 8`.

[[visual:running-best-dry-run]]

**Time complexity:** O(n): one comparison per round, plus reading and printing.

**Space complexity:** O(n) for the scores and the output line. If you print as you go, you need only O(1) besides the output.

Interesting observations:

- **Reuse the last answer.** When the answer for `i + 1` is built from the answer for `i`, a loop inside a loop becomes one loop. Prefix sums (in `stair-sum-queries`) use the same idea with `+` instead of `max`.
- **The starting value is part of the algorithm.** For a maximum, start at the first value or at the smallest possible value. For a minimum, the other way round.
- **Ties do not matter.** `x > best` and `x >= best` give the same numbers here, because a tie leaves the value unchanged.

Common mistakes:

- Starting `best` at 0.
- Rescanning the prefix every round (Time Limit Exceeded).
- Printing one number per line instead of one line, or with an extra space at the end.

Related problems in this chapter: `comma-separated-roll-call` (building one long output line) and `canteen-queue-rotation` (one pass instead of repeated work).

Interview follow-ups:

- What if you also had to print the round where the best was first reached? Keep a second variable, and update it only when `x > best`.
- What if scores came from a live stream with no end? The same idea works: one variable, one comparison per score, no memory of old scores.

**Revision card:** `best = max(best, a_i)`, starting from `a_1`, never from 0; O(n) instead of O(n²).

**Don't redo work you already did: carry the answer forward.**
