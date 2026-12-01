## Problem

**A class has `n` students, `n` odd, with marks `a[i]`. One grace mark adds 1 to one student. For each of `q` budgets `k`, print the largest median the class can reach with at most `k` grace marks in total.**

```
Input:
5 3
3 8 1 6 5
4
10
0

Output:
7
9
5
```

Sorted, the marks are `1 3 5 6 8`, and the median is 5. With 4 grace marks the best median is 7, with 10 it is 9, and with no grace marks it stays 5. Each budget starts again from the same marks.

## Understand The Problem

First, the word **median**. Sort the marks. Because `n` is odd, there is exactly one middle place, place `(n + 1) / 2` counting from 1. In 0-based code that is index `n / 2` (rounded down). For `n = 5` the middle is place 3, index 2. The median is the value there, whoever holds it.

Next, **grace marks**:

- 1 grace mark adds exactly 1 to exactly 1 student.
- The same student can get many. There is no top limit on marks.
- Marks never go down.
- The budget `k` is "at most": using fewer is allowed.
- The `q` budgets are separate questions. A budget does not use up anything for the next one.

Here is Sample 1, sorted, with its places:

| place | 1 | 2 | 3 (middle) | 4 | 5 |
|---|---|---|---|---|---|
| mark | 1 | 3 | 5 | 6 | 8 |

The median is 5. Now try to lift it. If we give 1 grace mark to the student with 5, the marks are `1 3 6 6 8`, and the median is 6. Give 1 more to the same student: `1 3 7 6 8`, sorted `1 3 6 7 8`, and the median is still 6! The student we lifted moved up past the 6, and the 6 is now in the middle. To make the median 7, the 6 must also become at least 7.

> **Note:** This is the whole difficulty in one picture. The median is not "the student in the middle", it is "the value in the middle place". Lifting one student can push him past others, and then someone else is in the middle. To raise the median to `x`, every mark from the middle place up must be at least `x`.

The shape of the program:

```
read n, q, a -> sort a -> precompute what the checks need -> for each budget k: find the largest x the budget can pay for -> print it
```

### Questions about the input

- How many students? **From 1 to 199999, always odd.** With 1 student, the median is that student.
- How big is a mark? **From 0 to 10^9.** Marks are not sorted, and equal marks are allowed.
- How many budgets? **From 1 to 10^4.**
- How big is a budget? **From 0 to 10^18.** That needs a 64-bit integer, and so does the answer.

### Questions about the output

- How many lines? **`q`, one per budget, in input order.**
- How big can an answer be? **Up to `10^9 + 10^18`, with 1 student, mark `10^9` and budget `10^18`.** That is `1000000001000000000`, still below `2^63 - 1 ≈ 9.22 · 10^18`.
- Can an answer be below today's median? **No.** Giving nothing keeps today's median, and marks never fall.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few classes by hand.

**Example 1:** Sample 1, marks `3 8 1 6 5`, budgets `4 10 0` → `7 9 5`.

**Why this example?** It shows that lifting the median student alone is not enough: the 6 and the 8 above him get in the way. The 3 budgets end at 3 different places: between 2 marks (7), above every mark (9), and with no change at all (5). It is also the dry run.

**Example 2:** Sample 2, a single student with `10^9`, budgets `10^18` and 0 → `1000000001000000000` and `1000000000`.

**Why this example?** With 1 student, every grace mark goes to the median. The answer is far above the highest mark today, so a search that stops at today's highest mark fails, and the numbers need 64 bits.

**Example 3:** Sample 3, marks `10 10 10 10 50 60 70`, budgets `40 45` → `50 52`.

**Why this example?** The middle mark is a 10, and the marks above it are 50, 60 and 70. The first 40 grace marks lift the median student alone, from 10 to 50. After that, the 10 and the 50 must rise together, so each step up costs 2, not 1. The cost changes speed at every mark it passes.

Let's start with Example 1 and budget 4, and just think about where grace marks should go.

- The 2 students below the middle (1 and 3) never matter. Lifting them can only push them up into the middle, where they would replace a student who already has more. **Grace marks below the middle are wasted.**
- The median student (5) must rise. Give him 1: the median becomes 6, cost 1 so far.
- To go past 6, the 6 must rise too. Lifting both to 7 costs `2 + 1 = 3`. Now the marks are `1 3 7 7 8`, and the median is 7.
- Going to 8 would need the 5 and the 6 both at 8: `3 + 2 = 5`, more than 4.

