## Problem

**You get `n` daily rain readings `a_1 .. a_n` and `q` questions `l r`. For each question print the total rain of days `l` to `r`, and the total divided by the number of wet days (readings above 0) in that range, rounded down; print 0 as the average when every day in the range is dry.**

```
Input:
7 4
12 0 30 0 0 45 8
1 7
2 5
4 5
3 6

Output:
95 23
30 30
0 0
75 37
```

Question 1 covers all 7 days. The total is 12 + 30 + 45 + 8 = 95, and 4 of the days are wet, so the average is 95 / 4 = 23.75, rounded down to 23. Question 2 covers days 2 to 5: only day 3 is wet, so the total is 30 and the average is 30. Question 3 covers days 4 and 5, both dry: total 0, average 0. Question 4 covers days 3 to 6: 30 + 45 = 75 over 2 wet days, 37.5, rounded down to 37.

## Understand The Problem

The story: the weather station at Mawsynram keeps a log of how much rain its collecting tank caught each day. Farmers ask about stretches of days. They want 2 numbers per stretch: how much rain fell in total, and how much fell on a typical wet day. A dry day would pull a plain average down, so it is left out of the average.

Without the story: an array, many range questions, and for each range 2 facts: the sum, and the count of non-zero values. The average is just the first fact divided by the second.

Let's read the statement the way you should read it in a contest, phrase by phrase.

- **"Both included".** Day `l` and day `r` are part of the range. A range `l = r` is a single day. The number of days in the range is `r - l + 1`, not `r - l`.
- **"Average over the wet days".** The divisor is the number of days with a reading above 0. It is not `r - l + 1`. On question 1 of the sample the 2 divisors give 23 and 13: very different answers.
- **"Rounded down".** Integer division of 2 non-negative numbers already rounds down, in C++, Java and Python alike. No floating point is needed.
- **"If every day was dry, the average is 0".** This is the case where the divisor is 0. If you divide anyway, C++ and Java crash on integer division by zero.
- **`a_i ≤ 10^9`, `n ≤ 10^5`.** A single reading fits in a 32-bit `int`. The total of a range can reach 10^5 · 10^9 = 10^14, which does not.
- **`n, q ≤ 10^5`.** Walking over the range for every question costs up to 10^5 · 10^5 = 10^10 steps. That is far too slow.

So the plan has to answer each question without walking over its days. The output is 2 numbers per line, separated by a space.

The shape of the solution:

```
read n, q and a -> build 2 running-total arrays -> for each question: 2 subtractions, 1 division -> print
```

## Coming Up With The Solution

> **Note:** Set A, problem A5. Suggested time: 25 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

First make sure you can answer 1 question by hand. Then ask what is repeated across questions. That repeated work is what we will remove.

**Example 1:** sample 1, question `1 7` → `95 23`.

**Why this example?** It shows the difference between the 2 averages. Walking over the 7 days, the total grows 12, 12, 42, 42, 42, 87, 95. The wet days are days 1, 3, 6 and 7: 4 of them. The average over wet days is 95 / 4, rounded down to 23. If you divided by all 7 days you would get 13. Reading "wet days" carelessly costs a wrong answer right here.

**Example 2:** sample 1, question `4 5` → `0 0`.

**Why this example?** Both days are dry. The total is 0 and the number of wet days is 0. The statement tells us to print 0 as the average. Any code that divides first and checks later will crash on this question.

**Example 3:** 3 days of 10^9 each, question `1 3` → `3000000000 1000000000`.

**Why this example?** Every single reading fits in an `int`. The total 3 · 10^9 does not: the largest `int` is 2147483647, about 2.1 · 10^9. A program that keeps its running total in an `int` prints a negative number here. The samples do not show this case, but the hidden tests do.

**Example 4:** sample 2, the 4 days `5 5 0 6`, question `2 4` → `11 5`.

