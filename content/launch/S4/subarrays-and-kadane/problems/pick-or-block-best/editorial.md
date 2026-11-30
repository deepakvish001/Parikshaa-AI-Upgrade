## Problem

**Given the scores of `n` rounds, `v[1..n]` (some can be negative), print 2 numbers: the largest total of a subsequence (any rounds, order kept, at least 1), and the largest total of a subarray (rounds in a row, at least 1).**

```
Input:
5
3 -4 2 -1 4

Output:
9 5
```

For the pick, we may skip rounds, so we take rounds 1, 3 and 5: `3 + 2 + 4 = 9`. For the block, we may not skip anything inside the block. Rounds 1 to 5 total `3 - 4 + 2 - 1 + 4 = 4`, and the best block is rounds 3 to 5: `2 - 1 + 4 = 5`. So we print `9 5`.

## Understand The Problem

Let's not jump to code. This problem puts 2 words from the lesson side by side, and the whole point is the difference between them.

- A **subsequence** is any choice of rounds, kept in their original order. Rounds 1, 3 and 5 are a subsequence. You may skip as many rounds as you like, but you must keep at least 1.
- A **subarray** is a block of rounds **in a row**: a first round `lo`, a last round `hi`, and every round in between. Rounds 3, 4, 5 are a subarray. Rounds 1, 3, 5 are not, because they skip 2 and 4.

So every subarray is also a subsequence, but not the other way round. That gives us a free fact before any code: **the pick answer is always at least the block answer**. Whatever block is best, the coach could also pick exactly those rounds.

There is also a quiet detail in the pick: the order is kept, but for a **sum** the order does not matter. `3 + 2 + 4` is the same as `4 + 2 + 3`. So the pick is really "choose any non-empty set of rounds and add them".

Now the details that decide the output:

- **At least 1 round in each.** An empty pick or an empty block is not allowed. This is the trap of the problem: when every score is negative, the answer is not 0.
- **Scores can be 0.** A 0 neither helps nor hurts a total.
- **We print 2 numbers on 1 line:** the pick first, then the block.

The shape of the solution, before we know it:

```
read v -> best pick total -> best block total -> print "pick block"
```

> **Note:** "Subsequence" and "subarray" sound alike and are easy to swap in a hurry. Ask 1 question: **may I skip items in the middle?** Yes means subsequence (or subset, if order also does not matter). No means subarray. The rest of the solution follows from that answer.

### Questions about the input

- How many rounds? **From 1 to 2 · 10^5.**
- How big is a score? **From -10^9 to 10^9.** Negative, 0 and positive are all allowed.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs a 64-bit type: `long long` in C++, `long` in Java. 3 rounds of 10^9 already pass the `int` limit.

### Questions about the output

