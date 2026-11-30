## Problem

**Given the profits of `n` days, `p[1..n]` (some can be negative or 0), print the largest total of a run of days in a row, and among all runs with that total, the greatest number of days.**

```
Input:
7
2 -2 2 0 -5 1 1

Output:
2 4
```

No run totals more than 2. But 6 runs total exactly 2: day 1 alone, day 3 alone, days 1 to 3, days 3 to 4, days 6 to 7, and days 1 to 4 (`2 - 2 + 2 + 0 = 2`). The longest of them is days 1 to 4, with 4 days. So we print `2 4`.

## Understand The Problem

Let's not jump to code. This is the maximum subarray problem from the lesson with 1 extra question, and that extra question is where all the care goes.

A **run** is a subarray: a first day `lo`, a last day `hi` with `lo ≤ hi`, and every day in between. Its total is the sum of those days, and its **length** is `hi - lo + 1`. We want 2 things:

1. **`S`**, the largest total of any run.
2. **`L`**, the largest length among the runs whose total is exactly `S`.

Why can there be many runs with the same total? Because 2 kinds of days change the length but not the total:

- **Days of 0.** Adding a 0 to a run leaves its total alone.
- **Blocks that cancel out.** A gain of 2 then a loss of 2, or `-1, 1`, add up to 0. Gluing such a block to a run keeps the total and adds days.

That is why ties are real here, not a corner case. Example 1 has 6 runs that tie at 2.

The details that decide the output:

- **A run has at least 1 day.** The empty run is not allowed, so when every profit is negative, `S` is the largest single profit, negative, and `L` is 1.
- **`L` belongs to `S`.** We want the longest run **with the best total**, not the longest run overall and not the length of the first best run we meet.
- **We print 2 numbers:** `S`, then `L`.

The shape of the solution, before we know it:

```
read p -> largest total S -> longest run with total exactly S -> print S and L
```

> **Note:** When a problem adds "and among the ties, the longest (or shortest, or earliest)", the tie rule becomes part of the algorithm, not a final touch. Ask early: **which inputs make ties?** Here it is zeros and cancelling blocks. Then make sure every step of the method keeps the information the tie rule needs.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is a profit? **From -10^9 to 10^9.** Negative, 0 and positive are all allowed.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs `long long` in C++ and `long` in Java. The length is at most `n`, so an `int` is fine for it.

### Questions about the output

- Can `S` be negative? **Yes,** when every day lost money.
- Can `S` be 0? **Yes,** for example when the best you can do is a day of 0.
- Is the output unique? **Yes.** `S` is fixed, and the largest length with total `S` is fixed. We do not print which days.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7`, profits `2 -2 2 0 -5 1 1` → `2 4`.

**Why this example?** It has a cancelling block (`2, -2`), a day of 0, and the best total 2 appears first in a 1-day run. A program that keeps the first best run prints `2 1`. A program that starts fresh when the running total hits 0 cuts days 1 and 2 away and prints `2 2`. Only careful tie handling gives `2 4`.

**Example 2:** `n = 5`, profits `-3 -1 -4 -1 -6` → `-1 1`.

**Why this example?** Every day loses money. The best run is 1 day, the -1 on day 2 or day 4. Longer runs only add losses. A program that starts its best at 0 prints `0 0`, a run with no days.

**Example 3:** `n = 6`, profits `0 3 0 -1 1 0` → `3 6`.

**Why this example?** The best total 3 is reached by day 2 alone, but the 0s on both sides and the `-1, 1` block keep the total at 3 for the whole list. The answer's run starts before the 3 and ends after it. It checks that we extend through 0s at the start, too.

Let's start from index 0 on Example 1 and use the lesson's idea: for each day, the best run that **ends on that day**. We also write down how long it is.

- Day 1, profit 2: the run is day 1 alone. Total 2, length 1.
- Day 2, profit -2: extend from day 1: total 0, length 2. Or start fresh: -2. Extending is better.
- Day 3, profit 2: the run ending on day 2 totals 0. Extend: total 2, length 3. Start fresh: total 2, length 1. **Same total, but extending is longer.**
- Day 4, profit 0: extend: total 2, length 4.
- Day 5, profit -5: extend: -3, length 5. Start fresh: -5. Extend.
- Day 6, profit 1: the run ending on day 5 is -3, a loss. Start fresh: 1, length 1.
- Day 7, profit 1: extend: 2, length 2.

The best total is 2, reached with lengths 1 (day 1), 3 (day 3), 4 (day 4) and 2 (day 7). The longest is 4.

Observations:

- **Plain Kadane already finds `S`.** The question is only how to keep the length right.
- **At day 3 there was a tie inside Kadane itself:** "start fresh" and "extend" gave the same total. Extending kept more days. So when the old total is exactly 0, we must **extend**.
- **There was also a tie between days:** the totals on days 1, 3, 4 and 7 were all 2. We must keep the **longest**, not the first.
- **The best must start from a real run,** day 1, because every total can be negative.

### Brute force

The plain way: for every first day `lo`, extend the run 1 day at a time with a running total, and compare every run with the best.

```
best = p[1], bestLen = 1
for lo = 1 to n:
    total = 0
    for hi = lo to n:
        total = total + p[hi]
        len = hi - lo + 1
        if total > best or (total == best and len > bestLen):
            best = total, bestLen = len