So budget 4 gives 7. With budget 10, we can go further: 8 costs 5, 9 costs `4 + 3 + 1 = 8` (now the 8 must also rise, by 1), and 10 would cost `5 + 4 + 2 = 11`. So budget 10 gives 9.

What did we compute each time? For a target `x`, the cost of lifting every mark of the **upper half**, the middle and everything above it, up to `x`:

`cost(x) = sum over the upper-half marks u with u < x of (x - u)`.

For Example 1 the upper half is `5 6 8`:

| `x` | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|
| `cost(x)` | 0 | 1 | 3 | 5 | 8 | 11 | 14 |

The answer for a budget `k` is the largest `x` with `cost(x) ≤ k`: for `k = 4` it is 7, for `k = 10` it is 9, for `k = 0` it is 5.

**Why this cost is exact.** Let `h = (n + 1) / 2`, the number of marks in the upper half (for `n = 5`, `h = 3`).

1. **The median is at least `x` exactly when at least `h` students have at least `x`.** Sorted, the middle place has `h - 1` places above it. If at least `h` marks are at least `x`, the middle place holds one of them. If fewer than `h` are, the middle place holds a mark below `x`.
2. **The cheapest `h` students to bring up to `x` are the `h` highest.** Take any `h` students and sort them; the `i`-th lowest of them has a mark at most the `i`-th lowest of the upper half, so it costs at least as much to lift. So lifting the upper half is never worse than lifting any other group of `h`.
3. **Lifting the upper half to `x` costs exactly `cost(x)`.** Each mark below `x` needs `x - u` grace marks, and marks already at `x` or above need none.

So "can the median reach `x` with at most `k` grace marks?" is exactly "`cost(x) ≤ k`?".

Point 2 deserves a small check by hand, because it is where a greedy idea can slip. In Example 1, to reach a median of 9 we lifted the top 3 marks `5 6 8` for `4 + 3 + 1 = 8`. What if we lift a different group of 3, say `3 5 6`, and leave the 8 alone? Then 3 students end at 9 or more, which is enough, but the group costs `6 + 4 + 3 = 13`. Or the group `3 6 8`: `6 + 3 + 1 = 10`. Every other group of 3 costs more than 8, because swapping a mark of the group for a higher mark outside it can only lower that member's cost. That is the exchange argument in its plainest form: **if a cheaper choice is always available by swapping, the swapped-in choice is the best one.**

And what about the budget being "at most `k`"? If the cheapest way to reach `x` costs less than `k`, the committee simply gives fewer grace marks. If it wanted to spend all of them, it could give the extra ones to the student with the top mark, which never lowers the median. So "at most `k`" and "exactly `k`" give the same answer here.

**The shape of `cost(x)`.** Look at Example 3, upper half `10 50 60 70`:

| `x` | 10 | 11 | 50 | 51 | 52 | 60 | 61 | 70 | 71 |
|---|---|---|---|---|---|---|---|---|---|
| `cost(x)` | 0 | 1 | 40 | 42 | 44 | 60 | 63 | 90 | 94 |

From 10 to 50 the cost grows by 1 per step: only the median student is below `x`. From 50 to 60 it grows by 2 per step, from 60 to 70 by 3, and above 70 by 4. The step size is `c`, the number of upper-half marks below `x`, and it only grows. A function whose steps are never negative is non-decreasing, which is the monotonicity we need; a function whose steps also grow is convex, which is why a fixed budget buys fewer and fewer points of median as `x` rises.

Observations:

- **Only the upper half matters.** Sort once, and keep `a[n/2 .. n-1]`.
- **`cost(x)` never goes down as `x` grows.** Every term `max(0, x - u)` grows or stays the same. So the answers to "`cost(x) ≤ k`?" go `yes, yes, ..., yes, no, no, ..., no` as `x` grows.
- **We want the last yes.** This is the "maximise the minimum" side of the chapter: the median is the smallest mark of the upper half after the grace marks, and we want it as large as possible.
- **Every budget asks the same kind of question about the same marks.** Only `k` changes. Whatever we prepare from the marks can be reused by all `q` budgets.

