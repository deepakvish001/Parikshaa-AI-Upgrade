## Problem

**Given the rates of `n` nights, `c[1..n]` (each 0 or more), and a length `k`, find the smallest total of `k` nights in a row, and the night that stay starts on. On a tie, print the earliest start night.**

```
Input:
8 3
6 4 5 2 3 1 4 5

Output:
6 4
```

There are 6 stays of 3 nights: arriving on night 1, 2, 3, 4, 5 or 6. They cost 15, 11, 10, 6, 8 and 10. The cheapest is nights 4 to 6: `2 + 3 + 1 = 6`. So we print the amount 6 and the arrival night 4.

This is a checkpoint problem. The statement does not tell you which tool to use. Part of the job is to look at the words and recognise the pattern, the way you will have to in a contest or an interview.

## Understand The Problem

Let's not jump to code. Let's first pin down what a "stay" is, and how many there are.

A stay is **exactly `k` nights in a row**. If the family arrives on night `s`, they stay on `s, s + 1, ..., s + k - 1`. The last night `s + k - 1` must exist, so `s + k - 1 ≤ n`, that is `s ≤ n - k + 1`. So the arrival nights are **`1, 2, ..., n - k + 1`**, and there are **`n - k + 1` stays**. With `n = 8` and `k = 3` that is 6, as in the example.

Check the count on 2 tiny cases, because this is where off-by-one errors are born. With `k = n` there is exactly 1 stay, the whole list: `n - n + 1 = 1`. With `k = 1` there are `n` stays, 1 per night. Both ends of the formula agree.

Now the details that decide the output:

- **Rates are 0 or more.** A free night (rate 0) is allowed. So the answer can be 0, and it can never be negative.
- **We want the smallest total,** not the largest. Everything in the comparison flips: `<` instead of `>`.
- **Ties go to the earliest arrival.** If 2 stays cost the same smallest amount, the one that starts first wins.
- **Nights are numbered from 1.** The arrival night we print is 1-based, even if our array is 0-based inside the code.
- **We print 2 numbers:** the amount, then the arrival night.

The shape of the solution, before we know it:

```
read c -> for every arrival s: cost of nights s..s+k-1 -> keep the smallest (earliest on ties) -> print cost and s
```

> **Note:** In a timed round, read the statement once just to find the **shape words**: "in a row", "fixed length", "at most", "every prefix", "pair of indices". Each one points to a tool from this module. Here the shape words are "exactly `k` nights in a row".

### Questions about the input

- How many nights? **From 1 to 2 · 10^5.**
- How long is a stay? **From 1 to `n`.** `k = n` is allowed, and then there is exactly 1 stay.
- How big is a rate? **From 0 to 10^9.** No negative rates.
- How big can a total get? **Up to `k · 10^9 = 2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 nights at 10^9 make 3 · 10^9, more than an `int` holds (about 2.1 · 10^9).

### Questions about the output

- Is there always an answer? **Yes.** Since `k ≤ n`, at least 1 stay exists.
- Can the answer be 0? **Yes,** when `k` free nights come in a row.
- Can several outputs be right? **No.** The tie rule fixes the arrival night.

Each short answer changes the code: the 64-bit type, the loop bounds, the comparison operator, and the 1-based output.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, k = 3`, rates `6 4 5 2 3 1 4 5` → `6 4`.

**Why this example?** The best stay is in the middle, and the best so far improves 3 times as we move right (15, then 11, then 10, then 6). That makes it a good example for watching the "keep the smallest" logic work.

**Example 2:** `n = 5, k = 2`, rates `3 0 3 0 3` → `3 1`.

**Why this example?** Every stay costs exactly 3. All 4 stays tie, and the rule says the earliest wins. A program that uses `<=` instead of `<` lets every later tie take over and prints `3 4`.

**Example 3:** `n = 4, k = 3`, rates `1000000000 1000000000 1000000000 999999999` → `2999999999 2`.

