## Problem

**Given `n` prices `p[1..n]` and a band `L..R` (both ends included), count the stretches `p[l..r]` whose largest price (the peak) lies in the band.**

```
Input:
7 3 6
2 5 1 7 4 3 8

Output:
7
```

The calm stretches are `2 5`, `5`, `2 5 1` and `5 1` (peak 5), `4` and `4 3` (peak 4), and `3` (peak 3, exactly `L`). The stretches `2` and `1` alone have peaks below 3, and every stretch that contains the 7 or the 8 has its peak above 6. So the answer is 7.

## Understand The Problem

This is a checkpoint problem, so the statement does not name the tool. Let's first be exact about what makes a stretch calm.

A **stretch** is a block of days in a row. Its **peak** is its highest price. The stretch is calm when `L ≤ peak ≤ R`. Read that twice, because it says less than it seems to:

- **Only the peak is checked.** The other days of a calm stretch can be anything **not above the peak**, including prices far below `L`. In the example, `2 5 1` is calm: 2 and 1 are below `L = 3`, but the peak 5 is in the band.
- **Both ends are included.** A peak of exactly `L` or exactly `R` is calm. The stretch `3` in the example has peak 3 = `L`, and it counts.
- **A stretch is a whole block,** so a price above `R` anywhere inside it pushes the peak above `R` and the stretch is not calm.

What do we count? Stretches, not days and not prices. With `n` days there are `n · (n + 1) / 2` stretches: about **2 · 10^10** for `n = 2 · 10^5`. If every price is in the band, every one of them is calm, so the answer itself can be about 2 · 10^10. That is far above the `int` limit of about 2.1 · 10^9.

The shape of the solution, before we know it:

```
read p, L, R -> count the stretches with L <= peak <= R, without visiting all 2 * 10^10 of them -> print the count
```

> **Note:** When a condition is "between L and R" on something that only grows (here, the peak of a stretch only grows when you add days), try counting "at most R" and "at most L - 1" separately and subtracting. Each one-sided count is usually much easier.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is a price? **From 1 to 10^9.** All positive.
- What is the band? **`1 ≤ L ≤ R ≤ 10^9`.** `L = R` is allowed: then the peak must be exactly that price.

### Questions about the output

- Can the answer be 0? **Yes,** when every price is above `R`, or when every stretch has its peak outside the band, as in the third sample.
- How big can it be? **Up to `n · (n + 1) / 2 = 20000100000` for `n = 2 · 10^5`.** That needs a 64-bit counter: `long long` in C++, `long` in Java.
- Is the output unique? **Yes,** it is a count.

Now we know exactly what to count. Let's find the way.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7`, band 3 to 6, prices `2 5 1 7 4 3 8` → `7`.

**Why this example?** It has prices below the band (2, 1), inside it (5, 4, 3) and above it (7, 8). It has a calm stretch that contains prices below `L` (`2 5 1`), and a calm stretch whose peak is exactly `L` (`3`). A solution that wants every price in the band, or that treats `L` as excluded, gets it wrong.

**Example 2:** `n = 4`, band 1 to 10, prices `3 3 3 3` → `10`.

**Why this example?** Every price is inside the band, so every stretch is calm, and the answer is the total number of stretches, `4 · 5 / 2 = 10`. With 2 · 10^5 such days the same reasoning gives 20000100000, which breaks an `int`.

**Example 3:** `n = 3`, band 5 to 6, prices `1 2 9` → `0`.

**Why this example?** The stretches without the 9 have peaks 1 and 2, too low. The stretches with the 9 have peak 9, too high. Nothing is calm. It shows that a stretch can fail from below as well as from above.

Let's go by hand on Example 1, starting from day 1, and list the stretches by their start with a running peak:

- Start on day 1: `2` (peak 2, low), `2 5` (5, calm), `2 5 1` (5, calm), `2 5 1 7` (7, high), and every longer one also contains the 7. 2 calm.
- Start on day 2: `5` (calm), `5 1` (calm), then the 7. 2 calm.
- Start on day 3: `1` (low), then the 7. 0 calm.
- Start on day 4: `7` and everything after it: high. 0 calm.
- Start on day 5: `4` (calm), `4 3` (calm), then the 8. 2 calm.
- Start on day 6: `3` (peak 3 = `L`, calm), then the 8. 1 calm.
- Start on day 7: `8` (high). 0 calm.

Total `2 + 2 + 0 + 0 + 2 + 1 + 0 = 7`.

Notice 2 things. First, once a stretch hits a price above `R`, every longer stretch from the same start is also out: the peak never comes down. Second, a stretch that is "low" (peak below `L`) can become calm later, when a price in the band joins it: `2` was low, `2 5` was calm.

### Brute force

The hand method, as code: for every start, extend to the right and keep a running maximum.

```
count = 0
for l = 1 to n:
    peak = 0
    for r = l to n:
        peak = max(peak, p[r])
        if L <= peak <= R: count = count + 1
print count
```

It is clearly correct: it looks at every stretch once, and `peak` is exactly its maximum. It is our `brute.py`.

How slow is it? It does 1 step per stretch, so `n · (n + 1) / 2` steps: about **2 · 10^10 for n = 2 · 10^5**. That is about 20 seconds in C++, and the limit is 1 second. In our tests this program in C++ was still running after 20 seconds.

To feel the size: with `n = 2 · 10^5` the brute force makes exactly `20000100000` passes through its inner loop, and each pass has a comparison, a maximum and a test. Even at a very optimistic 2 · 10^9 simple steps per second, that is 10 seconds of work for a 1 second limit.

You could speed it up a little by stopping the inner loop when `peak > R`, since no longer stretch can be calm. But if every price is in the band, `peak > R` never happens, and it is still 2 · 10^10 steps. Our tests include exactly that case.

> **Note:** "Break early when it can no longer succeed" is a good habit, but it does not change the worst case. Always ask which input never triggers the break.

### Optimal

Now let's recognise the pattern. The clues in the statement:

- **Clue 1: "count the stretches".** About `n^2 / 2` of them, so we cannot visit each one. We need to count many stretches at once.
- **Clue 2: "peak at most something" is easy.** A stretch has peak `≤ T` exactly when **every** price in it is `≤ T`. That turns a question about a maximum into a question about runs of "small" prices.
- **Clue 3: "between L and R, both included".** A 2-sided condition. Split it into 2 one-sided ones.

Clue 3 first. Every stretch with peak `≤ R` either has peak `≥ L` (calm) or peak `≤ L - 1` (too low). Those 2 groups do not overlap and together make all the stretches with peak `≤ R`. So:

```
calm = count(peak <= R) - count(peak <= L - 1)
```

Since prices are integers, `peak ≤ L - 1` is the same as `peak < L`.

Now clue 2: how do we count `count(peak ≤ T)` fast, for 1 threshold `T`? Call a price **small** if it is `≤ T`. A stretch has peak `≤ T` exactly when all its prices are small. So we need the number of stretches made only of small prices.

Look at the stretches that **end** on day `i`. If `p[i]` is not small, none of them qualifies, because they all contain day `i`. If `p[i]` is small, the qualifying stretches are `i..i`, `i - 1..i`, and so on, back to the start of the current run of small prices. So the number of qualifying stretches ending on day `i` is **the length of the run of small prices that ends on day `i`**. And that run length is easy to keep while walking:

```
run = run + 1   if p[i] <= T
run = 0         otherwise
count = count + run
```

This is the same "runs ending here" idea from the subarrays chapter: there, we counted the positive stretches by adding the length of the current positive run at every day.

Let's see it on 1 day. In Example 1 with `T = 6`, the stretches that end on day 3 are `1`, `5 1` and `2 5 1`. All 3 have only prices `≤ 6`, and there is no 4th, because day 1 is the first day. The run of prices `≤ 6` ending on day 3 is `2 5 1`, of length 3. On day 5 the run is just `4`, because day 4 (price 7) breaks it, and indeed the only stretch ending on day 5 with peak `≤ 6` is `4`: `7 4` already has peak 7.

