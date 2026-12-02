## Problem

**Given `n` daily profits `p[1..n]` (some negative) and a length `k`, find the largest average of a stretch of at least `k` days in a row, rounded down to a whole number.**

```
Input:
6 3
30 -10 25 -40 20 10

Output:
15
```

Days 1 to 3 earn `30 - 10 + 25 = 45` in 3 days, an average of exactly 15. Every other stretch of 3 or more days averages less: days 2 to 4 average -25 / 3, days 4 to 6 average -10 / 3, the whole season averages 35 / 6, a bit under 6. So we print 15.

## Understand The Problem

This is a ladder problem: the statement gives a story, not a method. Before any code, let's make sure we know exactly what is asked.

A **stretch** is a block of consecutive days, from day `l` to day `r`. Its **length** is `r - l + 1`, and the statement says the length must be **at least `k`**, not exactly `k`. Its **average** is its total divided by its length. Among all stretches of length `k, k + 1, ..., n`, we want the largest average.

Then the output is **rounded down**. The statement spells it out because it is easy to get wrong: the result is the largest whole number that is not more than the average. For positive numbers that is "drop the fraction": 6.8 becomes 6. For negative numbers it is **not** "drop the fraction": -2.5 becomes -3, because -3 is the largest whole number that is not more than -2.5. Many languages' integer division and casts drop the fraction instead (they round toward 0), which would give -2. Keep that in mind; it is one of the traps this problem is built around.

A useful fact: rounding down keeps order. If average A is larger than average B, then A rounded down is at least B rounded down. So "the largest average, rounded down" is the same as "the largest of the rounded-down averages", and it is also the same as **"the largest whole number `m` such that some stretch has average at least `m`"**. That last form will be the key to a fast solution, so hold on to it.

The details that decide the output:

- **Profits can be negative.** In a bad month every stretch can lose money, and then the answer is negative.
- **"At least `k`" means longer stretches count too.** A stretch of `k + 1` days can beat every stretch of `k` days.
- **The answer is always between the smallest and the largest single day.** An average can never be below every value or above every value. So `min(p) ≤ answer ≤ max(p)`.
- **There is always an answer.** Since `k ≤ n`, the whole season is a valid stretch.

The shape of the solution, before we know it:

```
read n, k, p -> find the best average over stretches of length >= k -> round it down -> print it
```

> **Note:** "Rounded down" for a negative number means towards minus infinity: `floor(-2.5) = -3`. In C++ and Java, `/` on integers and a cast from `double` to `long` both round **toward 0**, so they give -2. Whenever a problem can produce a negative fraction, decide on purpose how you round it.

### Questions about the input

- How many days? **From 1 to `2 · 10^5`.** So we must stay near `O(n log n)`; `O(n^2)` is `4 · 10^10`.
- How long must a stretch be? **At least `k`, with `1 ≤ k ≤ n`.** With `k = 1` every single day is a stretch; with `k = n` only the whole season counts.
- How big is a profit? **From `-10^9` to `10^9`.**
- How big can a total be? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** It needs a 64-bit type.

### Questions about the output

