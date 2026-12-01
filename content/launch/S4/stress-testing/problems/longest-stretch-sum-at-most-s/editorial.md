## Problem

**Given the net energy `a[1..n]` of `n` days (positive, negative or 0) and a limit `S`, print the length of the longest stretch of days in a row whose total is at most `S`, or 0 if there is none.**

```
Input:
6 5
8 2 -5 -6 5 8

Output:
5
```

Days 1 to 5 total `8 + 2 - 5 - 6 + 5 = 4`, and days 2 to 6 total `2 - 5 - 6 + 5 + 8 = 4`. Both are at most 5, so a stretch of 5 days fits. All 6 days total 12, which is over the limit, so 5 is the answer.

This problem sits in the stress-testing chapter for a reason. There is a short, fast solution that every learner of the sliding-window chapter writes in 2 minutes. It passes all 3 samples. It fails a hidden test. We will write it, watch it pass, watch it fail, and then let a small program find the failing test for us.

## Understand The Problem

Let's not jump to code. A problem that looks like one we already solved is exactly where a careful reading pays the most.

The statement has **3 parts**:

- **The values:** `a[i]` can be **positive, negative or 0**. A positive day took power from the grid; a negative day sent power back.
- **The rule:** a stretch `l..r` is good when `a[l] + ... + a[r] ≤ S`. **Equal to `S` is good.** And `S` itself can be negative.
- **The question:** the **length** of the longest good stretch. Not its total, not its start. If no stretch is good, the answer is 0.

The words "**can be negative**" are the whole problem. The S4 sliding-window chapter had a stretch-on-a-budget problem too, but there every value was 0 or more. That one fact is what made the window correct there, and it is gone here.

> **Note:** When a problem looks like one you have solved, list what is different before you reuse the old code. Here the list has one line, "values may be negative", and that line decides which methods are still correct.

The shape of the solution, before we know it:

```
read n, S and a[1..n] -> for each end day r, find the earliest start that keeps the total <= S -> print the longest
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.** There is always at least 1 day.
- How big is a value? **From -10^9 to 10^9.** It can be 0 and it can be negative.
- How big is `S`? **From -10^15 to 10^15.** It can be negative, 0 or positive.
- Can a total pass the range of `int`? **Yes.** 3 days of 10^9 already make 3 · 10^9, and `int` stops at 2,147,483,647. A total of all days can reach 2 · 10^14 in size. **Use 64 bits:** `long long` in C++, `long` in Java.

### Questions about the output

- What is printed? **1 number,** the length of the longest good stretch.
- Can it be 0? **Yes,** when even the best single day and every longer stretch are over `S`. That happens, for example, when `S` is very negative.
- Can it be `n`? **Yes,** when the whole record totals at most `S`.
- Ties? **They do not matter,** because only the length is printed.

Now the task is clear. Let's look for the solution.

## Coming Up With The Solution

Let's work some examples by hand first.

**Example 1:** Sample 1, `a = 8 2 -5 -6 5 8`, `S = 5` → `5`.

**Why this example?** It mixes big positive days with negative days, and the answer is long but not the whole record. 2 different stretches of length 5 both fit, so it also shows that only the length matters.

**Example 2:** Sample 2, `a = 2 -1 4 -2 1`, `S = -3` → `0`.

**Why this example?** `S` is negative, so a stretch must send power back to be good. The smallest total of any stretch is -2, so nothing fits and the answer is 0. Any code that starts its answer at 1 "because a single day always counts" fails here.

**Example 3:** Sample 3, `a = -2 4 -1 3`, `S = 5` → `4`.

**Why this example?** The whole record fits, so the answer is `n`. It checks that a stretch starting on day 1 is counted.

**Example 4:** `a = 8 -6`, `S = 5` → `2`.

**Why this example?** It is tiny and it is the trap. Day 1 alone is over the limit, 8 > 5, but days 1 to 2 together total 2, which is fine. A method that throws day 1 away the moment it goes over the limit can never find this stretch. We will meet this example again: a stress test finds it on its own.

Let's start from day 1 and do Example 1 the plain way: every start, every end.

- Start on day 1: totals `8, 10, 5, -1, 4, 12`. The good ones end on days 3, 4 and 5 (totals 5, -1, 4). The longest is days 1 to 5, length 5.
- Start on day 2: totals `2, -3, -9, -4, 4`. All 5 are good. The longest is days 2 to 6, length 5.
- Start on day 3: totals `-5, -11, -6, 2`. All good, longest length 4.
- Start on day 4: `-6, -1, 7`. Good up to day 5, length 2.
- Start on day 5: `5, 13`. Only day 5, length 1.
- Start on day 6: `8`. Not good.

The best is 5. Notice the first line: the total goes 8 (bad), 10 (bad), 5 (good again), -1 (good). **A stretch that is over the limit can come back under it** when negative days follow. Remember this; it is where the trouble starts.

Observations:

- **The total of days `l + 1..r` is `pre[r] - pre[l]`,** where `pre[i] = a[1] + ... + a[i]` and `pre[0] = 0`. The prefix sums from the S4 prefix-sums chapter give any stretch total in O(1).
- **"Good" becomes a condition on 1 earlier prefix sum.** `pre[r] - pre[l] ≤ S` is the same as `pre[l] ≥ pre[r] - S`. For a fixed end `r`, call `need = pre[r] - S`.
- **For a fixed end, the earliest good start gives the longest stretch.** The length is `r - l`, so we want the smallest `l` in `0..r-1` with `pre[l] ≥ need`.
- **The prefix sums are not sorted.** With negative days, `pre` goes up and down, so we cannot binary search on `pre` directly.

**A wrong turn first, and a tempting one.** The sliding-window chapter solved "longest stretch with total at most `S`" with 2 pointers: move the end `r` forward, add `a[r]`, and while the total is over `S`, drop days from the left. It is short and fast. Let's try it on all 3 samples.

On Sample 1: `r = 1` adds 8, the total is over 5, so day 1 is dropped and the window is empty. Then 2 (window day 2, length 1), -3 (days 2 to 3), -9 (days 2 to 4), -4 (days 2 to 5), 4 (days 2 to 6, length 5). It prints 5. **Correct.** On Sample 2 every day is dropped as soon as it is added, because no total ever reaches -3, and it prints 0. **Correct.** On Sample 3 the total stays at -2, 2, 1, 4, never over 5, and it prints 4. **Correct.**

3 samples, 3 correct answers. Now we submit, and the verdict is **Wrong Answer** on a hidden test. On Example 4 the window adds 8, sees 8 > 5, drops day 1, then adds -6 and prints 1. **But the answer is 2!** Days 1 to 2 total 2. The window threw away day 1 at the very moment it was needed, because it could not know that a negative day was coming.

Why was the window right in the sliding-window chapter? With values 0 or more, two facts hold: making a stretch longer never lowers its total, and dropping a day from the left never raises it. So once a start `l` is over the limit for some end, it stays over the limit for every later end, and it is safe to give up on it for good. **With a negative value both facts fail.** A start that is over the limit now can be under it 1 day later.

**Lesson: a two-pointer window needs a monotone total. Before you use it, check that growing the window can only raise the total. If the values can be negative, it cannot be trusted.**

And note how the samples behaved. They are not a proof. They are 3 tests chosen by a person, and here all 3 happened to avoid the one shape that breaks the window. This is the situation where a stress test earns its place.

### Brute force

The plain way is the hand run above: try every start, and for each start extend the end with a running total.

```
ans = 0
for l = 1 .. n:
    total = 0
    for r = l .. n:
        total += a[r]
        if total <= S: ans = max(ans, r - l + 1)