**A wrong turn first.** "To raise the median, give every grace mark to the median student." For Example 1 with `k = 4` that prints `5 + 4 = 9`. **But this gives the wrong answer!** After those 4 marks the class is `1 3 9 6 8`, sorted `1 3 6 8 9`, and the real median is 6, not 9. The best possible median is 7. **Lesson: the median is a place, not a person. The answer must count the cost of every mark that has to stay at or above the middle, not just one student.**

**A second wrong turn.** We found the right check, and now someone sets the search range from today's median to today's **highest mark**, "because the median can never be above the top student". For Example 2, that range is `10^9 .. 10^9`, and the program prints `10^9`. **But this gives the wrong answer!** With 1 student and `10^18` grace marks, the median reaches `10^9 + 10^18`. Grace marks have no top limit, so all the upper half can pass today's highest mark together. **Lesson: `hi` must be a value that surely fails, or the largest value that could possibly work. Find it from the costs, not from the marks.**

### Brute force

The simplest correct program, for one budget, tries the median `x` upwards from today's median and stops at the first `x` whose cost is too high:

```
x = a[n/2]
while cost(x + 1) <= k: x = x + 1
print x
```

`cost(x + 1)` is computed by walking the upper half, so each step is O(n). It is correct, because `cost` only grows, so the first `x + 1` that fails means every larger value fails too.

How slow is it? The answer can be `10^18` above today's median. Even one budget is hopeless: `10^18` steps. With a small budget it works, which makes it a fine checker for small tests, but it does not use the order of the answers at all.

### Better

Binary search on the answer, the way this module does it, with the O(n) cost as the check:

```
for each budget k:
    lo = a[n/2], hi = (some value that surely fails, or the largest that may work)
    ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        if cost(mid) <= k: ans = mid, lo = mid + 1     // mid works: try higher
        else: hi = mid - 1                             // mid fails: so does everything above
    print ans
```

This is the classic solution when there is only 1 budget: about 60 checks of O(n) each. For 1 budget and `n = 2 · 10^5`, about `10^7` steps, fast.

But here there are `q = 10^4` budgets. With about 45 checks per budget and up to `10^5` marks in the upper half, that is about `10^4 · 45 · 10^5 = 4.5 · 10^10` steps. Even in C++ that is tens of seconds. The check must get faster.

Where is the waste? Every check walks the same sorted upper half and adds up `x - u` for a prefix of it. The marks never change between checks or between budgets. Only `x` and `k` change. That sum can be prepared once.

### Optimal

**The decision question.** For a budget `k`: "Can the median reach at least `x`?", that is, "`cost(x) ≤ k`?". We search for the **last** `x` that answers yes.

**Why it is monotone, in plain words.** If the budget can lift the upper half to `x + 1`, then it can lift it to `x`: lift each mark 1 less, or not at all if it is already there. That never costs more. So if `x + 1` works, `x` works; and if `x` fails, every larger value fails.