print best, bestLen
```

This is clearly correct: it sees every run exactly once and applies the 2 rules directly. The running total makes each run O(1), so it is `n(n + 1)/2` steps.

How slow is it? For `n = 2 · 10^5` that is about `2 · 10^10` steps. Even fast C++ needs several seconds, and the limit is 1 second. On small tests it is the perfect checker; it is our `brute.py`.

### Optimal

Kadane keeps, for the current day `i`, the best total of a run that ends on day `i`. Call it `cur`, and its length `curLen`. The rule from the lesson is "start fresh or extend":

```
cur(i) = max(p[i], cur(i - 1) + p[i])
```

Extending wins when `cur(i - 1) > 0`. Starting fresh wins when `cur(i - 1) < 0`. And when `cur(i - 1) = 0`, both give the same total, `p[i]`. That is the tie we saw on day 3. Extending gives `curLen(i - 1) + 1` days, starting fresh gives 1 day. So **on a 0 we extend**:

```
if cur >= 0:  cur = cur + p[i], curLen = curLen + 1     // extend (also on exactly 0)
else:         cur = p[i],       curLen = 1               // start fresh
```

Then the answer is updated with the 2-part rule:

```
if cur > best or (cur == best and curLen > bestLen):
    best = cur, bestLen = curLen
