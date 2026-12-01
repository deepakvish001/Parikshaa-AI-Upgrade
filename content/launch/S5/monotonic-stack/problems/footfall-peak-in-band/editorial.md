## Problem

**Given footfalls `f[1..n]` and a band `lo..hi`, look at every block of consecutive days. Its peak is its largest footfall. Count the blocks whose peak is inside the band, and add up their peaks. `n` can be `10^5`.**

```text
Input              Output
6 3 5              10 47
2 5 3 5 7 4
```

Ten stretches have their peak in `3..5`: eight with peak 5, one with peak 3 and one with peak 4. Their peaks add up to `8 · 5 + 3 + 4 = 47`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For "over all subarrays" problems the key questions are "how many subarrays are there?", "what if two elements tie for the max?" and "how big can the total get?". The first rules out the slow method, the second decides the comparisons, the third decides the types.

Let's break the statement into its **key parts**:

- A stretch is a **consecutive** block `l..r`. There are `n(n + 1) / 2` of them, single days included.
- The **peak** of a stretch is its **maximum** footfall.
- A stretch is **steady** when `lo ≤ peak ≤ hi`. Both ends of the band are included.
- We print **two numbers**: how many steady stretches, and the **sum of their peaks**.
- **Ties:** a stretch like `5 3 5` has two days with the peak 5. It is still **one** stretch, and its peak 5 is added **once**.

Before any logic, let's write the shape of the function we will fill in:

```python
def steady_stretches(f, lo, hi):
    # f: footfall per day; lo..hi: the band
    # return: (number of stretches with lo <= max <= hi, sum of those maxima)
    ...
```

We don't know the inside yet. But we know the size: `10^5` days give about `5 · 10^9` stretches. Even touching each stretch once is too much.

### Questions about the input

- How many days? **From 1 to `10^5`.**
- What is the footfall range? **1 to `10^6`.**
- Can footfalls repeat? **Yes.** That is where the tie rule matters.
- Is `lo ≤ hi`? **Yes**, always, and both are between 1 and `10^6`. The band can be a single value, like `2..2`.
- Can the band miss every day? **Yes**, then nothing is steady.

> **Note:** The questions are short, but each answer can change the solution. "Can footfalls repeat?" is the one that decides two comparisons in our code, one `<` and one `<=`. Swap them or make them equal and the answer changes.

### Questions about the method

- May we check every stretch? **Correct, but about `5 · 10^9` stretches.** Too slow.
- Can we sort the days? **No.** A stretch is a block of consecutive days; sorting breaks the blocks.
- Do we need to list the steady stretches? **No**, only how many and the sum of peaks. That is the hint for counting in groups.

### Questions about the order of work

- Do we need the stretches in any order? **No.** We only add numbers, and addition does not care about order. That freedom is what lets us group the stretches by their owner instead of walking them one by one.
- Do the left borders depend on the right ones? **No.** They come from two separate walks, so we can compute both arrays first and combine them in a final loop.

### Questions about the output

- How big is the count? At most `n(n + 1) / 2 = 5000050000`, more than `2147483647`. **64-bit.**
- How big is the sum? At most the count times `10^6`, about `5 · 10^15`. **64-bit.** It is also below `2^53`, so JavaScript numbers hold it exactly.
- What if nothing is steady? Print `0 0`.
- Are the two numbers on one line? **Yes**: the count first, then the sum, separated by a space.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
f = 5, band 3..5
stretch 5: peak 5, steady
answer 1 5
```

**Why this example?** The smallest input: one day, one stretch, and the peak sits exactly on the upper end of the band. It checks that both ends of the band are included.

```text
f = 2 2 2 2, band 2..2
stretches: 4 of length 1, 3 of length 2, 2 of length 3, 1 of length 4 = 10
every peak is 2
answer 10 20
```

**Why this example?** All days are equal, so **every** stretch has a tie for the peak. A method that counts a stretch once per peak day gets this wrong. It is the second sample.

```text
f = 1 2 3 4 5, band 10..20
every peak is at most 5
answer 0 0
```

**Why this example?** No stretch is steady. The answer must be `0 0`, not an empty line.

```text
f = 2 5 3 5 7 4, band 3..5
steady: 1-2, 1-3, 1-4, 2-2, 2-3, 2-4, 3-4, 4-4 (peak 5), 3-3 (peak 3), 6-6 (peak 4)
answer 10 47
```

**Why this example?** It is the first sample. It mixes a day below the band (2), a day above it (7) that blocks every stretch through it, and two equal peaks (the 5s) with a lower day between.

Let's write down what we notice:

- Every stretch has a peak, and that peak is **one of its days**. So every stretch can be "given" to a day.
- A day above `hi` **poisons** every stretch that contains it: those stretches can never be steady.
- If we knew, for each day `i`, how many stretches have day `i` as their peak, we could add up those numbers for the days inside the band. The sum of peaks would come the same way: that number times `f[i]`.

### Brute force

Check every stretch with a running maximum:

```python
def steady_stretches(f, lo, hi):
    cnt = total = 0
    for l in range(len(f)):
        top = 0
        for r in range(l, len(f)):
            top = max(top, f[r])
            if lo <= top <= hi:
                cnt += 1
                total += top
    return cnt, total