- What is printed? **1 integer, the best average rounded down.**
- Can it be negative? **Yes.** Sample 3 prints -3.
- Can it be 0? **Yes,** for example when the best stretch averages 0.4 or exactly 0.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, k = 3`, profits `30 -10 25 -40 20 10` → `15`.

**Why this example?** It mixes big gains and losses, so the best stretch is not obvious at a glance, and it is long enough for a real search: the answer could be anything from -40 to 30.

**Example 2:** `n = 3, k = 2`, profits `3 0 3` → `2`.

**Why this example?** The 2 stretches of exactly 2 days both average 1.5, which rounds down to 1. But the 3-day stretch earns 6 in 3 days, an average of 2. It shows that "at least `k`" really matters.

**Example 3:** `n = 4, k = 2`, profits `-3 -2 -5 -1` → `-3`.

**Why this example?** Every stretch loses money. The best average is -2.5 (days 1 and 2), and rounded down it is -3, not -2. It catches both a search that assumes the answer is at least 0 and a rounding toward 0.

Let's start from index 0 on Example 2 and list every stretch:

- Days 1 to 2: total 3, length 2, average 1.5.
- Days 2 to 3: total 3, length 2, average 1.5.
- Days 1 to 3: total 6, length 3, average 2.

The best is 2. If we had only looked at length exactly `k = 2`, we would have printed 1.

Is there a quick rule, like "the best stretch always has length `k`"? For **sums** that would be wrong in the other direction (longer is often better), and for **averages** it is also wrong, as Example 2 shows. A long stretch can contain weak days that are balanced by strong days on both sides. There is a known fact that the best stretch never needs to be longer than `2k - 1` days (a longer one can be cut into 2 parts of length at least `k`, and 1 of them is at least as good). But even with that fact, checking all lengths from `k` to `2k - 1` at every start is `O(n · k)`, which is `O(n^2)` when `k` is about `n / 2`. We need a different idea.

Observations:

- **The answer is a whole number between `min(p)` and `max(p)`.** That is at most `2 · 10^9 + 1` candidates.
- **"Is the answer at least `m`?" is a yes/no question with a clean shape.** If some stretch averages at least 15, then it also averages at least 14, 13, and so on. So the answers to "is `m` reachable?" look like `yes yes yes ... yes no no ... no` as `m` grows. The answer is the last yes.
- **A yes/no question with that shape can be searched.** If we can answer "is `m` reachable?" fast, we can find the last yes with about 31 questions.

### Brute force

The plain way tries every stretch. With prefix sums, the total of days `l + 1` to `r` is `P[r] - P[l]`, so each stretch costs O(1):

```
P[0] = 0, P[i] = P[i - 1] + p[i]
best = -infinity
for l = 0 to n - 1:
    for r = l + k to n:
        best = max(best, floor((P[r] - P[l]) / (r - l)))
print best
```

This is correct (it looks at every stretch of length `r - l ≥ k`), and it is our `brute.py`, which uses Python's `//`, a true floor division. A C++ version must write its own floor division for negative totals, because `/` rounds toward 0.

How slow is it? The number of pairs `(l, r)` with `r - l ≥ k` is about `(n - k)^2 / 2`. With `n = 2 · 10^5` and `k = 1` that is **2 · 10^10** stretches. Our C++ brute force runs over 8 seconds on such a test, against a 1 second limit; even with `n = 6 · 10^4` it takes about 6 seconds. It is only a checker for small tests.

### Optimal

We follow the observation: binary search the answer `m`, and for each `m` answer "is there a stretch of at least `k` days with average at least `m`?" in 1 pass.

**Step 1: turn "average ≥ m" into "total ≥ 0".** A stretch of length `L` with total `T` has average at least `m` exactly when `T ≥ m · L`, that is when `T - m · L ≥ 0`. And `T - m · L` is the total of the stretch after subtracting `m` from **every day**. So:

> a stretch averages at least `m` ⟺ after subtracting `m` from every day, its total is at least 0.

This removes the division completely, and with it every rounding problem.

**Step 2: find a stretch of length at least `k` with total at least 0, in 1 pass.** Let `Q[i] = P[i] - m · i` be the prefix sums of the shifted days (`Q[0] = 0`). The shifted total of days `j + 1` to `i` is `Q[i] - Q[j]`, and its length is `i - j`. So we need some `i` and `j` with `i - j ≥ k` and `Q[i] - Q[j] ≥ 0`. For a fixed end `i`, the best start is the one with the **smallest** `Q[j]` among `j = 0, 1, ..., i - k`. So we walk `i` from `k` to `n`, keep a running minimum `low` of `Q[0..i - k]`, and check `Q[i] ≥ low`:

```
reachable(m):
    low = +infinity
    for i = k to n:
        low = min(low, Q[i - k])      // Q[j] = P[j] - m * j
        if Q[i] >= low: return true
    return false
```

Each step adds 1 new candidate start `j = i - k` to the minimum, which is exactly the start that just became far enough from `i`. That is O(n) per question.

**Step 3: search `m` with the closed template.** The answer is between `min(p)` and `max(p)`, and `m = min(p)` is always reachable (every day is at least `min(p)`, so every stretch averages at least that). So:

```
lo = min(p), hi = max(p), ans = lo
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if reachable(mid): ans = mid, lo = mid + 1   // mid works; try larger
    else: hi = mid - 1                           // mid is too high
print ans
```

