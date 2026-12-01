## Problem

**Given the results of `n` days, `v[1..n]` (profits are positive, losses negative), find the smallest total of a block of days in a row. A block has at least 1 day, so when every day is a profit the answer is the smallest day.**

```
Input:
8
3000 -2000 -1500 2500 -4000 1000 -1500 2000

Output:
-5500
```

The worst stretch is days 2 to 7: `-2000 - 1500 + 2500 - 4000 + 1000 - 1500 = -5500`. It has 2 good days inside it, day 4 and day 6. We cannot cut them out, because a stretch has no gaps, and stopping before them would leave the later losses outside.

## Understand The Problem

Let's not jump to code. This problem is the best spell of `cricket-best-spell` turned upside down, so let's see exactly what changes and what stays.

A stretch is **a block of days in a row**, a subarray, from day `l` to day `r`. Its total is the sum of the days inside. We want the **smallest** total. Joseph's bank asks for it because it shows the deepest hole the business has been in: if the bank lends him money, it wants to know how long a bad season he can survive.

The details that decide the output:

- **A stretch has at least 1 day.** There is no empty stretch with total 0.
- **Days can be positive, negative or 0.** A stretch with a loss in it can still contain good days.
- **If every day is a profit, the answer is positive.** Then every stretch is positive, and adding days only makes the total larger, so the smallest stretch is the single smallest day.
- **We print only the total.** It does not matter where the worst stretch is, or which one it is if several tie.

How many stretches are there? Like before, `n · (n + 1) / 2`: for `n = 8` that is 36, for `n = 2 · 10^5` about `2 · 10^10`.

The shape of the solution, before we know it:

```
read v -> look at stretches l..r -> keep the smallest total -> print it
```

> **Note:** "Smallest" problems hide the same trap as "largest" problems, with the signs flipped. In the largest version, all-negative input breaks a best that starts at 0. In the smallest version, all-positive input breaks a worst that starts at 0. Ask yourself which input makes your starting value a lie.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.** With 1 day, the answer is that day.
- How big is a result? **From -10^9 to 10^9.** Profits, losses and 0 are all allowed.
- How small can a total get? **Down to `-n · 10^9 = -2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 days of -10^9 make -3 · 10^9, below the smallest `int`, which is about -2.1 · 10^9.
- Are the results sorted? **No.** They are in the order of the days.

### Questions about the output

- Is there always an answer? **Yes.** Every single day is a stretch.
- Can the answer be positive? **Yes,** when every day is a profit.
- Can it be 0? **Yes,** for example when the worst stretch is a single day with 0, or a block that adds up to 0 and nothing is worse.
- Can several outputs be right? **No.** We print 1 number.

Short questions, but each one changes the code: the 64-bit type and the starting value of the worst.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8`, results `3000 -2000 -1500 2500 -4000 1000 -1500 2000` → `-5500`.

**Why this example?** The worst stretch is long and has good days inside it, so "add up only the bad days" or "stop at the first good day" both fail. It starts after a good day 1 and ends before a good day 8, so it also tests where a stretch should begin and end.

**Example 2:** `n = 4`, results `1200 800 1500 900` → `800`.

**Why this example?** There is no loss at all. Every stretch is positive, and the worst is the single smallest day, 800. A solution that starts its worst at 0 prints 0 here, but no stretch has a total of 0.

**Example 3:** `n = 6`, results `-500 700 -300 -400 200 -100` → `-700`.

**Why this example?** The worst stretch, days 3 and 4, is short. Growing it to the left costs the +700 of day 2, and growing it to the right costs the +200 of day 5. It shows that a good day can be worth stopping at, when it is big enough.

Let's start from index 0 on Example 3, the plain way: fix the first day `l` and grow the stretch with a running sum.

- `l = 1`: totals -500, 200, -100, -500, -300, -400. The smallest is -500.
- `l = 2`: totals 700, 400, 0, 200, 100. The smallest is 0.
- `l = 3`: totals -300, -700, -500, -600. The smallest is -700.
- `l = 4`: totals -400, -200, -300. The smallest is -400.
- `l = 5`: totals 200, 100. The smallest is 100.
- `l = 6`: total -100.

The smallest over all is -700, from `l = 3` to `r = 4`. That is the brute force in words.

Observations:

- **The worst stretch can be anywhere,** so we read every day at least once.
- **A stretch that ends on day `i` is day `i` alone, or day `i` added to a stretch that ends on day `i - 1`.** The same split as in Kadane for the maximum.
- **A positive prefix never helps a loss.** On `l = 2` the running total starts at +700. Any stretch that starts on day 2 is 700 better (less bad) than the same stretch started on day 3. So when the running total is positive, the start should jump forward.
- **This is the mirror image of the maximum.** The smallest total of `v` is minus the largest total of `-v`. Every rule flips: "negative" becomes "positive", `>` becomes `<`, `max` becomes `min`.