- Can an answer be negative? **Yes,** when every score is negative. Then both answers are the largest single score.
- Can the 2 answers be equal? **Yes,** for example when all scores are positive (both take everything) or all negative (both take 1 round).
- Can the block be larger than the pick? **Never,** because every block is also a pick.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 5`, scores `3 -4 2 -1 4` → `9 5`.

**Why this example?** The 2 answers are different, and it shows why. The pick jumps over -4 and -1. The block may not jump; it can only decide where to start and where to stop. The best block keeps the -1 because the 4 after it pays for it.

**Example 2:** `n = 4`, scores `-6 -2 -9 -3` → `-2 -2`.

**Why this example?** Every round loses marks. Both answers must still hold at least 1 round, so both are -2, round 2 alone. A program that adds only the positive scores prints 0 for the pick, and the textbook Kadane that starts at 0 prints 0 for the block. Both are wrong here.

**Example 3:** `n = 6`, scores `-1 5 -8 3 3 -2` → `11 6`.

**Why this example?** It shows when a block must **start fresh**. The 5 is good, but the -8 after it is worse than the 5 is good. Any block that holds both 5 and the 3s must pay the -8 and totals only `5 - 8 + 3 + 3 = 3`. Starting again at round 4 gives `3 + 3 = 6`.

Let's start from index 0 on Example 1 and think about the pick first. Go round by round and ask: "Should this round be in the pick?"

- Round 1, score 3: adding it makes any total bigger. Take it.
- Round 2, score -4: adding it makes any total smaller. Skip it.
- Round 3, score 2: take it. Round 4, score -1: skip it. Round 5, score 4: take it.

Total `3 + 2 + 4 = 9`. For the pick, each round is decided **on its own**, because skipping is free.

Now the block. List every block by hand? Example 1 has `5 · 6 / 2 = 15` of them. The ones that matter: rounds 1 to 1 = 3, 3 to 5 = 5, 1 to 5 = 4, 5 to 5 = 4. The best is 5.

Observations:

- **The pick takes every positive score and nothing else,** as long as there is at least 1 positive score.
- **If no score is positive, the pick is 1 round:** the largest score. Taking 2 rounds of non-positive scores never beats taking the larger one alone.
- **A block cannot skip, so each round affects its neighbours.** The block needs a different idea.
- **The block answer is at most the pick answer.** A good self-check for any output.

### Brute force

The plain way tries everything.

For the pick, try every non-empty set of rounds: there are `2^n - 1` of them. For the block, try every pair `lo ≤ hi`, `n(n + 1)/2` of them, and add each block from scratch.

```
pick = -infinity
for every non-empty set S of rounds:
    pick = max(pick, sum of v over S)
block = -infinity
for lo = 1 to n:
    for hi = lo to n:
        block = max(block, v[lo] + ... + v[hi])