**Why this example?** Both totals are near 3 · 10^9, beyond a 32-bit `int`. And the cheaper stay is the last one, which ends on night `n`. A loop that stops 1 step early never sees it.

Let's start from index 0 on Example 1 and add each stay by hand:

- `s = 1`: nights 1 to 3, `6 + 4 + 5 = 15`.
- `s = 2`: nights 2 to 4, `4 + 5 + 2 = 11`.
- `s = 3`: nights 3 to 5, `5 + 2 + 3 = 10`.
- `s = 4`: nights 4 to 6, `2 + 3 + 1 = 6`.
- `s = 5`: nights 5 to 7, `3 + 1 + 4 = 8`.
- `s = 6`: nights 6 to 8, `1 + 4 + 5 = 10`.

The smallest is 6, at `s = 4`. That is the brute force in words: try every arrival, add `k` rates, keep the best.

Now the recognition step. Which words in the statement point to which tool?

- **"exactly `k` nights in a row"**: a contiguous block of **fixed length**. That is a **fixed sliding window**, or a range sum with **prefix sums**. Both give each block's total in O(1).
- **"smallest total"**: we compare totals, so we need every block's total, then a running minimum.
- **"rates are 0 or more"**: here it does not change the tool, but it tells us the answer is never negative, and 0 is possible.
- **Not** "at most `k`" or "at least `S`": the length does not change, so we do not need a variable window with 2 moving ends.

Observations:

- **There are `n - k + 1` stays,** and we must look at all of them, because the cheapest can be anywhere.
- **2 neighbouring stays share `k - 1` nights.** Nights 1 to 3 and 2 to 4 share nights 2 and 3. Adding them again is wasted work.
- **Moving the arrival 1 night right changes exactly 2 rates:** one night joins at the right end, one night leaves at the left end.

### Brute force

The plain way adds each stay from scratch.

```
best = cost of nights 1..k, start = 1
for s = 2 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + c[j]
    if total < best: best = total, start = s
print best, start
```

This is clearly correct: it checks every stay, and it uses `<` so a later stay with an equal cost does not replace an earlier one.

How slow is it? It does `n - k + 1` stays of `k` additions each: `(n - k + 1) · k` additions. For `k = 1` that is `n`, and for `k = n` it is also `n`. The worst is in the middle, near `k = n / 2`, where it is about `n^2 / 4`. For `n = 2 · 10^5` that is **10^10 additions**. Even C++ needs several seconds for that, and the limit is 1 second. Our tests use exactly this case, so the brute force really times out there. On small tests it is a good checker, and it is our `brute.py`.

> **Note:** When the cost is a product like `(n - k + 1) · k`, do not test only `k = 1` and `k = n`. The product is largest in the middle. A slow solution that looks fine at both ends can still time out at `k = n / 2`.

### Optimal

The waste is that we add the same nights again and again. Use the observation: going from stay `s` to stay `s + 1`, night `s` leaves and night `s + k` joins. So:

```
cost(s + 1) = cost(s) - c[s] + c[s + k]
```

That is the **sliding window**: 1 running total, updated with 1 addition and 1 subtraction per step. In 0-based code, when the new right end is index `i` (night `i + 1`), the night that leaves is index `i - k` (night `i - k + 1`), and the new arrival night is `s = i - k + 2`.

Let's check the indices on a case we know. In Example 1 the first window is indices 0 to 2. The next right end is `i = 3`. It leaves index `3 - 3 = 0` (rate 6) and adds index 3 (rate 2): `15 - 6 + 2 = 11`. The new arrival is `3 - 3 + 2 = 2`. Correct: nights 2 to 4 cost 11.

Now the full walk on Example 1, from index 0:

- First window, indices 0 to 2: `6 + 4 + 5 = 15`. Best 15, start 1.
- `i = 3`: in 2, out 6. Total `15 + 2 - 6 = 11`, `s = 2`. Smaller, so best 11, start 2.
- `i = 4`: in 3, out 4. Total `11 + 3 - 4 = 10`, `s = 3`. Smaller, so best 10, start 3.
- `i = 5`: in 1, out 5. Total `10 + 1 - 5 = 6`, `s = 4`. Smaller, so best 6, start 4.
- `i = 6`: in 4, out 2. Total `6 + 4 - 2 = 8`, `s = 5`. Not smaller.
- `i = 7`: in 5, out 3. Total `8 + 5 - 3 = 10`, `s = 6`. Not smaller.