```

Both `cur` and `best` start at day 1: `cur = best = p[1]`, `curLen = bestLen = 1`.

Let's walk Example 3, `0 3 0 -1 1 0`:

- Day 1: `cur = 0`, length 1. `best = 0`, length 1.
- Day 2, profit 3: old `cur` is 0, so extend: `cur = 3`, length 2. Larger: `best = 3`, length 2.
- Day 3, profit 0: extend: 3, length 3. Equal and longer: `best = 3`, length 3.
- Day 4, profit -1: extend: 2, length 4. Smaller, no change.
- Day 5, profit 1: extend: 3, length 5. Equal and longer: length 5.
- Day 6, profit 0: extend: 3, length 6. Equal and longer: length 6.

We print `3 6`. Notice that day 2 extended from a 0 on day 1. With "start fresh on 0" the run would begin at day 2 and the answer would be `3 5`.

**Why is it correct?** There is a clean way to see it with prefix sums. Let `pre[0] = 0` and `pre[i] = p[1] + ... + p[i]`. A run `lo..hi` totals `pre[hi] - pre[lo - 1]`. For a fixed end `hi`, the best total ends at `hi` and starts just after the **smallest** prefix sum among `pre[0..hi - 1]`. Kadane's `cur` is exactly `pre[hi] - (that minimum)`: it starts fresh precisely when the running total goes below 0, which is when `pre[hi - 1]` drops **strictly** below the old minimum. When `pre[hi - 1]` only equals the old minimum (running total exactly 0), it keeps the old, earlier start. So `cur` always starts right after the **earliest** smallest prefix sum, which is the **longest** run with the best total that ends at `hi`.

Now, if a run ending at `hi` has the global best total `S`, its start must sit at a smallest prefix sum (any other start would leave a bigger total possible). So the longest run with total `S` that ends at `hi` is exactly what `cur` and `curLen` describe at day `hi`. Taking the longest over all `hi` with `cur = S` gives `L`. That is what the 2-part update does.

Now the tempting wrong turns.

The first is the plain Kadane update, `if (cur > best)`. It finds `S` perfectly. On Example 1 it records `best = 2` on day 1 with length 1, and later runs of total 2 are not **larger**, only equal, so they never replace it. It prints `2 1`. **But this gives the wrong answer!** The lesson: a tie rule needs its own branch in the comparison. "Larger" alone keeps the first; here we need "larger, or equal and longer".

The second is to start fresh when the running total is **not positive**, `if (cur > 0) extend else start fresh`. Many versions of Kadane are written that way, and for the total alone it makes no difference. But on Example 1, day 2 leaves the running total at exactly 0, so day 3 starts fresh and loses days 1 and 2. The best total 2 is then reached with lengths 1, 1, 2 and 2, and the program prints `2 2`. The lesson: when 2 choices tie on the value you optimise, pick the one that is better for the tie rule. A total of 0 costs nothing, so its days are free.

The third is to start the best at 0 with length 0, "nothing found yet". With any positive profit it may work by luck. On Example 2 no run reaches 0, so the program prints `0 0`, an empty run, which the statement forbids. The lesson from the whole chapter: start `best` at a real run, day 1, or below every possible total, like `LLONG_MIN` or `Long.MIN_VALUE`.

> **Note:** For "longest run with the best total", extend on `cur >= 0` and update on `cur > best || (cur == best && curLen > bestLen)`. For "shortest run with the best total", you would do the opposite: start fresh on `cur <= 0` and prefer the smaller length. The operator carries the tie rule.

**C++: Kadane with lengths, `long long` totals.**

```cpp
long long cur = p[0], best = p[0];
int curLen = 1, bestLen = 1;
for (int i = 1; i < n; i++) {
    long long x = p[i];
    if (cur >= 0) { cur += x; curLen++; }
    else { cur = x; curLen = 1; }
    if (cur > best || (cur == best && curLen > bestLen)) {
        best = cur; bestLen = curLen;
    }
}
cout << best << " " << bestLen << "\n";
```

The update happens after every day, including day 1's values set before the loop. Lengths stay `int` because they never pass `n = 2 · 10^5`.

**Java: the same with `long`.**

```java
long cur = p[0], best = p[0];
int curLen = 1, bestLen = 1;
for (int i = 1; i < n; i++) {
    long x = p[i];
    if (cur >= 0) { cur += x; curLen++; }
    else { cur = x; curLen = 1; }
    if (cur > best || (cur == best && curLen > bestLen)) {
        best = cur; bestLen = curLen;
    }
}
System.out.println(best + " " + bestLen);
```

Read the profits with `in.nextLong()` into a `long[]`. In Java `cur == best` on 2 `long` variables compares the numbers, so it is safe; it would not be safe on 2 `Long` objects, which compare references.

## Writing The Solution

If the 2 tie rules are clear, this part is short. Sanity checks first:

- Do `cur`, `best` start at day 1 with length 1, not at 0?
- Is the extend test `cur >= 0`, so a total of 0 keeps its days?
- Does the update cover both "larger" and "equal and longer"?
- Are the totals 64-bit?
- Is `S` printed first, then `L`?

[[code-tabs]]

All 5 programs make 1 pass, keep 4 values (`cur`, `curLen`, `best`, `bestLen`), extend on a non-negative running total and update on a larger total or an equal total with more days. C++, Java and C use 64-bit totals; JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe, and `===` compares them exactly.

## Testing / Reflection

Let's run the code on Example 1 and watch the run grow through the cancelling block and the 0.

[[visual:longest-run-dry-run]]

The running total goes 2, 0, 2, 2, -3, 1, 2, with lengths 1, 2, 3, 4, 5, 1, 2. The best total 2 is first seen with 1 day, then with 3 days, then with 4 days; the run of 2 days at the end only ties, and is shorter. The program prints `2 4`.

**Time complexity:** O(n). 1 pass with a few comparisons per day. For `n = 2 · 10^5` that is about 10^6 steps, against `2 · 10^10` for the brute force.

**Space complexity:** O(n) to store the profits, or O(1) if you update while reading, as the C and JavaScript programs do.

Interesting observations:

- **Ties come from zeros and cancelling blocks.** Any input with those needs a tie rule, and tests full of them.
- **Kadane has a tie of its own at `cur = 0`.** "Extend" and "start fresh" give the same total; the tie rule decides which.
- **Kadane is the prefix-sum minimum in disguise.** `cur` = `pre[i]` minus the smallest earlier prefix sum; extending on 0 means keeping the earliest smallest one.
- **`S` and `L` need different comparisons.** `S` only cares about `>`, `L` needs the equal case.
- **Start from a real day.** With all negative profits the answer is 1 day, never 0 days.

How we tested it:

- The brute force, trying every run with a running total, checked every small test.
- Tests with profits only in -1..1, half zeros, pairs like `x, -x`, and copies of 1 good block joined by blocks that cancel are full of ties. They catch both "keep the first best run" and "start fresh on 0".
- Tests where every profit is negative catch `best = 0`.
- Tests where all profits are 0 check the answer `0 n`.
- Tests with profits of 10^9 push the totals past 2^31.
- Tests with `n = 2 · 10^5` rule out anything quadratic.

Common mistakes:

- Updating only on `cur > best`, which reports the first best run's length.
- Starting fresh on `cur <= 0`, which throws away free days.
- Starting `best` at 0 and `bestLen` at 0.
- Forgetting to update the length when the run is extended.
- Keeping the totals in an `int`.
- Printing the longest run overall instead of the longest run with total `S`.

Related problems in this chapter: `pick-or-block-best` (Kadane next to the best subsequence), `cricket-best-spell` (Kadane with the position of the best block), and `positive-stretches-count` (counting runs with a positive total).

Interview follow-ups:

- **What if you must print the first and last day of that longest best run?** Keep `curStart`, set it to `i` when starting fresh, and save `curStart` and `i` together with `bestLen`.
- **What if, among the ties, you want the shortest run instead?** Start fresh on `cur <= 0` and update on `cur == best && curLen < bestLen`. Then the run starts after the **latest** smallest prefix sum.
- **What if you want the number of runs that reach `S`?** For each end, count how many earlier prefix sums equal the current minimum; keep a counter of the minimum's occurrences, reset it when a new strict minimum appears.
- **What if the days form a circle?** Then the best run may wrap around. Use the circular trick, total minus the smallest run, and take care with lengths there too. That is `circular-ring-best-sum`.
- **What if the run must have at least `k` days?** Use prefix sums with a running minimum of `pre[i - k]`. That is `best-stretch-min-length-k`.

**Revision card:** Kadane with lengths from day 1; extend when `cur >= 0`, start fresh when `cur < 0`; update on `cur > best` or `cur == best && curLen > bestLen`; never start at 0; O(n), 64-bit; ties come from zeros and cancelling blocks.

**When a tie rule is added to an optimisation, look for the ties inside the method too: in Kadane, a running total of exactly 0 is a tie between "extend" and "start fresh", and the longest-run rule says extend.**