```

This is **`O(n^2)`**, about `5 · 10^9` steps for `n = 10^5`. Too slow in every language; our large tests make it run out of time. But it is the safest checker for small inputs, because it follows the definition word for word, ties included.

What could be faster? Let's go through the usual boxes:

- `O(n log n)` with sorting: blocks of consecutive days break if we sort. No.
- `O(n)` with a **trick for the count alone**: the number of stretches with peak `≤ x` is easy, because such a stretch must avoid every day above `x`, so it lives inside a run of days that are all `≤ x`; a run of length `L` has `L(L + 1) / 2` stretches. Then "peak in `lo..hi`" is "peak `≤ hi`" minus "peak `≤ lo − 1`". This gives the **count** in `O(n)`, but not the **sum of peaks**. Keep it as a check. On the first sample: the days `≤ 5` form the runs `2 5 3 5` and `4` (the 7 splits them), giving `10 + 1 = 11` stretches with peak `≤ 5`. The days `≤ 2` form the run `2`, giving 1 stretch with peak `≤ 2`. So `11 − 1 = 10` stretches have their peak in `3..5`. The count matches the sample, with no stack at all.
- `O(n)` with a **stack**: the contribution technique from the lesson counts, for every day, the stretches where it is the peak. That gives both numbers at once.

> **Note:** Don't decide yet which observation will be useful; list them all. The run trick is a nice second method for the count, and having two independent methods for the same number is the best way to test.

### Optimal

Let's turn the question around: instead of "for each stretch, what is its peak?", ask **"for each day `i`, in how many stretches is day `i` the peak?"**. Call that number `ways(i)`. Then

```text
count = sum of ways(i)        over days with lo <= f[i] <= hi
total = sum of ways(i) * f[i] over the same days
```

A stretch `l..r` has day `i` as its peak if `l ≤ i ≤ r` and every day in `l..r` has footfall `≤ f[i]`. Without ties, that is easy: the stretch can reach left until the nearest day that is strictly busier, and right the same way. If `L` is that day on the left and `R` on the right, then `l` can be any of `L + 1, ..., i` (that is `i − L` choices) and `r` any of `i, ..., R − 1` (`R − i` choices), so `ways(i) = (i − L) · (R − i)`.

**Now the ties.** In `5 3 5`, both 5s are "a day with the maximum footfall" in the whole stretch. If both claim it, the stretch is counted twice. We need a rule that gives every stretch to **exactly one** of its peak days. The simple rule: **the leftmost peak day owns the stretch.**

For day `i` to be the leftmost peak of `l..r`:

- every day in `l..i − 1` must be **strictly less** than `f[i]` (an equal day there would be a peak further left);
- every day in `i + 1..r` must be **at most** `f[i]` (equal days on the right are fine, they are not leftmost).

So the borders are:

- `left[i]` = the nearest day before `i` with footfall **`≥ f[i]`** (an equal day on the left stops us), or `-1`;
- `right[i]` = the nearest day after `i` with footfall **`> f[i]`** (an equal day on the right does not stop us), or `n`.

And `ways(i) = (i − left[i]) · (right[i] − i)`.

Why is every stretch counted **exactly once**? Take any stretch and let `i` be the leftmost day in it with the peak footfall. Days before `i` in the stretch are strictly smaller (else `i` would not be leftmost), and days after are at most the peak. So `l > left[i]` and `r < right[i]`: the stretch is among the `ways(i)` of day `i`. And no other day `j` counts it: if `j` is not a peak day, some day in the stretch is bigger, so the stretch crosses `j`'s borders; if `j` is a peak day to the right of `i`, then `i` is in the stretch with `f[i] = f[j]`, and `left[j] ≥ i`, so the stretch crosses `j`'s left border.

> **Note:** "Strict on one side, not strict on the other" is the tie rule of every contribution count. Which side gets the `≥` does not matter, as long as the two sides differ. Here we stop at equal days on the left and walk through them on the right.

Both borders come from the stacks of the lesson:

- `left`: walk from the left; pop while `f[top] < f[i]`; the top that remains is the previous day with footfall `≥ f[i]`.
- `right`: walk from the right; pop while `f[top] <= f[i]`; the top that remains is the next day with footfall `> f[i]`.

Why does popping work for `left`? When day `i` pops a day `j` with `f[j] < f[i]`, day `j` can never be the "previous day with footfall `≥` something" for a later day `k`: if `f[j] ≥ f[k]`, then also `f[i] > f[j] ≥ f[k]`, and `i` is closer to `k`. So `j` is useless from now on. Days that are not popped stay, and the stack, read from bottom to top, holds footfalls that never go up. The same argument with `≤` works for `right`.

Here are the two walks on `2 5 3 5 7 4`. Stacks are written bottom to top as `day(footfall)`, 0-based:

```text
left walk (pop while f[top] < f[i])          right walk (pop while f[top] <= f[i])
i  pops         stack after       left[i]    i  pops           stack after      right[i]
0  -            0(2)              -1         5  -              5(4)             6
1  0            1(5)              -1         4  5              4(7)             6
2  -            1(5) 2(3)         1          3  -              4(7) 3(5)        4
3  2            1(5) 3(5)         1          2  -              4(7) 3(5) 2(3)   3
4  3, 1         4(7)              -1         1  2, 3           4(7) 1(5)        4
5  -            4(7) 5(4)         4          0  -              4(7) 1(5) 0(2)   1
```

On the left walk, day 3 (footfall 5) pops day 2 (footfall 3) but **not** day 1 (footfall 5), because `5 < 5` is false: the equal day stays and becomes `left[3]`. On the right walk, day 1 (footfall 5) pops day 3 (footfall 5), because `5 <= 5` is true: the equal day is walked through, and `right[1]` becomes the 7 on day 4.

Here is everything on the first sample, `2 5 3 5 7 4` with band `3..5` (0-based days):

```text
i  f[i]  left[i] (prev >=)  right[i] (next >)  ways = (i-left)*(right-i)  in band?  adds
0  2     -1                 1                  1 * 1 = 1                  no        -
1  5     -1                 4                  2 * 3 = 6                  yes       6, 30
2  3     1                  3                  1 * 1 = 1                  yes       1, 3
3  5     1                  4                  2 * 1 = 2                  yes       2, 10
4  7     -1                 6                  5 * 2 = 10                 no        -
5  4     4                  6                  1 * 1 = 1                  yes       1, 4
count = 6 + 1 + 2 + 1 = 10, total = 30 + 3 + 10 + 4 = 47
```

Look at the two 5s. Day 1 walks right **through** the equal 5 on day 3 and stops at the 7: it owns the stretches starting on days 0 or 1 and ending on days 1, 2 or 3, six of them. Day 3 is **stopped** on the left by the equal 5 on day 1: it owns only the stretches starting on day 2 or 3 and ending on day 3, two of them. The stretch `5 3 5` (days 1 to 3) belongs to day 1 only. Also check: all `ways` add up to `1 + 6 + 1 + 2 + 10 + 1 = 21 = 6 · 7 / 2`, the total number of stretches. Every stretch is owned exactly once.

The second sample, `2 2 2 2` with band `2..2`, shows the rule on a pure tie. Every left walk stops at the equal day just before, so `left = [-1, 0, 1, 2]`. Every right walk passes all the equal days, so `right = [4, 4, 4, 4]`. The `ways` are `1 · 4 = 4`, `1 · 3 = 3`, `1 · 2 = 2` and `1 · 1 = 1`, which add up to 10, and the sum is `10 · 2 = 20`. Day 0 owns every stretch that starts on day 0, day 1 every stretch that starts on day 1, and so on: the leftmost day of a stretch of equal days is its first day.

What about day 4, the 7? It owns 10 stretches, every stretch that contains it, because nothing is busier. None of them is steady, since 7 is above the band, so we skip its `ways`. But the 7 still did its job as a border: it stopped the right walks of both 5s at day 4. If the 7 were removed before the walks, the 5 on day 1 would walk right to the end and claim stretches such as days 1 to 5, whose real peak is 7. The band decides **which owners we add**, never **where the borders are**.

**Wrong turn 1: strict on neither side.** If both walks pass through equal days (`left` = previous **strictly** bigger, `right` = next strictly bigger), then on `2 2 2 2` every day's borders are `-1` and `4`, and every day claims all of its stretches: `1 · 4 + 2 · 3 + 3 · 2 + 4 · 1 = 20` instead of 10. **Lesson: if two equal values both "win", a stretch with both is counted twice.**

**Wrong turn 2: strict on both sides.** If both walks stop at equal days, then on `2 2 2 2` every day owns only the single-day stretch: 4 instead of 10. The stretch `2 2` belongs to nobody. **Lesson: if both equal values "lose", the stretch is lost. Exactly one of them must win, so the two comparisons must differ.**

Both wrong turns pass every test without repeated footfalls. That is why our tests use small footfall ranges (1 to 3) and long runs of equal days.

Pseudocode:

```text
left  = previous index with f >= f[i]   (stack from the left,  pop while f[top] <  f[i])
right = next index with f > f[i]        (stack from the right, pop while f[top] <= f[i])
cnt = total = 0
for i in 0 .. n - 1:
    ways = (i - left[i]) * (right[i] - i)
    if lo <= f[i] <= hi:
        cnt += ways
        total += ways * f[i]