We print `6 4`. The totals 15, 11, 10, 6, 8, 10 match the hand count, which is a good self-check.

Example 2 shows the tie rule. The first window `3 + 0 = 3` becomes the best. Every later window also totals 3. None is **smaller**, only equal, so none replaces it. We print `3 1`.

**Why is it correct?** After processing right end `i`, `total` is exactly the sum of indices `i - k + 1` to `i`, because each step adds the new right index and removes the index that just fell off the left. The loop runs `i` from `k` to `n - 1`, so the right end reaches the last night and every arrival from 1 to `n - k + 1` is seen once. `best` always holds the smallest total so far, and because it changes only on a strictly smaller total, `start` is the earliest arrival with that total.

The prefix-sum way is just as good. With `pre[0] = 0` and `pre[i] = pre[i - 1] + c[i]`, the stay `s` costs `pre[s + k - 1] - pre[s - 1]`. It uses an extra array of `n + 1` numbers. The sliding window needs only the running total. Both are O(n). In a review chapter it is worth seeing that **a fixed window and a prefix-sum range are the same idea from 2 angles**: the window updates the sum as it moves, the prefix array stores every sum so any range is 1 subtraction.

Now the tempting wrong turns.

The first is the `int` total. The code looks right, and it passes Examples 1 and 2. **But this gives the wrong answer!** In Example 3, `10^9 + 10^9 + 10^9` passes 2^31 - 1, and in Java the `int` wraps around to a negative number. A negative "cost" looks very cheap, so the program prints garbage. The lesson: estimate the largest total before choosing the type. Here it is `k · 10^9`, so 64 bits.

The second wrong turn is the loop bound. A loop like `for i in range(k, n - 1)` stops 1 step early and never builds the window that ends on night `n`. In Example 3 that window is the only cheapest, so the program prints `3000000000 1`. Check the bound by asking: "Is the last right end index `n - 1`?" It must be.

> **Note:** For a window of length `k` in `n` items, the right end runs from index `k - 1` to `n - 1`, and the left end from 0 to `n - k`. Say it out loud with `k = n`: exactly 1 window. If your loop gives 0 or 2, the bound is off by 1.

The third wrong turn is `<=` instead of `<`. Both find the smallest amount, but `<=` lets a later tie take over. On Example 2 it prints `3 4` instead of `3 1`. When a problem has a tie rule, the comparison operator is part of the answer.

There is one more trap in the other direction: starting `best` at 0, as some people do for sums. Since every rate is 0 or more, no window is smaller than 0, so `best` never changes and the program prints `0 1` almost every time. A minimum must start at a real value, like the first window, or at a value larger than every possible total.

**C++: the sliding window with `long long`.**

```cpp
long long total = 0;
for (int i = 0; i < k; i++) total += c[i];
long long best = total;
int start = 1;
for (int i = k; i < n; i++) {
    total += c[i] - c[i - k];
    int s = i - k + 2;
    if (total < best) { best = total; start = s; }
}
cout << best << " " << start << "\n";
```

The array `c` is 0-based, so the right end `i` is night `i + 1`, and `c[i - k]` is the night that leaves. The first window uses `c[0]` to `c[k - 1]`.

**Java: the same with `long`.**

```java
long total = 0;
for (int i = 0; i < k; i++) total += c[i];
long best = total;
int start = 1;
for (int i = k; i < n; i++) {
    total += c[i] - c[i - k];
    int s = i - k + 2;
    if (total < best) { best = total; start = s; }
}
System.out.println(best + " " + start);
```

Store the rates in a `long[]` and read them with `in.nextLong()`, so that `c[i] - c[i - k]` and the running total are computed in 64 bits.