**Why this example?** The total is 5 + 0 + 6 = 11 over 2 wet days, so 5.5, rounded down to 5. The question starts on day 2. A program that forgets to include day `l` gets 0 + 6 = 6 over 1 wet day, and prints `6 6`.

Edge cases to keep in mind before any code:

- `l = r`: 1 day. The total is `a_l`, and the average is `a_l` too (or 0 if that day is dry).
- `l = 1`: the range starts at the very first day. Any formula that looks at "the day before `l`" must still work.
- `r = n`: the range ends at the last day.
- A range with only dry days: total 0, average 0.
- A range with 1 wet day among many dry days: the average equals that day's reading.

### Brute force

For each question, walk from day `l` to day `r`, add up the rain and count the wet days. Then divide, unless the count is 0.

```
for each question (l, r):
    total = 0, days = 0
    for d = l .. r:
        total = total + a[d]
        if a[d] > 0: days = days + 1
    avg = total / days if days > 0 else 0
    print total, avg
```

This is correct, and it is the first thing to write if you want a checker for your fast solution. But each question can cover all `n` days. With `n = q = 10^5` that is 10^10 additions. In C++ that is many seconds; in Python it is minutes. Our Python version that slices the list for every question ran for more than 20 seconds on a test with 30000 long questions and did not finish.

**Why is it slow?** Because 2 questions that overlap add up the same days again. Question `1 7` and question `3 6` both add days 3, 4, 5 and 6. With 10^5 questions, most days are added thousands of times.

### Optimal

The idea is to add every day exactly once, before any question is read, and keep the running totals.

Define `pre[i]` = the rain of days 1 to `i`, with `pre[0] = 0`. It is built in 1 pass:

```
pre[0] = 0
for i = 1 .. n: pre[i] = pre[i - 1] + a[i]
```

Now the rain of days `l` to `r` is the rain of days 1 to `r` minus the rain of days 1 to `l - 1`:

```
total(l, r) = pre[r] - pre[l - 1]
```

Why is this exact? `pre[r]` is `a_1 + ... + a_(l-1) + a_l + ... + a_r`. `pre[l - 1]` is `a_1 + ... + a_(l-1)`. Subtract, and the first part cancels. What is left is `a_l + ... + a_r`: exactly the days we want, day `l` included.

The same trick counts the wet days. Define `wet[i]` = how many of days 1 to `i` are wet, with `wet[0] = 0`:

```
for i = 1 .. n: wet[i] = wet[i - 1] + (1 if a[i] > 0 else 0)
```

Then the number of wet days in `l..r` is `wet[r] - wet[l - 1]`. This is the same cancellation, with each wet day counted as 1 and each dry day as 0.

So each question costs 2 subtractions and at most 1 division:

```
total = pre[r] - pre[l - 1]
days  = wet[r] - wet[l - 1]
avg   = total / days if days > 0 else 0
```

On sample 1, with `a = 12 0 30 0 0 45 8`:

```
i     : 0   1   2   3   4   5   6   7
pre   : 0  12  12  42  42  42  87  95
wet   : 0   1   1   2   2   2   3   4
```

Question `3 6`: total = `pre[6] - pre[2]` = 87 - 12 = 75, days = `wet[6] - wet[2]` = 3 - 1 = 2, average 75 / 2 = 37. Question `2 5`: total = 42 - 12 = 30, days = 2 - 1 = 1, average 30. Question `4 5`: total = 42 - 42 = 0, days = 2 - 2 = 0, so the average is 0 without dividing. All 4 lines match the expected output.

**Why `pre[0] = 0` matters.** The formula uses `pre[l - 1]`. For `l = 1` that is `pre[0]`. Making the arrays 1 longer than `n`, with a 0 in front, means the formula works for every `l` with no special case. If you index days from 0 instead, the formula becomes `pre[r + 1] - pre[l]` in 0-based terms. Pick 1 convention and stick to it.