**A fast `cost(x)`.** Let `up[0..h-1]` be the upper half, sorted (`up[0]` is today's median), and let `pre[c] = up[0] + ... + up[c - 1]`, with `pre[0] = 0`. The marks below `x` are a **prefix** of `up`, because `up` is sorted. Let `c` be its length, the first index with `up[c] ≥ x` (or `h` if every mark is below `x`). Then

`cost(x) = (x - up[0]) + ... + (x - up[c - 1]) = c · x - pre[c]`.

Finding `c` is itself a "first true" search on `up`, O(log n). The sum is 1 lookup. So each check is O(log n) instead of O(n).

For Example 1, `up = 5 6 8` and `pre = 0 5 11 19`:

- `x = 7`: the marks below 7 are `5 6`, `c = 2`, `cost = 2 · 7 - 11 = 3`.
- `x = 9`: all 3 are below 9, `c = 3`, `cost = 3 · 9 - 19 = 8`.
- `x = 5`: no mark is below 5, `c = 0`, `cost = 0`.

All match the table.

**The range `lo..hi`.**

- `lo = up[0]`, today's median. Its cost is 0, which fits every budget, so the answer is never below `lo`, and the search always has a yes to save.
- `hi = up[h - 1] + k / h` (integer division). Here is why nothing above it can work. Take any `x > up[h - 1]`. Then every one of the `h` marks is below `x`, and `cost(x) = h · x - pre[h] ≥ h · x - h · up[h - 1] = h · (x - up[h - 1])`. If `x > up[h - 1] + k / h`, then `x - up[h - 1] ≥ k / h + 1` (with integer `k / h`), and `h · (k / h + 1) > k`. So the cost is more than `k`. Every answer is at most `hi`.

For Example 1 with `k = 4`: `h = 3`, `hi = 8 + 4 / 3 = 9`. With `k = 10`: `hi = 8 + 3 = 11`. With `k = 0`: `hi = 8`. For Example 2: `h = 1`, `hi = 10^9 + 10^18`, which is exactly the answer.

Notice that `hi` itself does not have to work. For `k = 4`, `cost(9) = 8 > 4`, so 9 fails. That is fine: `hi` only promises that **nothing above it** works. The last-true search saves an answer only on a yes, and `lo` is a yes, so `ans` always ends at the largest working value inside `lo..hi`. A bound that is a little too high costs at most 1 extra probe; a bound that is too low, like today's highest mark, gives wrong answers.

**Why this `hi` also keeps the arithmetic safe.** Inside the search, `mid ≤ hi` and `c ≤ h`, so

`c · mid ≤ h · hi = h · up[h - 1] + h · (k / h) ≤ 10^5 · 10^9 + 10^18 ≈ 1.0001 · 10^18`.

That is far below `2^63 - 1 ≈ 9.22 · 10^18`. `pre[c]` is at most `10^5 · 10^9 = 10^14`. So `c · mid - pre[c]` never overflows a 64-bit integer, and neither does `mid + 1` or `hi` itself.

Compare a looser bound. "The median student alone can rise by at most `k`, so `hi = up[0] + k`" is also a true bound: some student who ends in the upper half started at or below the middle, and lifting him to `x` costs at least `x - up[0]`. But it can be `10^5` times larger. With 100 marks to lift and `mid` near `5 · 10^17`, `c · mid` is `5 · 10^19`, which wraps around in 64 bits. In Java the wrapped value is negative, the check says "fits", and the search jumps to a huge, wrong median. **A loose `hi` is only safe if the check is protected.**

Here is that failure with real numbers, from one of our tests: 199 students, all with 0 marks, and `k = 10^18`. The upper half has `h = 100` zeros, and the right answer is `10^18 / 100 = 10^16`. With `hi = 0 + 10^18`, the first probe is `mid = 5 · 10^17`, all 100 marks are below it, and `c · mid = 5 · 10^19`. A 64-bit signed number holds at most about `9.22 · 10^18`, so the product wraps around and lands near `-5.3 · 10^18`. The "cost" is negative, `≤ k`, and the search believes that a median of `5 · 10^17` is affordable. The wrong Java program in our tests ends on `563402322211286548` for this class. With the tight `hi = 0 + 10^18 / 100 = 10^16`, the largest product is `100 · 10^16 = 10^18`, and nothing wraps.

> **Note:** If you prefer a loose `hi`, protect the check instead. Compare without multiplying: for `c > 0`, `c · x - pre[c] ≤ k` is the same as `x ≤ (k + pre[c]) / c` with integer division, and `k + pre[c] ≤ 10^18 + 10^14` fits. In an O(n) check, add the costs one mark at a time and return "too much" as soon as the running sum passes `k`; each term is at most `hi`, so the sum never gets past about `2 · 10^18`. Any of the 3 ways is fine. The tight `hi` is the shortest code.

**The template.** Last true: when `cost(mid) ≤ k`, save `ans = mid` and look right (`lo = mid + 1`); otherwise look left (`hi = mid - 1`).

```
sort a; up = a[n/2 .. n-1]; h = (n + 1) / 2
pre[0] = 0; pre[i + 1] = pre[i] + up[i]
for each budget k:
    lo = up[0], hi = up[h - 1] + k / h, ans = lo
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        c = first index with up[c] >= mid   (h if none)
        if c * mid - pre[c] <= k: ans = mid, lo = mid + 1
        else: hi = mid - 1
    print ans
```

**The inner search for `c`** uses the same template, as a first true on the index: "is `up[i] ≥ x`?" is false for a prefix of `up` and true after it.

```
lo = 0, hi = h - 1, ans = h
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if up[mid] >= x: ans = mid, hi = mid - 1
    else: lo = mid + 1
return ans
```

`ans` starts at `h`, the right value when every mark is below `x`. In C++ this is what `lower_bound(up.begin(), up.end(), x) - up.begin()` returns, and in Python it is `bisect_left(up, x)`.

Let's run Example 1.

Budget `k = 4`: `lo = 5`, `hi = 9`.

- `mid = 7`: `c = 2`, `cost = 3 ≤ 4`. Yes: `ans = 7`, `lo = 8`.
- `mid = 8`: `c = 2` (the 8 is not below 8), `cost = 2 · 8 - 11 = 5 > 4`. No: `hi = 7`.
- `lo = 8 > hi = 7`: print 7.

Budget `k = 10`: `lo = 5`, `hi = 11`.

- `mid = 8`: `cost = 5 ≤ 10`. Yes: `ans = 8`, `lo = 9`.
- `mid = 10`: `c = 3`, `cost = 30 - 19 = 11 > 10`. No: `hi = 9`.
- `mid = 9`: `c = 3`, `cost = 27 - 19 = 8 ≤ 10`. Yes: `ans = 9`, `lo = 10`.
- `lo > hi`: print 9.

Budget `k = 0`: `lo = 5`, `hi = 8`.

- `mid = 6`: `c = 1`, `cost = 6 - 5 = 1 > 0`. No: `hi = 5`.
- `mid = 5`: `c = 0`, `cost = 0`. Yes: `ans = 5`, `lo = 6`.
- Print 5.

Example 3, `up = 10 50 60 70`, `pre = 0 10 60 120 190`, `h = 4`. For `k = 40`, `hi = 70 + 10 = 80`. The search finds that `cost(50) = 1 · 50 - 10 = 40` fits and `cost(51) = 2 · 51 - 60 = 42` does not: answer 50. For `k = 45`: `cost(52) = 104 - 60 = 44` fits and `cost(53) = 106 - 60 = 46` does not: answer 52. Notice the jump in the cost per step: up to 50 only `c = 1` mark is below `x`, after it `c = 2`.

Example 2, a single student: `up = [10^9]`, `pre = 0 10^9`, `h = 1`. For `k = 10^18`, `lo = 10^9`, `hi = 10^9 + 10^18`. Every `mid` has `c = 1` (once `mid > 10^9`) and `cost = mid - 10^9 ≤ 10^18`, so every probe is a yes, `lo` climbs, and after about 60 probes `ans = hi = 1000000001000000000`. For `k = 0`, `hi = lo = 10^9` and the answer is `10^9`.

**C++.**

```cpp
int firstAtLeast(const vector<long long>& up, long long x) {
    int lo = 0, hi = (int)up.size() - 1, ans = (int)up.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}

// in main, after sort(a.begin(), a.end()):
int h = (n + 1) / 2;
vector<long long> up(a.begin() + n / 2, a.end());
vector<long long> pre(h + 1, 0);
for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
// for each budget k:
long long lo = up[0], hi = up[h - 1] + k / h, ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    int c = firstAtLeast(up, mid);
    long long cost = (long long)c * mid - pre[c];
    if (cost <= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

**Java.**

```java
static int firstAtLeast(long[] up, long x) {
    int lo = 0, hi = up.length - 1, ans = up.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}

// in main, after Arrays.sort(a):
int h = (n + 1) / 2;
long[] up = Arrays.copyOfRange(a, n / 2, n);
long[] pre = new long[h + 1];
for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
// for each budget k:
long lo = up[0], hi = up[h - 1] + k / h, ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    int c = firstAtLeast(up, mid);
    long cost = c * mid - pre[c];
    if (cost <= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

In C++ the cast `(long long)c * mid` makes the product 64-bit before it is formed; without it, `c * mid` would still be 64-bit here because `mid` is a `long long`, but the cast states the intent. In Java, `c * mid` with `int c` and `long mid` is a `long` product. In both, the safety comes from `hi`, as shown above.

**Why each budget gets its own search.** The answers for different budgets are related: a bigger budget never gives a smaller median, because everything a small budget can pay for, a bigger one can too. So the answers, listed by budget, are non-decreasing. But the budgets come in any order, and each one has its own boundary in `x`, so we simply run one search per budget. It is cheap now that a probe is O(log n). If the budgets were sorted, the monotone answers would allow one sweep instead, which is the last follow-up below.

**Last true, not first true.** In the "minimise the maximum" problems of this chapter, small `x` fails and large `x` works, and we want the first yes. Here it is the other way round: small `x` is cheap and works, large `x` is too dear, and we want the last yes. Mixing them up is easy because the code differs in only 2 lines: on a yes, last true moves `lo = mid + 1` (try higher), and on a no, it moves `hi = mid - 1`. A first-true search on this check would stop at `lo`, today's median, for every budget, because `lo` is always a yes.

**How many steps?** Sorting `2 · 10^5` marks is about `3.5 · 10^6` comparisons. The prefix sums are `10^5` additions. Each budget makes at most about 60 outer probes (the range is at most about `10^18`; with many students it is far smaller, about `10^13` and 44 probes), and each probe makes about 17 inner steps. For `10^4` budgets that is at most about `10^4 · 60 · 17 ≈ 10^7` steps. The "Better" solution needed `4.5 · 10^10`.

**Complexity boxes.** One budget alone is happy with O(n · log(range)). Many budgets need the check to drop from O(n) to O(log n), which prefix sums give us. Could each budget be even faster? Yes: search over `c` instead of `x` (see the follow-ups), O(log n) per budget. And if all budgets were sorted in advance, a single pointer over `c` could answer them all in O(n + q). Both are nice, but the chapter's point is the decision check, and O(log(range) · log n) per budget is already fast.

## Writing The Solution

Sanity checks before writing:

- Are the marks sorted once, before any budget?
- Is the upper half `a[n/2 .. n-1]`, with `h = (n + 1) / 2` marks, including the median itself?
- Is `pre` built with `pre[0] = 0` and `pre[i + 1] = pre[i] + up[i]`, in 64 bits?
- Is `c` the first index with `up[c] ≥ x`, so that marks equal to `x` are not counted (they cost 0 anyway)?
- Is the outer search a last true: `ans = mid; lo = mid + 1` on a yes?
- Is `lo = up[0]` (cost 0) and `hi = up[h - 1] + k / h`?
- Are `k`, `lo`, `hi`, `mid`, `ans`, `cost` and `pre` all 64-bit?

**Input size.** Up to 199999 marks and `10^4` budgets of up to 19 digits. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java the small `In` class with `nextLong()`. Both collect the `q` answers in 1 string and print once.

**JavaScript needs BigInt.** A budget can be `10^18` and an answer `10^18 + 10^9`, both above `2^53`, where plain numbers lose exactness. The JavaScript reference keeps `k`, `up`, `pre`, `lo`, `hi` and `mid` as `BigInt` values, and uses plain numbers only for indexes.

**Test against the brute force.** The brute checker here does not search at all: for every possible `c` it assumes exactly the `c` lowest marks of the upper half get lifted to a common value `x` between `up[c - 1]` and `up[c]`, takes the largest such `x` that `k + pre[c]` can pay for, and keeps the best over all `c`. On small classes with small budgets it is also compared with a slow simulation that hands out grace marks one by one, always to the lowest mark of the upper half. Random small classes with few different marks, budgets from 0 to a few hundred, and a few budgets of `10^18` catch the 2 wrong turns and the overflow quickly.

[[code-tabs]]

The 5 programs share the plan: sort, build `up` and `pre`, and for each budget run the last-true search with the O(log n) cost. The C version keeps `up` as a pointer into the sorted array; C++, Java, C and JavaScript write the inner first-true search by hand with the same template, and Python uses `bisect_left`, which returns the same index.

## Testing / Reflection

Let's run the code on Sample 1 and watch the 3 budgets search for their medians.

[[visual:grace-median-dry-run]]

Budget 4 tests 7 (yes) and 8 (no); budget 10 tests 8, 10 and 9; budget 0 tests 6 and 5. The program prints 7, 9 and 5.

**Time complexity:** O(n log n) to sort, O(n) for the prefix sums, and O(log(range) · log n) per budget, where the range is `up[h - 1] + k / h - up[0] + 1`, at most about `10^18`, so at most about 60 probes of about 17 steps. In all O(n log n + q · log(range) · log n), about `10^7` steps at the limits.

**Space complexity:** O(n) for the sorted marks and the prefix sums.

Interesting observations:

- **"Maximise the median" is "maximise the minimum of the upper half".** After sorting, the median is the smallest of the `h` largest marks, and lifting any of the others never helps.
- **The cost is a sum over a prefix of a sorted array.** That is why prefix sums plus 1 binary search for the prefix length make the check O(log n).
- **`hi` can be derived from the cost itself.** `up[h - 1] + k / h` is the point where even the cheapest case, all `h` marks lifted from the top mark, costs more than `k`. A bound derived this way is tight and also protects the arithmetic.
- **Many queries change the target complexity.** One budget is solved by the classic O(n) check; `10^4` budgets push us to prepare the marks once and make each check cheap.
- **The cost grows faster every time it passes a mark.** The slope of `cost(x)` is `c`, the number of marks below `x`, and it rises by 1 at each mark. A function with growing steps like this is always monotone.

How we tested it:

- The brute force, a search-free formula over every `c`, cross-checked with a step-by-step simulation on small classes, checked every small test.
- Budgets of 0 check that today's median is returned and that `lo` is a yes.
- A class of 1 student and a budget of `10^18` check the largest answer, `10^9 + 10^18`, and catch `hi` = today's highest mark.
- 199 zeros with a budget of `10^18`, and classes of 201 or 50001 students with huge budgets, make `c · mid` pass `2^63` for a loose `hi` without a cap.
- Equal marks, and budgets that land exactly on the next mark or 1 below it, check the strict `up[c] ≥ x` in the inner search.
- "Give everything to the median student" fails on Sample 1 already.
- `10^4` budgets on classes of up to 100001 students make the O(n) check take over 10 seconds, so it gets TLE.

Common mistakes:

- Giving every grace mark to the median student.
- Using the whole class instead of the upper half, or the upper half without the median itself (`h = n / 2`).
- Capping `hi` at today's highest mark.
- A loose `hi` such as `up[0] + k` with an unprotected `c · mid`.
- First true instead of last true, which returns the smallest feasible median, today's median, every time.
- An off-by-one between `c` and `pre`: the cost of the `c` marks below `x` is `c · x - pre[c]`, not `c · x - pre[c + 1]` or `(c + 1) · x - pre[c]`. Keep one clear definition, `pre[c]` = the sum of the first `c` marks of `up`.
- Recomputing `pre` for every budget.
- Reading a budget with `Integer.parseInt` in Java or into an `int` in C++: `10^18` does not fit, and Java throws an exception on the first big budget.

Related problems in this chapter: `raise-lowest-wall` (raise the lowest of all walls with a budget, the same last true with a cost check), `level-the-grain-sacks` (the opposite pattern, minimise the maximum, with a carry check), `stall-spacing-for-cows` (maximise the minimum distance), and `torches-for-night-patrol` (a last true whose `hi` is also derived from a total divided by a count).

Interview follow-ups:

- **What if `n` can be even, with the median defined as the lower of the 2 middle marks?** The upper half becomes `a[(n - 1) / 2 .. n - 1]`, which is `n - (n - 1) / 2` marks; the rest is the same.
- **What if the question is the `p`-th highest mark instead of the median?** Then the "upper half" is the `p` highest marks: for the `p`-th highest to reach `x`, the top `p` must all be at least `x`. Same check, `h = p`.
- **What if marks are capped at full marks `M`?** No mark can pass `M`, so the median cannot either: use `hi = min(M, up[h - 1] + k / h)`. Every mark starts at most `M`, so `lo ≤ hi` still holds, and the check does not change.
- **What if each student's grace mark has its own price `w[i]`?** The cost becomes a weighted sum over the marks below `x`, and the cheapest `h` students are no longer simply the top `h`. The check is still monotone, but it needs a different greedy: for a fixed `x`, choose the `h` students with the smallest `w[i] · max(0, x - a[i])`, which depends on `x`.
- **Can one budget be answered in O(log n) without searching on `x`?** Yes. For a fixed number `c` of lifted marks, the best median is `min(up[c], (k + pre[c]) / c)` (no `up[c]` limit when `c = h`), and the largest `c` for which `c · up[c - 1] - pre[c] ≤ k` is found by a binary search on `c`. That is the brute checker's formula with a search in place of the loop.

**Revision card:** sort; upper half `up` (`h = (n + 1) / 2` marks, median included) and prefix sums `pre`; decision "`cost(x) = c · x - pre[c] ≤ k`?" with `c` = first index where `up[c] ≥ x`; monotone because a lower target never costs more; last true on `up[0] .. up[h - 1] + k / h`, which keeps `c · x` near `10^18`; O(n log n + q · log(range) · log n).

**When many queries ask the same decision with different numbers, move every piece of the check that does not depend on the query into a one-time preparation, and keep `hi` tight enough that the check's arithmetic is safe.**