### Brute force

The plain way tries every `l` and grows `r` with a running sum.

```
worst = v[1]
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + v[r]
        if total < worst: worst = total
print worst
```

This is clearly correct: it sees every stretch, and `worst` starts at a real stretch, day 1 alone.

How slow is it? It looks at `n · (n + 1) / 2` stretches. For `n = 2 · 10^5` that is about **2 · 10^10 additions**. Even fast C++ does about 10^9 simple steps per second, so this needs about 20 seconds, and the limit is 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** If you already have a correct "largest" solution, you can solve the "smallest" problem by negating every value, running it, and negating the answer. It is a good way to check your flipped code: both must agree on every test.

### Optimal

Let's flip Kadane. Let `cur` be the **smallest** total of a stretch that ends exactly on the current day `i`. A stretch ending on day `i` is either day `i` alone, total `v[i]`, or a stretch ending on day `i - 1` plus day `i`, and the smallest of those is `cur + v[i]`. So the new `cur` is the smaller of `v[i]` and `cur + v[i]`, and that only depends on the sign of the old `cur`:

```
if cur > 0:  cur = v[i]          // the earlier days are a profit: they only soften the loss
else:        cur = cur + v[i]    // the earlier days are a loss (or 0): carry them
worst = min(worst, cur)
```

When `cur` is exactly 0 both choices give the same total. Since we print only the total, it does not matter which one we pick; we extend.

Let's walk Example 1. The results are `3000 -2000 -1500 2500 -4000 1000 -1500 2000`.

- Day 1: `cur = 3000`. Worst 3000.
- Day 2: `cur = 3000 > 0`, so start fresh: `cur = -2000`. Worse: worst -2000.
- Day 3: `cur ≤ 0`, extend: `cur = -3500`. Worst -3500.
- Day 4: extend: `cur = -3500 + 2500 = -1000`. Not worse.
- Day 5: `cur = -1000 ≤ 0`, extend: `cur = -5000`. Worst -5000.
- Day 6: extend: `cur = -4000`.
- Day 7: extend: `cur = -5500`. Worst -5500.
- Day 8: extend: `cur = -3500`.

We print -5500. Look at day 4: the good day lifts `cur` from -3500 to -1000, but -1000 is still a loss, so we keep carrying it. That is exactly why the worst stretch keeps days 4 and 6 inside: the losses before them are deeper than the profits are high.

Now Example 2, `1200 800 1500 900`, where everything is a profit:

- Day 1: `cur = 1200`, worst 1200.
- Day 2: `cur > 0`, start fresh: `cur = 800`. Worst 800.
- Day 3: `cur > 0`, start fresh: `cur = 1500`.
- Day 4: `cur > 0`, start fresh: `cur = 900`.

We print 800. With only profits, every day starts fresh, so `cur` is just each day alone, and `worst` is the smallest day. The rule handles this case on its own, as long as `worst` starts at day 1 and not at 0.

**Why is it correct?** By induction on `i`: after day `i`, `cur` is the smallest total of a stretch ending on day `i`. For day 1 it is `v[1]`, the only such stretch. For day `i`, the stretches ending there are day `i` alone or the stretches ending on day `i - 1` extended by day `i`; the smallest of the second kind is the old `cur` plus `v[i]`. We take the smaller of the 2. Every stretch ends on some day, so the smallest total of any stretch is the smallest `cur` over all days, which is `worst`.

Now the tempting wrong turns.

The first is **starting the worst at 0**, often together with the "reset to 0" style: add each day to `cur`, take `min(worst, cur)`, and set `cur = 0` when it turns positive. On Example 1 it still prints -5500. **But this gives the wrong answer!** On Example 2 no total ever goes below 0, so `worst` stays 0. That is the total of an empty stretch, which is not allowed. The lesson: in the minimum version, it is the all-positive input that exposes a fake starting value.

The second is **flipping only half of the code**. You copy the maximum version, `cur = max(v[i], cur + v[i])`, and change only the last line to `worst = min(worst, cur)`. It compiles and looks right. But `cur` is now the **largest** total ending on day `i`, so you are taking the smallest of the best totals, which is a different thing. On Example 3 it prints -500, the first day alone, and misses -700. When you flip an algorithm, flip every comparison in it, and test it on the mirrored examples.

The third is **the `int`**. In Java, `int cur` wraps silently: 3 days of -10^9 make -3 · 10^9, which wraps to a positive number, and the worst stretch vanishes. In C++ signed overflow is undefined. Use `long long` or `long`.

> **Note:** A quick way to be sure you flipped everything: write the maximum version, then replace `v[i]` with `-v[i]` in your head. Every `max` must become `min`, every `<` must become `>`, and every "if negative" must become "if positive". If a single line stayed the same, ask why.