Let's try it on Example 1 with `T = R = 6`. Small means `≤ 6`:

```
day:    1  2  3  4  5  6  7
price:  2  5  1  7  4  3  8
run:    1  2  3  0  1  2  0      sum = 9
```

So 9 stretches have peak `≤ 6`. And with `T = L - 1 = 2`, small means `≤ 2`:

```
day:    1  2  3  4  5  6  7
price:  2  5  1  7  4  3  8
run:    1  0  1  0  0  0  0      sum = 2
```

2 stretches have peak `≤ 2`: the single days `2` and `1`. So the answer is `9 - 2 = 7`, exactly the hand count.

The same check on the other 2 samples. In Example 2 every price is in the band 1 to 10, so `run_r` goes 1, 2, 3, 4 (sum 10) and `run_l` stays 0 (no price is below 1). The answer is `10 - 0 = 10`. In Example 3, with the band 5 to 6, `run_r` for prices `≤ 6` goes 1, 2, 0 (sum 3), and `run_l` for prices `< 5` goes 1, 2, 0 (sum 3). The answer is `3 - 3 = 0`: every stretch with peak `≤ 6` also has peak `< 5`.

Why not count the calm stretches directly with 1 run? Because being calm is not a property of each day. A stretch is "all prices `≤ R`" exactly when each of its days is `≤ R`, and that is what makes runs work. But "peak `≥ L`" depends on the whole stretch: `2` is not calm, `2 5` is. There is no single per-day test that a run could follow. The subtraction is what turns the band into 2 per-day tests.

We do not even need 2 separate passes. Walk the days once and keep both runs at the same time: `run_r` for prices `≤ R`, `run_l` for prices `< L`. On day `i`, `run_r - run_l` is the number of calm stretches that end on day `i`. Add it to the count.

There is a nice check hidden here: `run_r - run_l` is never negative. A price `< L` is also `≤ R`, because `L ≤ R`. So whenever `run_l` grows, `run_r` grows too, and whenever `run_r` is reset, `run_l` is reset as well. The run of very small prices always fits inside the run of small prices.

**Why is it correct?** Fix a day `i`. The stretches ending on day `i` with all prices `≤ R` are exactly `j..i` for `j` from `i - run_r + 1` to `i`: that is `run_r` stretches. Among them, the ones with all prices `< L` are `j..i` for `j` from `i - run_l + 1` to `i`, `run_l` stretches, and they are a subset. The difference is the set of stretches ending on day `i` with peak `≤ R` but not `< L`, that is with `L ≤ peak ≤ R`. Every stretch ends on exactly 1 day, so adding the differences over all days counts every calm stretch exactly once.

Now the tempting wrong turns.

The first is to misread the condition as "every price is in the band". It feels natural: "a calm stretch is a stretch of calm days". The code even looks almost the same: 1 run of prices with `L ≤ p[i] ≤ R`. On Example 2, where all prices are in the band, it prints 10, the right answer. **But this gives the wrong answer!** On Example 1 it misses `2 5`, `2 5 1` and `5 1`, because they contain prices below `L`, and prints 4. The lesson: read which quantity the condition is about. Here it is the peak, so low prices are allowed inside.

The second wrong turn is the lower bound. It is easy to write `count(peak ≤ R) - count(peak ≤ L)`, with the same `≤` on both sides, because it "looks symmetric". But that subtracts the stretches with peak exactly `L`, which are calm. On Example 1 it throws away the stretch `3` and prints 6. The fix is `peak ≤ L - 1`, which is `p[i] < L` in the run test. **When a band includes both ends, the subtracted count must stop 1 below the lower end.**

The third wrong turn is the counter type. Each day adds at most `run_r`, which is at most `n`, so it is easy to think "an `int` is enough". But the sum over all days is up to `n · (n + 1) / 2`, about 2 · 10^10. With every price in the band and `n = 2 · 10^5`, the right answer is 20000100000, and an `int` counter wraps to a wrong value. Use `long long` or `long` for the count.

