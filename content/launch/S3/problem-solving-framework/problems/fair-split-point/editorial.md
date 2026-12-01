## Problem

**Given the results of `n` days in a row, split them into the first `k` days and the last `n - k` days, with `1 ≤ k ≤ n - 1`, so that the 2 totals are as close as possible. Print the smallest gap and the first `k` that gives it.**

```
Input:
6
4 -2 7 -3 1 5

Output:
0 4
```

The first 4 days add up to 4 - 2 + 7 - 3 = 6, and the last 2 days add up to 1 + 5 = 6. The gap is 0, and no smaller `k` reaches it.

## Understand The Problem

We solve this with Polya's 4 steps: **understand**, **plan**, **carry out**, **look back**. Step 1 is to understand, and we do it slowly, because this statement has 2 small words that decide everything.

In our own words: Rohan and Simran ran a stall at the Pune fair for `n` days. Day `i` ended with a result `a_i` in rupees: a gain, or a loss when it is negative. They split the fair at 1 point. Rohan takes the first `k` days, Simran takes the rest. They want their 2 totals to be as close as possible.

Break the statement into parts:

- **Both sides are non-empty.** `k` runs from 1 to `n - 1`. Nobody may take 0 days. This is the first small word that matters.
- **Results can be negative.** A loss lowers a total. So a longer stretch is not always a bigger total.
- **The gap is a size.** We compare `|left - right|`: it does not matter who has more.
- **Ties go to the first split.** If 2 values of `k` give the same smallest gap, print the smaller `k`. This is the second small word: "first".

Now read the limits. Polya's step 1 includes the data, not only the question.

- `n` is from 2 to 80000. So there are up to 79999 splits.
- Each `a_i` is from -10^9 to 10^9. 1 value fits in a 32-bit `int`.
- A total of many days can reach 80000 · 10^9 = 8·10^13 in size. That does not fit in an `int` (up to 2147483647). Even 3 days of 10^9 do not fit. So every sum is a 64-bit `long long` (C++) or `long` (Java).
- `n · n = 6.4·10^9`. Any method that adds up both sides again for every split does about that much work: far too slow for 1 second.

Questions about the output:

- What do we print? **1 line, 2 numbers:** the smallest gap, then `k`.
- Is the gap ever missing? No. Since `n ≥ 2`, there is always at least 1 split.

> **Note:** "Non-empty", "first" and the limits are all part of step 1. Most wrong answers on problems like this come from a word that was read too fast, not from a bad idea.

The shape of the solution, before we know it:

```
read the days -> look at every split point -> keep the best gap and its first k -> print
```

## Coming Up With The Solution

Step 2 is the plan. We work small examples by hand, list the edge cases, write a brute force, and then look for the observation that makes it fast.

**Example 1:** `4 -2 7 -3 1 5` → `0 4`.

**Why this example?** It is the first sample. It has gains and losses, and the best split is not in the middle. Let's write all 5 splits. The total is 12.

```
k = 1: left  4, right  8, gap 4
k = 2: left  2, right 10, gap 8
k = 3: left  9, right  3, gap 6
k = 4: left  6, right  6, gap 0
k = 5: left  7, right  5, gap 2
```

The smallest gap is 0, at `k = 4`. Notice how the left total goes up and down: 4, 2, 9, 6, 7. Losses make it move both ways, so we cannot stop early when the left side "passes half".

**Example 2:** `5 -5` → `10 1`.

**Why this example?** With 2 days there is only 1 legal split: Rohan takes 5, Simran takes -5, gap 10. But look what happens if we forget the word "non-empty": giving Simran both days makes the totals 0 and 0, a gap of 0. That looks better, and it is not allowed. This tiny case is exactly the test that catches the mistake.

**Example 3:** `1000000000 1000000000 1000000000 1000000000 -1000000000` → `1000000000 1`.

**Why this example?** The total is 3·10^9, already more than an `int` holds. The splits give gaps 10^9, 10^9, 3·10^9 and 5·10^9, so `k = 1` and `k = 2` tie. The rule "first" picks `k = 1`. 1 example checks both the 64-bit sums and the tie rule.

Edge cases from step 2, written down before any code:

- `n = 2`: exactly 1 split, `k = 1`.
- All days 0: every split has gap 0, and the answer is `0 1`.
- A big gain on day 1 and the same loss on day `n`: every legal split has a huge gap, but an empty side would give a tiny one.
- Mostly losses: the totals are negative, and the gap is still a size.
- Results near 10^9 for many days: sums far past 2147483647.

### Brute force

Do exactly what the statement says. For every `k` from 1 to `n - 1`, add up the first `k` days and the last `n - k` days from scratch, and keep the first `k` with the smallest gap.

```
best = none
for k = 1 .. n - 1:
    left  = a_1 + ... + a_k
    right = a_(k+1) + ... + a_n
    gap = |left - right|
    if best is none or gap < best: best = gap, best_k = k
print best, best_k
```