**Wrong turn 1: subtracting `pre[l]`.** It is tempting to write `pre[r] - pre[l]`, because "from `l` to `r`" sounds like "`r` minus `l`". **But this gives the wrong answer!** `pre[r] - pre[l]` is `a_(l+1) + ... + a_r`: it leaves out day `l`. On sample 2, question `2 4` becomes `pre[4] - pre[2]` = 16 - 10 = 6 instead of 11, and the wet count becomes 1 instead of 2. Our Java version with this bug prints `6 6`, and for a single-day question `l = r` it always prints `0 0`. The fix is the `l - 1`: we remove everything **before** day `l`, not day `l` itself.

**Wrong turn 2: an `int` prefix array.** In C++ it is natural to write `vector<int> pre(n + 1)` because every `a_i` fits in `int`. But `pre[i]` is a sum of up to 10^5 readings of up to 10^9 each, so it can reach 10^14. Once it passes 2147483647, it wraps around to a negative number. In C++ signed overflow is undefined behaviour; in practice it wraps. In Java it wraps by the language rules.

Here is the strange part, and why this bug is so dangerous in a contest. With wrapping, `pre[r] - pre[l - 1]` is still correct whenever the true total of the range fits in an `int`, because the 2 wrap-arounds cancel. So the bug only shows on questions whose own total passes about 2.1 · 10^9. The samples have small totals, short questions on big readings also come out right, and the program passes them all. Then 1 hidden test with a long range of big readings prints a negative total. Use `long long` in C++ and `long` in Java for `pre`, and for `total` and `avg` too. `wet` can stay `int`, since it is at most 10^5.

**Wrong turn 3: dividing by all the days.** Writing `total / (r - l + 1)` is the plain average. It is not what the statement asks for. On sample 1, question `1 7`, it prints 13 instead of 23. This one is caught by the samples, which is exactly why you should run them before you submit.

**Wrong turn 4: dividing before checking.** `total / days` with `days = 0` throws `ArithmeticException` in Java and kills a C++ program with a signal. Python raises `ZeroDivisionError`. The check `days > 0` must come first. Question 3 of sample 1 catches this.

> **Note:** "Range sum, many questions" is the signal for a prefix array. "Count of something in a range" is the same signal: build a second prefix array of 0s and 1s. You can build as many of these as you need in the same loop.

**C++.** Read `n` and `q`, then the readings as `long long`. Keep `pre` as `vector<long long>` and `wet` as `vector<int>`. Answer each question and append to 1 output string with `to_string`. With `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` the reading is fast enough for 3 · 10^5 numbers.

**Java.** Use `BufferedReader` with a `StringTokenizer`, not `Scanner`: `Scanner` is slow on 3 · 10^5 tokens. Parse each reading with `Long.parseLong`. Collect the lines in 1 `StringBuilder` and print it once at the end.

**Python.** Read all tokens at once with `sys.stdin.buffer.read().split()`. Python integers do not overflow, so the trap from wrong turn 2 does not exist here. But slicing `a[l - 1:r]` for every question is the trap from the brute force: it looks short, and it copies up to `n` values each time.

## Writing The Solution

Before typing, check:

- Are both arrays of length `n + 1`, with index 0 holding 0?
- Does every question subtract `pre[l - 1]`, not `pre[l]`?
- Is `pre` (and `total`) 64-bit in C++ and Java?
- Is `days > 0` checked before the division?
- Is the output built in 1 string and printed once?

[[code-tabs]]

All 5 versions follow the same 2 steps. The first loop builds `pre` and `wet` together, 1 day at a time. The second loop reads each question, does 2 subtractions, divides only when there is a wet day, and appends 1 line. The JavaScript version keeps the totals as normal numbers, which is safe because 10^14 is far below 2^53, and checks its rounded-down average with exact products.

## Testing / Reflection

Let's watch the Python version on sample 2: the 4 days `5 5 0 6` and 4 questions.

[[visual:rain-dry-run]]