return cnt, total
```

Each walk pushes and pops each index at most once, so the whole method is **`O(n)`**.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the left walk pop with `<` and the right walk with `<=`? Yes: one strict, one not.
- Are the empty-stack borders `-1` on the left and `n` on the right? Yes.
- Is `ways` computed in 64 bits? Yes. `(i − left)` and `(right − i)` each fit in an `int`, but their product can be about `2.5 · 10^9`. In Java and C++ we cast one factor to `long` / `long long` before multiplying.
- Are `cnt` and `total` 64-bit? Yes.
- Are both ends of the band inclusive, `lo <= f[i] <= hi`? Yes.
- Do days outside the band still go through the stacks? Yes. A day above `hi` must still be a border for the days around it; we only skip adding its own `ways`.

That last check is easy to miss. If we removed the days outside the band before building the stacks, a 7 would no longer stop the 5s around it, and stretches with peak 7 would be counted as if their peak were 5.

[[code-tabs]]

The code is two stack walks and one loop. The thinking was in the tie rule and in "count per day, not per stretch".

> **Note:** A good check for any contribution count: add `ways(i)` over **all** days, ignoring the band. The result must be exactly `n(n + 1) / 2`. If it is bigger, ties are counted twice; if smaller, some stretches are lost.

## Testing / Reflection

Let's watch the last loop on the first sample: for each day, how many stretches it owns, and the running count and sum for the days inside the band.

[[visual:peak-band-dry-run]]

### What is the time complexity?

Two stack walks, each pushing and popping every index at most once, and one loop over the days. The time complexity is **`O(n)`**, a few hundred thousand steps for `n = 10^5`.

```text
method                     n = 10^5
every stretch              about 5 * 10^9 steps
runs trick (count only)    about 2 * 10^5 steps, no sum of peaks
contribution with stacks   about 5 * 10^5 steps, count and sum
```

### What is the space complexity?

`O(n)`: the arrays `left` and `right` and the stack.

### Interesting observations

- Contribution turns a sum over `n^2` stretches into a sum over `n` days. The price is a precise rule for who owns a stretch.
- The tie rule is not about this problem; it is about counting. Any time we split a set of objects among owners, we must make sure each object has exactly one owner. The `n(n + 1) / 2` check tests exactly that.
- The band filter happens **after** the borders. Borders depend on all days, filters only on the owner. Mixing these two up is the most natural bug in this problem.
- The count alone has a stack-free method (runs of days `≤ x`). The sum of peaks does not, because in a run the peaks still differ. When a problem asks for both, the contribution method does both in one go.
- The same two stack walks answer many other questions about the same days: the number of stretches each day rules, the sum of all peaks, the stretches with a given peak. Building `left` and `right` once is like building a small index of the data.
- A day with a huge footfall in the middle owns about `n^2 / 4` stretches: about `2.5 · 10^9` for `10^5` days. One `ways` value alone passes `2^31`.

### Common mistakes

- Using the same comparison on both sides: both strict loses stretches with equal peaks (`2 2 2 2` gives 4), both non-strict counts them twice (20).
- Computing `ways` in `int`: a peak day in the middle of `10^5` lower days owns about `2.5 · 10^9` stretches.
- Removing the days outside the band before building the stacks: busy days stop acting as borders.
- Forgetting single-day stretches: `ways` already includes them (`l = r = i`), so nothing special is needed, but a hand-made formula like `(i − left − 1) · (right − i − 1)` loses them.
- Excluding an end of the band (`lo < f[i]` or `f[i] < hi`).
- Checking every stretch: correct, but `O(n^2)`.
- Adding `ways(i)` to the sum instead of `ways(i) · f[i]`. Then the second number is just the count again. The sum of peaks is "how many stretches" times "what each of them adds", and each of them adds `f[i]`.
- Mixing up 0-based and 1-based borders, for example using `left = 0` instead of `-1` when nothing is on the stack. Then day 0 loses all of its stretches.

How sure can we be? A **stress test**: thousands of random inputs of up to 12 days, footfalls from 1 to 3 and bands inside `1..3`, compared with the brute force. With such small values almost every stretch has a tie, so both wrong tie rules fail at once. A second check is the run trick for the count, which shares no code with the stacks.

How are the big tests built to catch each mistake? For the tie rule, footfalls only from 1 to 3 on `10^5` days, so almost every stretch has many equal peaks. For the `int` overflow, a single day of footfall `10^6` in the middle and smaller days everywhere else: that one day owns about `2.5 · 10^9` stretches. For the slow method, any input with `10^5` days. A test that targets one mistake and lets the others pass tells us exactly which part of a wrong solution is broken.

### Edge cases our tests check

One day in and below the band, two equal days, every peak below or above the band, equal peaks with lower days between, three equal peaks next to a busy day, a valley with equal ends, equal runs split by a busier day, peaks on both ends of the band, all days equal (`5000050000` stretches), a single busy day in the middle of `10^5` days (one `ways` of about `2.5 · 10^9`), runs of equal days, rare huge spikes, and inputs where checking every stretch runs out of time.

### Interview follow-ups

- "Count stretches whose **minimum** is in the band." Turn the comparisons around: the leftmost minimum owns the stretch, `left` is the previous day with footfall `≤ f[i]`, `right` the next day with footfall `< f[i]`.
- "Count stretches whose peak is **exactly** `k`." The band `k..k`. The second sample is such a case.
- "Answer many bands for the same days." Compute `ways(i)` once. Sort the days by footfall and build prefix sums of `ways` and of `ways · f`; each band is then two binary searches, `O(log n)` per question.
- "Count stretches whose peak is at least `x`." That is all stretches minus those with peak `≤ x − 1`, which the run trick gives directly, no stack needed.
- "Sum of (peak − lowest) over steady stretches." That needs the minimum side too and a careful split: the steady test depends on the peak only, so a stretch's lowest value must be counted only when its peak is in the band. This gets much harder; ask whether the band can be dropped.
- "Count stretches where the peak appears exactly once." Then a stretch with two equal peaks is not wanted at all. Make **both** walks stop at equal days: `left` is the previous day `≥ f[i]`, `right` the next day `≥ f[i]`. Now day `i` owns exactly the stretches in which it is the only peak, and the count of "wrong turn 2" becomes the right answer to this new question.

**Reflection links a new idea to an old one: the lesson summed the maximums of all subarrays by asking each element how many subarrays it rules, and the same counting, with the band applied to the owner only and the leftmost-peak rule for ties, answers how many stretches are steady and what their peaks add up to.**