> **Note:** Before choosing the type of a counter, compute its largest possible value from the constraints, not the largest single step. A sum of `n` steps of size up to `n` can reach `n^2 / 2`.

There is also another 1-pass way to say the same thing. Walk the days and remember 2 positions: `bad`, the last day with a price above `R`, and `good`, the last day with a price in the band. A stretch ending on day `i` is calm exactly when it starts after `bad` and reaches back to at least `good`. So day `i` adds `max(0, good - bad)` calm stretches. On Example 1, on day 3 we have `bad = 0` and `good = 2`, so it adds 2: the stretches `2 5 1` and `5 1`. Both ways are O(n) and correct; the run version follows directly from the "at most R minus at most L - 1" idea, so we use it.

**C++: 2 runs in 1 pass, a 64-bit count.**

```cpp
long long run_r = 0, run_l = 0, count = 0;
for (int i = 0; i < n; i++) {
    run_r = (a[i] <= R) ? run_r + 1 : 0;
    run_l = (a[i] < L) ? run_l + 1 : 0;
    count += run_r - run_l;
}
cout << count << "\n";
```

The 2 comparisons are the whole band: `<= R` keeps the upper end in, `< L` keeps the lower end in (it removes only peaks strictly below `L`).

**Java: the same with `long`.**

```java
long run_r = 0, run_l = 0, count = 0;
for (int i = 0; i < n; i++) {
    run_r = (a[i] <= R) ? run_r + 1 : 0;
    run_l = (a[i] < L) ? run_l + 1 : 0;
    count += run_r - run_l;
}
System.out.println(count);
```

`run_r` and `run_l` never pass `n`, so they could be `int`. Only `count` truly needs 64 bits, but making all 3 `long` costs nothing and removes the risk of `count += run_r - run_l` being computed in `int`.

## Writing The Solution

If the subtraction is clear, the code is a single loop. Sanity checks first:

- Is the upper test `p[i] <= R`, so a peak of exactly `R` counts?
- Is the lower test `p[i] < L`, so a peak of exactly `L` is **not** subtracted?
- Is each run reset to 0 when its test fails, and increased by 1 otherwise?
- Is `run_r - run_l` added for **every** day, including days where it is 0?
- Is the count 64-bit?

[[code-tabs]]

All 5 programs walk the prices once, keep the 2 runs and add their difference. C++, Java and C use 64-bit counters. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so a count of 2 · 10^10 is safe. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each day add the calm stretches that end on it.

[[visual:calm-stretches-dry-run]]

The days add 0, 2, 2, 0, 1, 2 and 0. Day 4 (price 7) and day 7 (price 8) reset both runs, and day 1 adds nothing because its only stretch, `2`, is too low. The count ends at 7.

**Time complexity:** O(n). 1 pass with 2 comparisons and 3 additions per day. For `n = 2 · 10^5` that is about 2 · 10^5 steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(n) to store the prices, or O(1) extra if each price is used while reading, as the C and JavaScript programs do.

Interesting observations:

- **A 2-sided band becomes 2 one-sided counts.** `count(≤ R) - count(≤ L - 1)` is a trick that works whenever the property only grows as the stretch grows.
- **"Max ≤ T" means "all ≤ T".** That turns maximums into runs.
- **The stretches ending on a day are counted by a run length.** It is the same idea as counting positive stretches in the subarrays chapter.
- **Low prices inside a calm stretch are fine.** Only the peak decides.
- **The answer is quadratic in size,** even though the algorithm is linear: we count stretches without listing them.
- **For 1 threshold there is a closed form.** Adding the run length on every day of a maximal run of length `len` gives `1 + 2 + ... + len = len · (len + 1) / 2`. In Example 1 with `T = 6`, the maximal runs `2 5 1` and `4 3` give `6 + 3 = 9`, the same 9 as before.

How we tested it:

- The brute force, with a running maximum over every stretch, checked every small test.
- Stretches that mix prices below `L` with a peak in the band catch the "every price in the band" reading.
- Tests where many prices are exactly `L` (including `L = R`) catch `<= L` in the subtracted run.
- Tests with every price in the band and `n = 2 · 10^5` make the answer 20000100000, which catches an `int` counter, and make the brute force do 2 · 10^10 steps even if it stops early on prices above `R`.
- Tests with prices only below `L`, only above `R`, and only at `L - 1`, `L`, `R` and `R + 1` check both ends of the band.

How to spot this pattern next time, in a timed test:

- **"count subarrays" plus "maximum (or minimum) in a range"** → count "at most R" minus "at most L - 1".
- **"maximum at most T"** → "all elements at most T" → runs, and each element adds the run length ending there.
- **an answer that counts subarrays** → it can reach `n^2 / 2`; use 64 bits.

Some of the small edge tests, with their answers worked out:

- `n = 1`, band 2 to 5: the price 3 gives 1 calm stretch, the price 1 gives 0 (too low) and the price 6 gives 0 (too high). These 3 tests check that each end of the band is applied to a single day.
- `n = 5`, band 4 to 4, prices `4 4 4 4 4`: every stretch has peak exactly 4, so all `5 · 6 / 2 = 15` are calm. The `<= L` mistake prints 0.
- `n = 5`, band 3 to 6, prices `1 1 6 1 1`: the calm stretches are the ones through day 3, with 3 choices of start and 3 of end: 9.
- `n = 6`, band 3 to 6, prices `2 7 2 7 2 5`: the 7s cut the days into pieces. Only `5` and `2 5` are calm: 2.
- `n = 6`, band 5 to 9, prices `1 2 3 4 5 1`: only the stretches through day 5 (price 5 = `L`) are calm, `5 · 2 = 10` of them.

Common mistakes:

- Counting only stretches whose every price is in the band.
- Subtracting `count(peak ≤ L)` instead of `count(peak ≤ L - 1)`.
- Using `< R` and losing the peaks equal to `R`.
- Keeping the count in an `int`.
- Forgetting to reset a run to 0 when a price fails its test.
- Looping over all stretches.

Related problems in this chapter: `all-stretch-totals-sum` (another question over all stretches, answered by counting per element instead of per stretch), `longest-mountain-stretch` (runs that rise and fall, kept while walking once), and `shortest-k-different-crops` (a variable window over the same kind of daily list).

Interview follow-ups:

- **What if the condition is on the minimum instead: count stretches whose lowest price lies in [L, R]?** "Min ≥ T" means "all ≥ T", so use runs of prices `≥ L` minus runs of prices `≥ R + 1`.
- **What if you need the number of stretches whose peak is exactly `X`?** That is the band `[X, X]`: runs of prices `≤ X` minus runs of prices `< X`.
- **What if there are many questions, each with its own band, on the same prices?** For 1 threshold `T`, `count(≤ T)` is the sum over the maximal runs of small prices of `len · (len + 1) / 2`. Precomputing this for every `T` needs sorting the prices and joining runs as `T` grows, which comes later in the course.
- **What if you want the sum of the peaks of all stretches?** Then each price's share is how many stretches have it as their peak, found with the nearest bigger price on each side, using a stack from a later module.
- **What if a calm stretch must also be at least `k` days long?** Among the stretches ending on day `i`, the ones with length at least `k` are the first `run - (k - 1)` of a run, if that is positive. So day `i` adds `max(0, run_r - k + 1) - max(0, run_l - k + 1)`, still in O(n).
- **What if the prices arrive as a stream, 1 per day, and the office wants the running answer every evening?** The loop already works that way: after reading day `i`, `count` is the answer for days 1 to `i`.

**Revision card:** `calm = count(peak ≤ R) - count(peak ≤ L - 1)`; peak `≤ T` means all prices `≤ T`; keep `run_r` (`≤ R`) and `run_l` (`< L`), add `run_r - run_l` each day, 64-bit; O(n).

**A band is 2 thresholds: count below the top, subtract what falls below the bottom, and let runs count whole groups of stretches at once.**