Since `hi - lo ≥ 0` inside the loop, `(hi - lo) / 2` is a division of a non-negative number, so it rounds down in every language, even when `lo` and `hi` are negative. That is why the S4 template writes `lo + (hi - lo) / 2` and not `(lo + hi) / 2`: the sum `lo + hi` of 2 negative numbers rounds toward 0 in C++ and Java, which shifts `mid` up by 1 in some steps. With `ans` and `lo = mid + 1` the template still ends, but the clean form saves you from thinking about it.

Let's walk Example 1. The profits are `30 -10 25 -40 20 10`, so `P = 0 30 20 45 5 25 35`, and the range is `lo = -40`, `hi = 30`.

- `mid = -40 + 70 / 2 = -5`. Is -5 reachable? Days 1 to 3 average 15 ≥ -5. Yes: `ans = -5`, range `-4..30`.
- `mid = -4 + 34 / 2 = 13`. Days 1 to 3 average 15 ≥ 13. Yes: `ans = 13`, range `14..30`.
- `mid = 14 + 16 / 2 = 22`. Shift every day by 22: `8 -32 3 -62 -2 -12`. No stretch of 3 or more days has a non-negative total. No: range `14..21`.
- `mid = 14 + 7 / 2 = 17`. Shifted: `13 -27 8 -57 3 -7`. Days 1 to 3 total -6. No: range `14..16`.
- `mid = 14 + 2 / 2 = 15`. Shifted: `15 -25 10 -55 5 -5`. Days 1 to 3 total exactly 0. Yes: `ans = 15`, range `16..16`.
- `mid = 16`. Shifted: `14 -26 9 -56 4 -6`. Days 1 to 3 total -3, and nothing else is better. No: range `16..15`, empty.

We print 15. Let's also check one `reachable` call in detail, for `m = 15`. `Q[i] = P[i] - 15 · i` gives `Q = 0 15 -10 0 -55 -50 -55`. With `k = 3`:

- `i = 3`: `low = min(Q[0]) = 0`. `Q[3] = 0 ≥ 0`: yes. The stretch is days 1 to 3.

The search stops at the first yes. For `m = 16`, `Q = 0 14 -12 -3 -59 -55 -61`:

- `i = 3`: `low = Q[0] = 0`; `Q[3] = -3 < 0`.
- `i = 4`: `low = min(0, Q[1] = 14) = 0`; `Q[4] = -59 < 0`.
- `i = 5`: `low = min(0, Q[2] = -12) = -12`; `Q[5] = -55 < -12`.
- `i = 6`: `low = min(-12, Q[3] = -3) = -12`; `Q[6] = -61 < -12`.

No end works, so 16 is not reachable.

Now a run where everything is negative, because that is where hand-made searches usually break. Example 3 has profits `-3 -2 -5 -1` and `k = 2`, so the range is `lo = -5`, `hi = -1` and `ans = -5`.

- `mid = -5 + 4 / 2 = -3`. Subtracting -3 means adding 3 to every day: `0 1 -2 2`. Days 1 and 2 total 1, which is at least 0. Yes: `ans = -3`, range `-2..-1`.
- `mid = -2 + 1 / 2 = -2` (here `1 / 2` is 0). Adding 2 to every day gives `-1 0 -3 1`. The stretches of at least 2 days total -1, -3, -2, -4, -2 and -3. None is at least 0. No: range `-2..-3`, empty.

We print -3. Notice what happened at the edge: the true best average is -2.5. The question "is -3 reachable?" was yes and "is -2 reachable?" was no, so the search landed on -3, the floor, without ever computing -2.5. The rounding rule of the statement is not a separate step at the end; it falls out of asking only whole-number questions.

**Why is it correct?** For each `m`, `reachable(m)` is true exactly when some stretch of length at least `k` has average at least `m` (Step 1 and Step 2). That property is monotone: true for every `m` up to the floor of the best average, and false above it. The closed search with an answer variable returns the largest `m` where it is true, which is the best average rounded down. The starting `ans = lo = min(p)` is a real reachable value, so even if every test in the loop failed, the answer would be right.

Now the tempting wrong turns.