## Writing The Solution

This is the chapter's blank-file problem: the starter is only an empty `main`. So you write the reading, the logic and the printing yourself. Sanity checks first:

- Is the total 64-bit?
- Does the first window cover indices 0 to `k - 1`?
- Does the slide loop reach right end `n - 1`?
- Does `best` start at the first window, not at 0?
- Is the comparison `<`, so ties keep the earliest arrival?
- Is the printed arrival 1-based, `i - k + 2` for right end `i`?

[[code-tabs]]

All 5 programs add the first window, then slide 1 night at a time with 1 addition and 1 subtraction, and replace the best only on a strictly smaller total. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe. Java reads the input with a small `BufferedReader` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the window slide.

[[visual:stay-dry-run]]

The first stay costs 15. Each slide adds 1 night and drops 1: 11, 10, 6, 8, 10. The best changes 3 times and ends at 6, arriving on night 4.

**Time complexity:** O(n). The first window is `k` additions, and each of the `n - k` slides is 2 operations. For `n = 2 · 10^5` that is about 4 · 10^5 steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) for the rates. The window itself needs only O(1) extra: the running total, the best and the start.

Interesting observations:

- **"k in a row" with a fixed `k` means a fixed window.** Each step, 1 item joins and 1 item leaves.
- **A fixed window and a prefix-sum range give the same totals.** Pick the window when you only move forward; pick prefix sums when you need many unrelated ranges.
- **The brute force is slowest in the middle.** `(n - k + 1) · k` peaks near `k = n / 2`, so that is where tests must push.
- **The tie rule lives in the operator.** `<` keeps the first, `<=` keeps the last.
- **`k = n` is the bound test.** There must be exactly 1 window.

How we tested it:

- The brute force, adding every stay, checked every small test.
- Tests where only the last window is cheapest, and tests with `k = n`, catch a loop that stops 1 step early.
- Tests where all rates are 0, or a short block repeats, have many ties and catch `<=`.
- Tests with rates near 10^9 and `k ≥ 3` catch a 32-bit total.
- Tests with `n = 2 · 10^5` and `k` about `n / 2` make the brute force do about 10^10 additions.

Common mistakes:

- Keeping the total in an `int`.
- Stopping the slide before the right end reaches `n - 1`.
- Using `<=` and printing the latest arrival on a tie.
- Starting `best` at 0 when looking for a minimum of non-negative totals.
- Printing a 0-based arrival night.
- Subtracting the wrong night when sliding: `c[i - k + 1]` instead of `c[i - k]`, which drops a night that is still inside the window.

Related problems in this chapter: `balanced-attendance-prefix` (a running count over prefixes, the other half of the prefix-sum idea), `longest-mountain-stretch` (a scan where the block length is not fixed), and `farthest-cheaper-earlier-day` (pairs of days, solved with prefix minimums).

Interview follow-ups:

- **What if `k` changes from question to question?** Build prefix sums once. Each `k` then takes O(n) to scan its windows, and any single window is O(1).
- **What if the stay may be any length of at least `k`?** With non-negative rates, longer never helps, so the answer is the same as for exactly `k`. With negative rates it changes: keep a running minimum of the prefix sums.
- **What if they want the cheapest stay whose total is at least `T`, of any length?** The length is no longer fixed, so you need a variable window that grows and shrinks.
- **What if the rates arrive one by one, as a stream?** Keep the last `k` rates in a circular buffer of size `k`; the window logic does not change.
- **What if the nights form a circle?** Let the window wrap: use index `i % n`, or append the list to itself.

**Revision card:** first window = `c[0] + ... + c[k - 1]`; slide with `total += c[i] - c[i - k]` for `i` from `k` to `n - 1`; arrival = `i - k + 2`; best starts at the first window; replace only on `<`; O(n), 64-bit.

**When the statement says "exactly `k` in a row", think of a window that slides: 1 item in, 1 item out, and check the bounds with `k = 1` and `k = n`.**