It is clearly correct: it is the definition. The strict `<` keeps the first `k` on a tie. But each split costs `n` additions, so the whole thing costs about `n · n` = 6.4·10^9 additions for the largest test. In Python that is hours. We keep it only as the checker for step 4.

Let's see the waste on Example 1. For `k = 3` the brute force adds 4, -2 and 7 to get the left side 9, and then adds -3, 1 and 5 to get the right side 3. For `k = 4` it starts again from nothing: 4, -2, 7 and -3 for the left side, then 1 and 5 for the right side. 3 of those 4 left additions were already done 1 step earlier, and the right side lost only the day -3. Writing the work out like this, on paper, is how you find what to remove.

### Optimal

Look at what the brute force repeats. When `k` grows by 1, the left side gains exactly 1 day, `a_k`, and the right side loses that same day. Everything else is the same. Yet the brute force adds all the days again.

2 observations remove the repeated work:

1. **The right side is not new information.** `left + right = total`, always. So `right = total - left`, and the gap is `|left - (total - left)| = |2 · left - total|`. We compute `total` once.
2. **The left side is a running sum.** The left total for `k` is the left total for `k - 1`, plus `a_k`. This running value is called a **prefix sum**.

So 1 pass is enough:

```
total = sum of all days
pre = 0, best = none
for k = 1 .. n - 1:
    pre = pre + a_k
    gap = |2 * pre - total|
    if best is none or gap < best: best = gap, best_k = k
print best, best_k
```

Why is it correct? For each `k` it computes the same `left` as the brute force (by induction: `pre` after step `k` is `a_1 + ... + a_k`), and the same `right`, because `right = total - left` is just arithmetic. It compares the gaps in the same order with the same strict `<`. So it prints exactly what the brute force prints, with 1 addition per split instead of `n`.

On Example 1: total 12, and `pre` goes 4, 2, 9, 6, 7. The gaps `|2 · pre - 12|` are 4, 8, 6, 0, 2. The first 0 is at `k = 4`.

**Wrong turn 1: stop when the left side passes half.** With only gains, the left total climbs, so the best split is where it crosses `total / 2`, and you could stop there. Someone who tested only gains writes exactly that. **But this gives the wrong answer!** On Example 1 the left side first reaches half (6) at `k = 3`, where it is 9. Comparing `k = 2` and `k = 3` gives the gap 6 at `k = 3`, and the program prints `6 3`. The real answer is `0 4`, after the left side went down again because of the loss of 3 on day 4. With losses, every split must be checked.

> **Note:** "What does the brute force compute again and again?" is the most useful question in step 2. Here the answer was "almost the same sum, each time", and a running sum removed it.

**Wrong turn 2: let 1 side be empty.** It is natural to write the loop as `for k = 0 .. n`, "to be safe". This is wrong too. On Example 2 it prints `0 0`: Rohan gets no days and Simran gets both, with totals 0 and 0. With only gains, an empty side would never win, because it makes the gap the whole total, so the mistake hides on easy tests. With losses it wins easily: our tests include a huge gain on day 1 and the same loss on the last day, where an empty side gives a gap of a few rupees and every legal split gives about 2·10^9.

**Wrong turn 3: sums in `int`.** Each `a_i` fits in an `int`, so it is tempting to keep `total` and `pre` in `int`. On Example 3 the Java version prints `705032704 4` instead of `1000000000 1`: the total 3·10^9 wraps around, and so does every gap. Funny detail: on a test where every day is near 10^9 and the best gap is small, the `int` version sometimes prints the right line, because the wrap cancels out in `2 · pre - total`. Do not trust that. On random tests it fails at once.

**Wrong turn 4: keep the brute force.** It passes every small test and then runs out of time at `n = 80000`.

**Wrong turn 5: `<=` instead of `<`.** Then a later tie replaces an earlier one, and Example 3 prints `k = 2`. The rule says first.

**C++.** Read into `long long`, keep `total`, `pre` and `best` as `long long`, and use `llabs` (not `abs`, which takes an `int` on some setups). `2 * pre` is a `long long` times an `int`, so it is made in 64 bits.

**Java.** `long` for every sum and `Math.abs` on a `long`. Read with `BufferedReader` and `StringTokenizer`.

**Python and JavaScript.** Python integers never overflow. In JavaScript every sum stays below 2^53, so `number` would be exact, but our reference uses `BigInt` so that nobody has to check.

## Writing The Solution

Step 3 is to carry out the plan. The pseudocode above is already the program. Before typing, sanity checks:

- Does the loop run `k = 1 .. n - 1`, never 0 and never `n`?
- Are `total`, `pre` and the gap 64-bit?
- Is the comparison a strict `<`, so the first `k` wins a tie?
- Is `best` started as "none" (or -1), not as 0? Starting at 0 would keep `k = 0` forever.