The first is to look only at stretches of exactly `k` days. It feels natural, because for "best total of exactly `k` days" we would slide a window, and averages "should" be best on short stretches. **But this gives the wrong answer!** On Example 2 it prints 1 instead of 2. The lesson: read "at least" as a real condition. When a problem says "at least `k`", test a case where the best answer is longer than `k`.

The second is to start the search at 0. Many search templates for "largest value" begin with `lo = 0, ans = 0` because the answers in the lesson problems were lengths or counts. Here the answer can be negative. On Example 3, a search on `0..max(p)` with `max(p) = -1` does not even run (`lo > hi` at once), and it prints the starting `ans = 0`. The true answer is -3. The lesson: choose `lo` and `hi` from what the answer can really be, here `min(p)` and `max(p)`, and start `ans` at a value that is surely reachable.

The third is to search with `double` and cast. Some learners binary search the exact best average as a `double` for 60 rounds and print `(long) lo`. 2 things break. A cast to `long` rounds toward 0, so -2.5 prints as -2 (the stage's mistake "`/` toward zero for negatives"). And the double search converges to the best average from below, so when the best average is exactly 15 it can stop at 14.9999999 and print 14. The integer search avoids both: it never divides, and it asks only exact integer questions.

The fourth is an overflow inside the check. `m · i` can be `10^9 · 2 · 10^5 = 2 · 10^14`. If `m` and `i` are both `int`, the product is computed in 32 bits and overflows **before** it is stored into a `long long`. Writing `(long long)(m * i)` does not help; the cast must come before the multiplication: `(long long) m * i`, or keep `m` itself as a 64-bit variable, as our code does. This is exactly the stage's mistake "`(long) a * b` placement".

> **Note:** When a search on the answer needs "is the average at least `m`?", subtract `m` from every value and ask "is the total at least 0?". The division disappears, the rounding disappears, and the check becomes a plain prefix sum question.

**C++: the check and the closed search, all in 64 bits.**

```cpp
bool reachable(long long m) {
    long long low = LLONG_MAX;
    for (int i = k; i <= n; i++) {
        long long j = i - k;
        low = min(low, P[j] - m * j);
        if (P[i] - m * i >= low) return true;
    }
    return false;
}

long long ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (reachable(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
cout << ans << "\n";
```

`P` is a `vector<long long>` of prefix sums, and `lo`, `hi` start at the smallest and largest profit. `m` is a `long long`, so `m * j` and `m * i` are 64-bit products.

**Java: the same.**

```java
static boolean reachable(long m) {
    long low = Long.MAX_VALUE;
    for (int i = k; i <= n; i++) {
        long j = i - k;
        low = Math.min(low, P[(int) j] - m * j);
        if (P[i] - m * i >= low) return true;
    }
    return false;
}

long ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (reachable(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
System.out.println(ans);
```

In Java `m * i` with `long m` and `int i` promotes `i` to `long` first, so the product is safe. The danger is only when both factors are `int`.

## Writing The Solution

If the "subtract `m`" idea and the template are clear, the code is short. Sanity checks first:

- Are `P`, `m`, `lo`, `hi` and `ans` all 64-bit?
- Does the search start at `lo = min(p)`, `hi = max(p)`, `ans = lo`, not at 0?
- Does `reachable` add the candidate start `j = i - k` to `low` **before** comparing `Q[i]`, so that the stretch has length exactly `i - j ≥ k`?
- Is the comparison `Q[i] >= low` (a total of exactly 0 means the average is exactly `m`, which counts)?
- Is `mid` computed as `lo + (hi - lo) / 2`?
- Does the loop run `i` up to `n` inclusive, so the stretch that ends on the last day is checked?

[[code-tabs]]

All 5 programs search the answer between the smallest and largest profit and test each guess in 1 pass. The C++, Java, C and JavaScript versions use a plain loop with a running minimum. The Python version does the same pass with built-in tools so that 31 passes over `2 · 10^5` days stay fast: `map(sub, P, steps)` builds `Q`, `accumulate(..., min)` builds the running minimum, and `any(map(ge, ...))` compares `Q[t + k]` with the minimum of `Q[0..t]`. JavaScript numbers are exact up to 2^53, and every value here stays under about 4 · 10^14, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1 and watch the range shrink.

[[visual:best-average-dry-run]]

The range starts as `-40..30`. The guesses -5 and 13 are reachable, 22 and 17 are not, 15 is reachable and 16 is not. After 6 questions the range is empty and the answer is 15.

**Time complexity:** O(n log V), where `V` is the size of the range `max(p) - min(p)`, at most `2 · 10^9`. That is about 31 passes of `2 · 10^5` steps, about 6 · 10^6 steps in total. The brute force needs about 2 · 10^10.

**Space complexity:** O(n) for the prefix sums.

Interesting observations:

- **A best-average question became a yes/no question.** "Is the answer at least `m`?" is monotone in `m`, so the search on the answer applies.
- **Subtracting the guess turns averages into sums.** Every stretch's average is compared with `m` without any division.
- **The running minimum handles "at least `k`" for free.** It holds every start that is far enough back, so all lengths `≥ k` are covered at once.
- **The answer range comes from the data.** `min(p)` and `max(p)` bound every average, and `min(p)` is always a safe starting answer.
- **Rounding down is built into the search.** Because the search only asks integer questions, its last yes is exactly the floor of the best average, also for negative values.

How we tested it:

- The brute force, trying every stretch with Python's floor division, checked every small test.
- Tests where 3 days beat every 2-day stretch (`3 0 3`, `10 0 10 0 10`, and alternating profits) catch the exactly-`k` idea.
- Tests where every profit is negative, and some where the averages end in .5 below 0, catch `lo = 0` and rounding toward 0.
- Tests with exact whole averages (15, 7, -1) catch a `double` search that stops just below.
- Tests with profits near `10^9` and `n` up to `6 · 10^4` push `m · i` past 2^31 and totals past 2^31.
- Tests with `n = 2 · 10^5` and small `k` make the brute force run for many seconds.

Common mistakes:

- Checking only stretches of exactly `k` days.
- Starting the search at 0 when the answer can be negative.
- Rounding toward 0 for negative averages: the stage's mistake "`/` toward zero for negatives".
- Writing `(long long)(m * i)` with `int` factors: the stage's mistake "`(long) a * b` placement".
- Keeping prefix sums in an `int` (the stage's overflow mistake).
- Comparing `Q[i] > low` instead of `>=`, which misses stretches whose average is exactly `m`.
- Updating `low` with `Q[i - k + 1]` or `Q[i]`, which allows stretches shorter than `k`: the stage's "off-by-one in a window".

The search on the answer was taught in the S4 chapter **Binary search on the answer** (with problems like `tempo-capacity-in-d-days` and `stall-spacing-for-cows`), and the "smallest prefix so far" check comes from **Subarrays and Kadane** and **Prefix sums**. The closest cousin in S4 is `best-stretch-min-length-k`, which asks for the best **total** of a stretch of at least `k` days: that one needs no search, because a total does not depend on the length the way an average does.

Interview follow-ups:

- **What if you must print the exact best average as a fraction?** The best stretch has length between `k` and `2k - 1`; once the integer search gives the floor, you can search over fractions with the same check, or compare fractions exactly with cross-multiplication in 128 bits.
- **What if the question is the best median instead of the best average?** Replace "subtract `m`" by "+1 if a day is at least `m`, -1 otherwise", and ask whether some stretch of length at least `k` has a positive total. The same search and the same running minimum work.
- **What if there are many queries with different `k`?** Each query costs O(n log V). The answer can only go down as `k` grows, because fewer stretches qualify; that is a good sanity check, but for very many queries you would still need a cleverer idea than 1 search per query.
- **What if the stretch may wrap around from the last day to the first?** Double the array, and restrict lengths to at most `n`; the running minimum then needs a sliding window minimum (a deque), because old starts must also leave.

**Revision card:** Search integer `m` in `[min(p), max(p)]`, `ans = lo`; test `m` with `Q[i] = P[i] - m · i` and a running `low = min(Q[0..i - k])`; reachable if `Q[i] ≥ low` for some `i ≥ k`; O(n log V); 64-bit products.

**To find the best average, stop dividing: guess the answer, subtract it from every day, and let a prefix sum with a running minimum say yes or no.**