print ans
```

It is clearly correct: it looks at every stretch exactly once, computes its exact total in 64 bits, and keeps the longest good one. Nothing in it depends on the signs of the values. It is also short enough that it is hard to get wrong, which makes it a good **referee**.

How slow is it? There are `n · (n + 1) / 2` stretches. For `n = 2 · 10^5` that is about `2 · 10^10` steps. Our C++ version of it takes 12 to 15 seconds on the largest tests, against a 1 second limit. For `n` up to a few thousand it is fast, and for `n ≤ 10` it is instant. That last fact is what the stress test will use.

### Optimal

We want, for every end `r`, the smallest `l < r` with `pre[l] ≥ need`, where `need = pre[r] - S`. The problem is that `pre` is not sorted, so "the first index with a value at least `need`" cannot be found by a binary search on `pre`.

**The trick: search on the running maximum instead.** Let

```
best[i] = max(pre[0], pre[1], ..., pre[i])
```

`best` never goes down: each step it either keeps its value or grows. And here is the key fact:

**The first `l` with `best[l] ≥ need` is exactly the first `l` with `pre[l] ≥ need`.**

Why? Let `l*` be the first index with `pre[l*] ≥ need`. Every index `j` before it has `pre[j] < need`, so their maximum `best[j]` is also below `need`. And `best[l*] ≥ pre[l*] ≥ need`. So `l*` is also the first place where `best` reaches `need`. The values of `best` between the record-breaking prefixes are just copies of the last record, and the first copy of any record is the record itself.

So for each `r` we run the closed binary search from the binary-search chapter on `best[0..r-1]`: `lo = 0`, `hi = r - 1`, the answer starts at `l = r` ("no start found"), and each time `best[mid] ≥ need` we remember `mid` and search to the left. The stretch has `r - l` days; if `l = r` that is 0, which correctly counts nothing.

Let's walk Example 1, `a = 8 2 -5 -6 5 8`, `S = 5`:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 8 | 2 | -5 | -6 | 5 | 8 |
| pre[i] | 0 | 8 | 10 | 5 | -1 | 4 | 12 |
| best[i] | 0 | 8 | 10 | 10 | 10 | 10 | 12 |

- `r = 1`: `need = 8 - 5 = 3`. `best[0] = 0 < 3`, so no start works: length 0. Day 1 alone totals 8, over the limit. Right.
- `r = 2`: `need = 10 - 5 = 5`. `best[0] = 0`, `best[1] = 8 ≥ 5`, so `l = 1`: days 2 to 2, length 1.
- `r = 3`: `need = 5 - 5 = 0`. `best[0] = 0 ≥ 0`, so `l = 0`: days 1 to 3, length 3. Their total is exactly 5, equal to `S`, which is allowed.
- `r = 4`: `need = -1 - 5 = -6`. `l = 0`: days 1 to 4, length 4.
- `r = 5`: `need = 4 - 5 = -1`. `l = 0`: days 1 to 5, length 5.
- `r = 6`: `need = 12 - 5 = 7`. `best[0] = 0 < 7`, `best[1] = 8 ≥ 7`, so `l = 1`: days 2 to 6, length 5.

The longest is 5. And Example 4, `a = 8 -6`, `S = 5`: `pre = 0 8 2`, `best = 0 8 8`. For `r = 2`, `need = 2 - 5 = -3`, and `best[0] = 0 ≥ -3`, so `l = 0` and the length is 2. The prefix method never throws a start away; it asks the question fresh for every end.

Look at `r = 3` once more. The good stretch there totals **exactly** `S`. If the search asked for `best[l] > need` instead of `≥`, it would skip `l = 0` and report 2 for that end. In Sample 1 that slip does no harm, because a longer stretch wins later anyway. That is exactly why a `>` versus `≥` bug can pass every sample and still be wrong.

> **Note:** Write the condition first in words, "the total is at most `S`", then turn it into `pre[l] ≥ pre[r] - S` with the same kind of sign. A `≤` in the statement must stay non-strict after you move terms around. Most strict-versus-non-strict bugs are made in this one step.

**C++.**

```cpp
vector<long long> pre(n + 1, 0), best(n + 1, 0);
int ans = 0;
for (int r = 1; r <= n; r++) {
    pre[r] = pre[r - 1] + a[r - 1];
    long long need = pre[r] - S;
    int lo = 0, hi = r - 1, l = r;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (best[mid] >= need) { l = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans = max(ans, r - l);
    best[r] = max(best[r - 1], pre[r]);
}
```

**Java.**

```java
long[] pre = new long[n + 1], best = new long[n + 1];
int ans = 0;
for (int r = 1; r <= n; r++) {
    pre[r] = pre[r - 1] + a[r - 1];
    long need = pre[r] - S;
    int lo = 0, hi = r - 1, l = r;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (best[mid] >= need) { l = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans = Math.max(ans, r - l);
    best[r] = Math.max(best[r - 1], pre[r]);
}
```

`best[r]` is filled **after** the search for `r`, so the search sees only `best[0..r-1]`: a start must come before the end. `need` can be as large as `2 · 10^14 + 10^15` in size, still far inside 64 bits.

**Complexity boxes.** The brute force is O(n^2). Can we do O(n)? Yes, with a little more care: only the "record" prefixes (each one larger than all before it) can ever be the earliest start, and a stack of them can be walked with a pointer. But O(n log n) is about `2 · 10^5 · 18 ≈ 3.6 · 10^6` steps, far inside the limit, and the binary search is the tool this stage already trusts. Sorting does not help, because the days must stay in order. A hash map does not help, because we need "at least `need`", not "equal to `need`".

### How a stress test finds it

Let's now pretend we did not spot the window bug by thinking. We wrote the window, it passed the samples, and the judge says Wrong Answer. A stress test is how we find the failing input ourselves. It has **3 parts**:

1. **A generator with a seed:** it makes small random tests. The same seed always makes the same tests, so a failure can be repeated.
2. **A brute force we trust:** the O(n^2) loop above. It is slow, but on 10 days it is instant and almost impossible to get wrong.
3. **A compare loop:** for each test, run both, and stop at the first test where they disagree. Print that test.

**Keep the tests small.** A failing test with 10 days is easy to read by hand. A failing test with 2 · 10^5 days tells you nothing. So the loop starts with 1 day and grows slowly: 2000 tests of each size from 1 to 10, with values and `S` from -9 to 9.

**The seed.** We use our own tiny random generator, the same in C++ and Java: `state = state · 6364136223846793005 + 1442695040888963407`, wrapping around in 64 bits, and the top 31 bits are the random number. Because C++ `unsigned long long` and Java `long` wrap the same way, both programs make exactly the same tests and stop at the same place. Change the seed to get a new set of tests.

Here is the whole program. `fast` is the solution under test, here the tempting window, and `brute` is the referee.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

int brute(const vector<long long>& a, long long S) {
    int n = a.size(), ans = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total <= S) ans = max(ans, r - l + 1);
        }
    }
    return ans;
}

int fast(const vector<long long>& a, long long S) {   // the solution under test
    long long sum = 0;
    int l = 0, ans = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        sum += a[r];
        while (sum > S && l <= r) sum -= a[l++];
        ans = max(ans, r - l + 1);
    }
    return ans;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 1 + (t - 1) / 2000;   // 2000 tests of each size 1..10
        vector<long long> a(n);
        for (auto& x : a) x = rnd(-9, 9);
        long long S = rnd(-9, 9);
        int b = brute(a, S), f = fast(a, S);
        if (b != f) {
            printf("test %d: n = %d, S = %lld\n", t, n, S);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %d, fast %d\n", b, f);
            return 0;
        }
    }
    printf("all 20000 tests agree\n");
    return 0;
}
```

The same program in Java:

```java
import java.util.*;

public class Main {
    static long state = 1;   // the seed: change it to get other tests
    static long rnd(long lo, long hi) {
        state = state * 6364136223846793005L + 1442695040888963407L;
        return lo + (state >>> 33) % (hi - lo + 1);
    }

    static int brute(long[] a, long S) {
        int n = a.length, ans = 0;
        for (int l = 0; l < n; l++) {
            long total = 0;
            for (int r = l; r < n; r++) {
                total += a[r];
                if (total <= S) ans = Math.max(ans, r - l + 1);
            }
        }
        return ans;
    }

    static int fast(long[] a, long S) {   // the solution under test
        long sum = 0;
        int l = 0, ans = 0;
        for (int r = 0; r < a.length; r++) {
            sum += a[r];
            while (sum > S && l <= r) sum -= a[l++];
            ans = Math.max(ans, r - l + 1);
        }
        return ans;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 1 + (t - 1) / 2000;   // 2000 tests of each size 1..10
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = rnd(-9, 9);
            long S = rnd(-9, 9);
            int b = brute(a, S), f = fast(a, S);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n + ", S = " + S);
                StringBuilder sb = new StringBuilder();
                for (long x : a) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f);
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

**What it finds for each tempting solution** (seed 1, both languages print the same):

- **The window.** All 2000 tests with 1 day agree, as they must: a single day is either over the limit or not. The loop stops at **test 2009**, the 9th test with 2 days: `n = 2`, `S = 5`, days `8 -6`. Brute 2, fast 1. This is already as small as a failing test can be, so there is nothing to shrink. Read it and the bug is plain: day 1 was dropped because 8 > 5, and the -6 that would have pulled the total back to 2 came too late.
- **The strict search,** `best[mid] > need` in place of `≥`. Put it in `fast` and the loop stops at **test 33**: `n = 1`, `S = 6`, the single day `6`. Brute 1, fast 0. One day whose total is exactly the limit. You cannot ask for a clearer picture of a `>` that should be `≥`.
- **The `int` prefix sums.** Put the right method with `int pre[]` into `fast` (in Java, where the overflow wraps in a defined way) and the loop prints `all 20000 tests agree`. **Small values can never overflow**, so a small-value stress test is blind to this bug. That is a real limit of stress testing, and it is why we also keep 1 test at the largest values. Change the generator to values from -10^9 to 10^9 and `S` from -3 · 10^9 to 3 · 10^9, and the loop stops at test 4018: `n = 3`, `S = -2999459490`, days `972990048 840399743 821176621`. Brute 0, fast 1.

**Shrinking.** The overflow test is small in size but its numbers are ugly. Shrinking means making a failing test simpler while it still fails: remove a day and run again; if it still fails, keep the smaller test. Then round the numbers and run again. Here the shrunk test is `n = 3`, `S = 10^9`, days `10^9 10^9 10^9`. The brute says 1 (any single day). The `int` version computes `pre[3] = 3 · 10^9`, which wraps to -1294967296, so `need` looks tiny, `best[0] = 0` passes the test, and it says 3. Every 1-day and 2-day version of this test passes, which shows the bug needs a prefix sum above 2^31 - 1 and nothing else.

> **Note:** When a stress test agrees on every test, ask what its generator cannot make. Values from -9 to 9 cannot overflow, a fixed `n` cannot test `n = 1`, and a positive-only generator would never have caught the window. The generator decides what the stress test can see.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Are `pre` and `best` of size `n + 1`, with `pre[0] = best[0] = 0`?
- Is the search over `0..r-1`, and is `best[r]` filled only after it?
- Does the search use `best[mid] >= need`, non-strict, so a total equal to `S` counts?
- Does "no start found" give `l = r`, so the length is 0, not negative and not 1?
- Are `pre`, `best` and `need` all 64-bit?
- Is the answer started at 0, so a record where nothing fits prints 0?

**About the input size.** The largest tests have 2 · 10^5 days. That is little work, but reading it with plain `cin` without `ios::sync_with_stdio(false)` or with Java's `Scanner` wastes time for nothing. C++ turns off the sync, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`).

[[code-tabs]]

The C++ and Java code follow the same steps: read `n`, `S` and the days, then 1 loop over the end day with a closed binary search inside, then print 1 number. The Python version uses `bisect_left(best, need, 0, r)`, which is the same search written by the standard library: it returns the first index in `0..r-1` whose value is at least `need`, or `r` if there is none. The C version keeps only the running `pre` in a variable and stores `best`, since only `best` is searched. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about 9 · 10^15 exactly; our prefix sums stay below 2 · 10^14 and `need` below 1.2 · 10^15 in size, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. For each end day we watch `need`, the first start `l` that the binary search finds, and the length of the stretch.

[[visual:power-plan-dry-run]]

The lengths for the 6 end days are 0, 1, 3, 4, 5 and 5, and the answer is 5. At day 3 the stretch totals exactly 5; at day 6 the search skips `l = 0` because `best[0] = 0 < 7` and settles on `l = 1`.

**Time complexity:** O(n log n): 1 binary search of at most 18 steps for each of the `n` end days, about `3.6 · 10^6` steps for `n = 2 · 10^5`, against about `2 · 10^10` for the brute force.

**Space complexity:** O(n) for `pre` and `best`. `pre` can be a single running variable, as the C version shows.

Interesting observations:

- **A running maximum turns an unsorted array into a searchable one** for the question "first index with a value at least `x`". It cannot answer "first index with a value at most `x`"; that needs a running minimum.
- **Only record prefixes matter.** The earliest good start is always a prefix that is larger than every prefix before it. That is why `best`, which only remembers records, loses nothing.
- **A sliding window is a promise of monotonicity.** It is correct only when growing a stretch never lowers its total. Negative values break the promise.
- **Samples are chosen, stress tests are not.** 3 hand-picked tests passed a wrong window; 2009 random tests found its flaw, and the failing test had just 2 days.
- **A stress test sees only what its generator makes.** The overflow bug needed a different generator, with big values.

How we tested it:

- The O(n^2) brute force checked every small test.
- The stress run's 2-day test `8 -6` with `S = 5`, a stretch that goes over and comes back (`-5 3 -5 3` with `S = -5`), a big first day paid back by negative days, and random tests with negative values catch the sliding window.
- Records where every total equals `S` (all zeros with `S = 0`), 1 day equal to `S`, and generated tests where `S` is the total of a random stretch catch the strict search.
- 3 days of 10^9 with `S = 10^9`, 7 · 10^4 days of 10^9, and random values up to 10^9 catch `int` prefix sums.
- `S = 10^15` (everything fits, answer `n`), `S = -10^15` (nothing fits, answer 0) and negative `S` check the ends of the answer range.
- 2 · 10^5 days catch the O(n^2) brute force: it takes more than 12 seconds.

Common mistakes:

- Using the two-pointer window from the non-negative version of this problem.
- `best[mid] > need` (or `bisect_right`), which drops totals equal to `S`.
- Binary searching on `pre` itself, which is not sorted.
- Filling `best[r]` before the search for `r`, which lets a stretch start after it ends (length 0 counted as fine, or worse).
- Starting the answer at 1, which is wrong when nothing fits.
- 32-bit sums.

Related problems in this chapter: `closest-pair-on-circle` (a sorted scan with a forgotten wrap-around case that samples hide) and `delete-one-strictly-increasing` (a one-pass check whose tempting shortcuts pass the samples). The non-negative version of this problem is in the sliding-window chapter, where the window is correct.

Interview follow-ups:

- **Can you do it in O(n)?** Yes. Keep the record prefixes in a list (each one larger than the last). For the ends, walk `r` from right to left with a pointer into that list, or use the classic "suffix minimum plus 2 pointers" form: both are O(n) because each pointer only moves one way.
- **What if the question is the shortest stretch with total at least `K`?** That needs a different structure, a monotonic deque of prefix sums; the S4 sliding-window chapter has that problem.
- **What if you must also print where the stretch starts?** Keep `l` and `r` when you update the answer. Decide with the interviewer which one to print on a tie, for example the earliest start.
- **What if values change between questions?** Then the prefix arrays go stale, and you need a segment tree that can search for the first prefix at least `need`, in O(log n) per question.
- **How would you test your O(n) version?** The same stress program: put it in `fast`, keep the brute, and run it with negative values and with big values.

**Revision card:** values may be negative, so no sliding window; `pre[i]` and `best[i] = max(pre[0..i])`; for each `r` closed binary search for the first `l` with `best[l] ≥ pre[r] - S`; length `r - l`; O(n log n); 64-bit; verify with an O(n^2) brute on small random tests that include negative values.

**When a fast solution passes the samples, the samples have only shown that it handles the cases someone thought of: a brute, a seeded generator and a compare loop will find the case nobody thought of, often with just 2 numbers.**