If the plan has several steps, give each one a small helper with a clear name. Here the whole plan is 1 loop, but 1 helper still makes the code read like the plan: `gap(pre, total)` returns `|2 · pre - total|`. When you later read `if gap(pre, total) < best`, you see the idea, not the arithmetic. Our references write the formula inline because it is 1 short line; in a contest, either is fine. What matters is that every line of code maps to 1 line of the plan, so a bug has nowhere to hide.

[[code-tabs]]

The C++ code reads the days into a `vector<long long>`, adds them into `total`, then walks `k` from 1 to `n - 1` with the running `pre`. The Java code is the same with `long[]`. The Python code builds the list once and does the same loop. The line `right = total - pre` is not needed for the answer; it is there so that the dry run below can show both sides.

## Testing / Reflection

Step 4 is to look back and check. First, let's watch the code on sample 1.

[[visual:split-dry-run]]

The total is 12. At `k = 1`, `pre` is 4, the right side is 8 and the gap is 4: the best so far. At `k = 2`, `pre` is 2 and the gap is 8, worse. At `k = 3`, `pre` is 9 and the gap is 6, worse than 4. At `k = 4`, `pre` is 6 and the right side is 6: gap 0, the new best. At `k = 5` the gap is 2, not better. The program prints `0 4`.

Before anything else, run the program on all 3 samples and compare with the expected outputs character by character. A sample that passes proves little, but a sample that fails tells you at once, and it costs 1 minute. Then do the edge cases from step 2, by hand:

- `5 -5`: the loop runs once, `k = 1`, `pre = 5`, gap `|10 - 0| = 10`. Prints `10 1`.
- `0 0 0`: every gap is 0. The strict `<` keeps `k = 1`. Prints `0 1`.
- Example 3: total 3·10^9. Gaps 10^9, 10^9, 3·10^9, 5·10^9. Prints `1000000000 1`.

Then the stress test: many tiny random tests, the brute force against the fast code, stop at the first difference.

```
for i in $(seq 1 500); do
  echo "$i 7 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The tests have 7 days with results from -10 to 10, so ties and negative totals come up often. Our solution agreed with the brute force on all 500. The version with `k = 0 .. n` failed on the very first seed, `-6 8 -8 -2 -7 5 4`. Its total is -6. The best legal split is `k = 1`, with a gap of 6. But an empty left side also gives a gap of `|0 - (-6)| = 6`, and because `k = 0` comes first, that program printed `6 0` instead of `6 1`. Without the stress test we would have needed to think of this exact tie ourselves.

> **Note:** Make the stress test's numbers small on purpose. With results from -10 to 10, ties and totals near 0 happen all the time, and those are exactly the cases where the off-by-one and the tie rule break.

**Time complexity:** O(n). 1 pass to add up the total, 1 pass over the splits.

**Space complexity:** O(n) for the list of days. (You could even read the days twice to avoid storing them, but the list is small.)

Interesting observations:

- **A sum and its complement.** Once you know `total`, the right side is free: `total - left`.
- **A running sum turns O(n^2) into O(n).** This is the first prefix sum of the course; it will come back often.
- **Losses change the picture.** With only gains, the left total grows, the gap shrinks and then grows, and an empty side never wins. With losses none of that holds, so we check every split.

How we tested it:

- The brute force checked every small test.
- Tests with a big gain first and the same loss last catch an empty side.
- Tests that are mostly 0 make many ties and check the "first" rule.
- Tests with results near 10^9 and random large tests catch `int` sums.
- Tests with `n = 80000` stop the brute force.

Common mistakes:

- Letting `k` be 0 or `n`.
- `int` sums.
- `<=` instead of `<` on ties.
- Stopping early when the left side "passes half": with losses it can come back.

Related problems in this chapter: `equalise-by-increments` (1 pass with a total and a minimum) and `window-of-k-sum` (a running sum over a moving window).

Interview follow-ups:

- **What if we must print every best `k`?** Do the same pass twice: first find `best`, then print every `k` whose gap equals it.
- **What if the 2 partners may each skip some days?** Then it is a different problem (choosing subsets), much harder; a split point is what keeps this one easy.
- **What if the days arrive 1 by 1 and we cannot store them?** The gap needs `total`, which we only know at the end. So store the prefix sums as they come (that is the same memory as the list), or read the input twice. There is no way around knowing the total first.
- **What if there are many questions "best split inside days `l..r`"?** Build the prefix sums once; each question is then a pass over `l..r` using `pre[k] - pre[l - 1]` for the left side.

**Revision card:** split into a non-empty prefix and suffix. With `total` known, the gap for prefix sum `pre` is `|2 · pre − total|`. 1 pass, strict `<` for the first `k`, 64-bit sums, `k` only from 1 to `n − 1`.

**When the brute force adds up almost the same numbers again and again, keep a running sum and let `total - left` give you the other side.**