The first loop fills the 2 arrays. After day 1, `pre[1] = 5` and `wet[1] = 1`. After day 2, `pre[2] = 10` and `wet[2] = 2`. Day 3 is dry: `pre[3]` stays 10, and `wet[3]` stays 2. After day 4, `pre[4] = 16` and `wet[4] = 3`. Then the questions. Question `1 1` gives `pre[1] - pre[0]` = 5 over 1 wet day: `5 5`. Question `3 3` gives 0 over 0 wet days: `0 0`, with no division. Question `1 4` gives 16 over 3 wet days: 5.33, rounded down to 5. Question `2 4` gives `pre[4] - pre[1]` = 11 over `wet[4] - wet[1]` = 2 wet days: 5.5, rounded down to 5.

The edge cases by hand:

- `n = 1`, reading 0, question `1 1`: `0 0`.
- `n = 1`, reading 7, question `1 1`: `7 7`.
- 3 readings of 10^9, question `1 3`: `3000000000 1000000000`. This is the smallest test that breaks the `int` prefix array.
- 1 wet day among dry days: the average is that day's reading.

Then a stress test against the brute force on many small random inputs:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Our solution agreed on all 300. The small generator makes about 40% of the days dry, so all-dry ranges come up often, and it sometimes puts in a reading near 10^9.

> **Note:** A stress test with small random numbers never finds an overflow bug. Add 1 hand-made test with the largest values the limits allow, and look at the output: a negative total is an instant red flag.

**Time complexity:** O(`n + q`). Building the 2 arrays is 1 pass over the days, and each question is answered in O(1).

**Space complexity:** O(`n`) for the 2 prefix arrays.

Interesting observations:

- **Build once, answer many times.** The brute force does the work per question; the prefix arrays do it per day. When `q` is large, that is the whole difference.
- **A count is a sum of 0s and 1s.** Any "how many in this range" question about a fixed property becomes a prefix sum of an indicator.
- **Overflow can hide behind subtraction.** With wrapping arithmetic, a wrong `int` prefix array still gives right answers for small ranges, so the bug survives every sample.

How we tested it:

- The brute force checked 300 small random inputs.
- Hand-written tests cover `l = r`, `l = 1`, `r = n`, all-dry ranges and rounding.
- Readings near 10^9 over long ranges catch the `int` prefix array.
- 30000 questions that each cover almost all 10^5 days catch the loop per question.

Common mistakes:

- Subtracting `pre[l]` instead of `pre[l - 1]`.
- Keeping the running total in a 32-bit `int`.
- Dividing by `r - l + 1` instead of the number of wet days.
- Dividing before checking that there is a wet day.
- Slicing or looping over the range for every question.

**The mistake most likely to cost a penalty in a live contest: the `int` prefix array.** It passes both samples and every small test you try by hand, so you submit with confidence, and the verdict is wrong answer on a hidden test. Before you submit, multiply the largest value by the largest count: 10^9 · 10^5 = 10^14 needs 64 bits.

Related problems in this set: `pair-total-count` (problem A4, the one just before this one) and `budget-basket-queries` (problem A6: prefix sums again, together with a search over sorted prices).

Interview follow-ups:

- **What if a reading can change between questions?** The prefix array would need rebuilding after each change, O(`n`) per update. A Fenwick tree keeps both updates and range sums at O(`log n`).
- **What if the average must be rounded to the nearest whole number?** Compute `(2 · total + days) / (2 · days)` in integers, which rounds halves up. Still no floating point.
- **What if the question asks for the wettest stretch of exactly `k` days?** Slide over all starts: the rain of days `s..s+k-1` is `pre[s + k - 1] - pre[s - 1]`, so all `n - k + 1` stretches take O(`n`).

**Revision card:** 2 prefix arrays with a 0 in front: `pre` for the rain (64-bit) and `wet` for the count of wet days. Each question is `pre[r] - pre[l - 1]` and `wet[r] - wet[l - 1]`, then 1 division only when the count is above 0. O(`n + q`).

**Add every day once, subtract `l - 1` and not `l`, keep the totals in 64 bits, and check for zero wet days before you divide.**