**C++: Kadane for the minimum.**

```cpp
long long cur = v[0];
long long worst = v[0];
for (int i = 1; i < n; i++) {
    if (cur > 0) cur = v[i];    // start fresh: a profit so far only softens the loss
    else cur += v[i];           // carry the earlier days
    if (cur < worst) worst = cur;
}
cout << worst << "\n";
```

**Java: the same with `long`.**

```java
long cur = v[0];
long worst = v[0];
for (int i = 1; i < n; i++) {
    if (cur > 0) cur = v[i];    // start fresh: a profit so far only softens the loss
    else cur += v[i];           // carry the earlier days
    if (cur < worst) worst = cur;
}
System.out.println(worst);
```

Here `v` is 0-based, so day `i + 1` of the story is `v[i]`. Read the values with `in.nextLong()`, or at least add them into a `long`.

## Writing The Solution

If the walk above is clear, this part is short. Sanity checks first:

- Are `cur` and `worst` 64-bit?
- Does `worst` start at the first day, not at 0?
- Is the fresh start on `cur > 0` (a profit), not on `cur < 0`?
- Is the comparison `cur < worst`, with `min`, everywhere?
- With 1 day, do you print that day?

[[code-tabs]]

All 5 programs keep `cur`, start fresh when it is positive, and keep the smallest value seen, starting from day 1. C, C++ and Java use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of -2 · 10^14 are safe. Java reads with a small `BufferedReader` reader, because 2 · 10^5 numbers through `Scanner` would be slow. The code is the cricket spell's code with 3 signs flipped; the thinking was in finding which 3.

## Testing / Reflection

Let's run the code on Example 1 and watch the running total and the worst day by day.

[[visual:worst-dry-run]]

`cur` starts at 3000, then a fresh start on day 2 gives -2000, and from there it only extends: -3500, -1000, -5000, -4000, -5500, -3500. The worst goes down in 4 steps to -5500.

**Time complexity:** O(n). Each day is read once and does O(1) work. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(1) besides the input, and O(1) in total if you process the days while reading, as the C reference does.

Interesting observations:

- **The minimum is the maximum of the negated values, negated.** `min(sum) = -max(sum of -v)`. One algorithm, 2 problems.
- **A profit so far is dead weight for a loss.** The mirror of "a negative block is dead weight for a gain".
- **Good days can sit inside the worst stretch.** They stay when the losses on both sides are deeper than they are high.
- **The edge case flips too.** All-negative breaks `best = 0` in the maximum; all-positive breaks `worst = 0` in the minimum.
- **Flip every line, not just the last.** Half-flipped Kadane computes something else and still looks correct on many tests.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- Tests where every day is a profit, including 2 · 10^5 of them, catch `worst = 0`.
- Tests with good days inside a deep bad season catch a half-flipped `cur = max(x, cur + x)`.
- Stretches of days near -10^9 whose totals go below -2^31 catch an `int` total.
- All-negative tests check that the whole period can be the answer.
- Long tests with `n = 2 · 10^5` make sure the solution is O(n).

Common mistakes:

- Starting the worst at 0.
- Starting fresh on `cur < 0`, copied from the maximum version.
- Keeping `cur = max(x, cur + x)` and only changing the final `max` to `min`.
- Keeping totals in `int`.
- Thinking the worst stretch can only contain bad days.

Related problems in this chapter: `cricket-best-spell` (the same algorithm for the largest total, with indexes), `mandi-best-trade` (Kadane on daily changes, with a 0 floor), and `circular-ring-best-sum` (where the worst stretch is the key: on a circle, the best stretch that wraps around is the total minus the worst stretch in the middle).

Interview follow-ups:

- **What if you must also print where the worst stretch is?** Track the start on each fresh start, exactly as in `cricket-best-spell`, with the signs flipped.
- **What if the days form a circle?** Then the worst stretch either does not wrap (plain Kadane for the minimum) or it wraps, and then it is the total minus the best stretch in the middle. That is the mirror of `circular-ring-best-sum`.
- **What if you want the stretch with the largest absolute total, gain or loss?** Run both versions and take the one with the larger size. Each is O(n).
- **What if the bank asks for the worst stretch of exactly `k` days?** That is a fixed window: prefix sums or a sliding window, as in the prefix sums chapter.
- **What if new days keep arriving?** Kadane is already online: each new day updates `cur` and `worst` in O(1).

**Revision card:** if `cur > 0` then `cur = v[i]`, else `cur += v[i]`; `worst = min(worst, cur)`; `worst` starts at `v[1]`; all profits give the smallest day; O(n), O(1), 64-bit.

**The worst stretch is Kadane in a mirror: flip every sign, flip every comparison, and the edge case flips too, so all-positive input becomes the test that catches a worst that starts at 0.**