print pick, block
```

This is clearly correct: it looks at every possible choice and keeps the best. It also gets the all-negative case right, because it starts at "minus infinity" and only looks at non-empty choices.

How slow is it? `2^n` is hopeless: for `n = 60` it is already about 10^18. The block part adds each of the `n(n + 1)/2` blocks in up to `n` steps, about `n^3 / 6`, which is about 1.3 · 10^15 for `n = 2 · 10^5`. Even with prefix sums, each block in O(1), it is still `n^2 / 2 = 2 · 10^10` steps, several seconds even in C++. The limit is 1 second. Our `brute.py` does exactly this, so it only runs on tests with `n ≤ 16`.

### Optimal

**The pick.** The hand run already gave the rule. Look at a best pick. If it holds a negative score, removing that score makes the total larger, unless it is the only round. If it misses a positive score, adding it makes the total larger. So a best pick, when some score is positive, is exactly **all the positive scores** (zeros do not matter). When no score is positive, a pick must still hold 1 round, and the best 1-round pick is the **largest score**; adding more non-positive scores can only lower it.

```
posSum = sum of all v[i] > 0
top = largest v[i]
pick = (top > 0) ? posSum : top
```

1 pass, 2 variables. When `top` is exactly 0, both sides give 0, so the rule still works.

**The block: Kadane.** This is the idea from the lesson. Instead of asking "what is the best block?", ask a smaller question for every round `i`:

**What is the best total of a block that ends exactly at round `i`?** Call it `cur(i)`.

A block that ends at round `i` either is round `i` alone, or is a block that ends at round `i - 1` with round `i` added. The best of the second kind uses the best block that ends at `i - 1`, which is `cur(i - 1)`. So:

```
cur(1) = v[1]
cur(i) = max(v[i], cur(i - 1) + v[i])     // start fresh, or extend
best   = max of all cur(i)
```

Every block ends somewhere, so the best block is the best of all `cur(i)`. In words: **at each round, either start a new block here, or extend the block that ended at the last round, whichever is bigger.** You extend exactly when `cur(i - 1)` is not negative, because a negative running total only drags the new round down.

Let's walk Example 1, `3 -4 2 -1 4`:

- Round 1: `cur = 3`, `best = 3`.
- Round 2, score -4: `max(-4, 3 + (-4)) = -1`. `best` stays 3.
- Round 3, score 2: `max(2, -1 + 2) = 2`. The old block is negative, so start fresh. `best` stays 3.
- Round 4, score -1: `max(-1, 2 + (-1)) = 1`. Extend. `best` stays 3.
- Round 5, score 4: `max(4, 1 + 4) = 5`. Extend. `best = 5`.

And Example 3, `-1 5 -8 3 3 -2`: `cur` goes -1, 5, -3, 3, 6, 4. At round 4 the old block (-3) is negative, so the block starts fresh at 3, and `best` ends at 6.

Example 2, all negative, `-6 -2 -9 -3`: `cur` goes -6, -2, -9, -3. Each time the old `cur` is negative, so every round starts fresh, and `cur` is just the score. `best` is -2. No special case is needed, **as long as `cur` and `best` start at `v[1]`.**

**Why is it correct?** By induction on `i`: `cur(1) = v[1]` is the only block ending at round 1. If `cur(i - 1)` is the best total of a block ending at `i - 1`, then any block ending at `i` is either `[i]` alone, with total `v[i]`, or some block ending at `i - 1` plus `v[i]`, whose best is `cur(i - 1) + v[i]`. The max of the 2 is the best block ending at `i`. Since every block ends at some round, the max over all `i` is the best block.

Now the tempting wrong turns.

The first is the pick as "just add the positive scores", with no check. On Example 1 it prints 9, correct. **But this gives the wrong answer!** On Example 2 there are no positive scores, so the sum is 0, and it prints 0. No pick of at least 1 round totals 0 there. The lesson: when a problem says "at least 1", the empty choice is forbidden, and its total, 0, must never appear by accident.

The second is to print the same number twice: "the best total is the best total". That ignores the 1 word that makes the problem. On Example 1 it prints `9 9`, but no block totals 9: rounds 1, 3 and 5 are not in a row. The lesson: read which kind of choice each question allows before reusing an answer.

The third is the textbook Kadane that you may have seen elsewhere: `cur = 0, best = 0`, add each score, reset `cur` to 0 when it goes negative. It works when at least 1 score is positive. On Example 2 it never sees a positive running sum, so `best` stays 0, and it prints 0 for the block. That is the total of the empty block. The lesson: **start `best` at a real block**, `v[1]`, or at a value below every possible total, like `LLONG_MIN` in C++ or `Long.MIN_VALUE` in Java. Never at 0 when scores can be negative.

> **Note:** Kadane's `cur = max(v[i], cur + v[i])` and "reset to 0 when negative" look alike but are different. The first always keeps at least 1 round in the block. The second allows an empty block worth 0. With all-negative input, only the first is right.

**C++: both answers in 1 pass, `long long`.**

```cpp
long long posSum = max(v[0], 0LL);
long long top = v[0];
long long cur = v[0];
long long best = v[0];
for (int i = 1; i < n; i++) {
    long long x = v[i];
    if (x > 0) posSum += x;
    top = max(top, x);
    cur = max(x, cur + x);
    best = max(best, cur);
}
long long pick = top > 0 ? posSum : top;
cout << pick << " " << best << "\n";
```

`max(v[0], 0LL)` needs the `LL`: `std::max` wants both arguments of the same type, and a plain `0` is an `int`. Starting every variable from round 1 (`v[0]` in 0-based code) is what keeps both answers honest when all scores are negative.

**Java: the same with `long` and `Math.max`.**

```java
long posSum = Math.max(v[0], 0L);
long top = v[0];
long cur = v[0];
long best = v[0];
for (int i = 1; i < n; i++) {
    long x = v[i];
    if (x > 0) posSum += x;
    top = Math.max(top, x);
    cur = Math.max(x, cur + x);
    best = Math.max(best, cur);
}
long pick = top > 0 ? posSum : top;
System.out.println(pick + " " + best);
```

Read the scores into a `long[]` with `in.nextLong()`. Every total here, `posSum`, `cur` and `best`, must be a `long`; 1 `int` among them is enough to wrap past 2^31 - 1 and print a negative number for a winning team.

## Writing The Solution

If the 2 rules are clear, this part is short. Sanity checks first:

- Does the pick fall back to the largest score when nothing is positive?
- Do `cur` and `best` start at the first score, not at 0?
- Is the update `cur = max(v[i], cur + v[i])`, so the block always holds at least 1 round?
- Are all totals 64-bit?
- Is the pick printed first, then the block?

[[code-tabs]]

All 5 programs read the scores once and keep 4 numbers: the sum of the positive scores, the largest score, Kadane's `cur` and `best`. Python, C++ and Java keep the scores in a list; C and JavaScript even update everything as each score is read. C++, Java and C use 64-bit integers; JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe.

## Testing / Reflection

Let's run the code on Example 1 and watch the pick grow and Kadane choose between "start fresh" and "extend".

[[visual:pick-block-dry-run]]

The pick goes 3, 3, 5, 5, 9: it only moves on positive scores. Kadane's `cur` goes 3, -1, 2, 1, 5: it starts fresh at round 3, because -1 would only drag the 2 down, and extends at rounds 4 and 5. The best block ends at 5, and the program prints `9 5`.

**Time complexity:** O(n). 1 pass over the scores, a few comparisons and additions per round. For `n = 2 · 10^5` that is under 10^6 steps, against `2 · 10^10` for the block brute force even with prefix sums.

**Space complexity:** O(n) to store the scores, or O(1) if you update while reading, as the C and JavaScript programs do.

Interesting observations:

- **Subsequence means each item is decided alone; subarray means items are tied to their neighbours.** That is why the pick is a simple filter and the block needs Kadane.
- **Pick ≥ block, always.** Every block is a pick.
- **"At least 1" kills the 0 answer.** In both questions, the empty choice is not allowed.
- **Kadane is "the best block ending here".** A small question asked at every round answers the big one.
- **Starting from `v[1]` handles the all-negative case for free.** No special case, no flag.

How we tested it:

- The brute force, trying every set of rounds and every block, checked every small test.
- Tests where every score is negative, or non-positive with a 0, catch a pick or a Kadane that starts at 0.
- Tests with big gains separated by bigger losses make the pick and the block very different, and catch printing the same answer twice.
- Tests with 1 positive score among negatives check that the block and the pick both find it.
- Tests with scores of 10^9 push the totals past 2^31 and catch `int` totals.
- Tests with `n = 2 · 10^5` make sure nothing slower than O(n) or O(n log n) survives.

Common mistakes:

- Printing 0 for the pick when no score is positive.
- Starting Kadane's `best` at 0, or resetting `cur` to 0.
- Using the pick answer for the block.
- Keeping a total in an `int`.
- Writing `max(v[0], 0)` in C++ with a `long long` and an `int`, which does not compile.

Related problems in this chapter: `cricket-best-spell` (Kadane on its own, with the positions of the best block), `positive-stretches-count` (counting blocks instead of finding the best one), and `longest-best-stretch` (the best block, and the longest one among the ties).

Interview follow-ups:

- **What if you must also print which rounds form the best block?** Remember where the current block started: set `start = i` whenever Kadane starts fresh, and save `start` and `i` whenever `best` improves.
- **What if the pick may not take 2 rounds next to each other?** Then rounds are tied again, and it becomes a small dynamic programming problem: the best total up to round `i` is the max of skipping round `i` and taking it plus the best up to `i - 2`.
- **What if the rounds form a circle, so a block may wrap from the last round to the first?** The answer is the max of the normal Kadane and the total minus the minimum block, with care for the all-negative case. That is `circular-ring-best-sum`.
- **What if the block must have at least `k` rounds?** Combine prefix sums with a running minimum of `pre[i - k]`. That is `best-stretch-min-length-k`.
- **What if you want the best product instead of the best sum?** Keep both the largest and the smallest product of a block ending here, because a negative times a negative becomes positive.

**Revision card:** pick = sum of positive scores, or the largest score if none is positive; block = Kadane from `v[1]`: `cur = max(v[i], cur + v[i])`, `best = max(best, cur)`; all negative → both are the largest score, never 0; O(n), 64-bit.

**Ask "may I skip items in the middle?" first: if yes, each item is chosen on its own; if no, Kadane's "start fresh or extend" gives the best block, and starting from a real round keeps the answer honest when everything is negative.**
