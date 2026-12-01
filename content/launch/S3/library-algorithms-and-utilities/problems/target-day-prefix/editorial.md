## Problem

**Given the sales of `n` days and `q` targets `T`, print for each target the first day on which the running total of sales reaches at least `T`, or `NEVER`.**

```
Input:
6 5
300 0 500 200 0 400
800
1000
1
1401
301

Output:
3
4
1
NEVER
3
```

The running totals after each day are 300, 300, 800, 1000, 1000 and 1400. The total first reaches 800 on day 3, and 1000 on day 4. Day 1 already passes 1. The grand total is 1400, so 1401 is never reached. 301 is more than 300, so days 1 and 2 are not enough, and day 3 is the answer.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The days come in order.** Day 1 is the first number, day `n` the last. Unlike many problems in this chapter, we must not sort the amounts: the order is the story.
- **An amount can be 0.** The shop was closed, or nothing was sold. On such a day the running total stays the same.
- **"Reaches at least `T`" means `≥ T`.** If the total after a day is exactly `T`, that day counts.
- **We want the first such day.** Later days have a total at least as big, so they also reach `T`, but they are not the answer.
- **A target may be too big.** If even the grand total is below `T`, we print `NEVER`.

The shape of the solution, before we know it:

```
read the amounts -> running totals -> for each target, search the totals
```

> **Note:** Every amount is `≥ 0`, so the running totals never go down. A list that never goes down is sorted. That one fact turns "first day with total `≥ T`" into a binary search.

### Questions about the input

- How many days and targets? **Up to 2 · 10^5 days and 10^5 targets.**
- How big is 1 amount? **From 0 to 10^9.** One amount fits in an `int`, which holds up to 2147483647.
- How big is the running total? This is the trap. 2 · 10^5 days of 10^9 make 2 · 10^14. Even 3 days of 10^9 are 3 · 10^9, already past the `int` limit. So the totals need `long long` in C++ and `long` in Java.
- How big is a target? **Up to 10^14.** It needs a 64-bit type too.

### Questions about the output

- How many lines? **`q`.** 1 line per target, in the order of the targets.
- What is printed? **A day number from 1 to `n`, or the word `NEVER`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 days and 5 targets above → `3 4 1 NEVER 3`.

**Why this example?** It has 2 days with 0 sales, so the totals 300 and 1000 each appear twice. The target 1000 equals a total exactly, and that total belongs to day 4 and to day 5. The answer must be the earlier one, day 4. The target 800 also equals a total exactly. The targets 1 and 1401 test the 2 ends: the first day, and a target above the grand total.

**Example 2:** 3 days of 1000000000 each, targets 3000000000, 2147483648 and 100000000000000 → `3 3 NEVER`.

**Why this example?** The totals are 10^9, 2 · 10^9 and 3 · 10^9. The last one does not fit in an `int`. The target 2147483648 is exactly 1 more than the largest `int`. A program that adds in `int` gets garbage on day 3 here.

**Example 3:** 4 days `0 0 7 0`, targets 7, 1 and 8 → `3 3 NEVER`.

**Why this example?** The shop sells nothing on the first 2 days. The totals are 0, 0, 7, 7. Both target 7 and target 1 are first reached on day 3. Target 8 is never reached.

What did we do by hand? We **wrote down the running total after each day**. Then, for each target, we **looked along that row of totals for the first one that is at least the target**. We never added the days up again for each target. We added once, then only looked.

Observations:

- The running total after day `d` is `a1 + a2 + ... + ad`. One pass computes all of them.
- Since no amount is negative, the totals form a sorted list (with ties after 0 days).
- "The first total `≥ T`" in a sorted list is exactly what `lower_bound` returns.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each target T:
    total = 0
    for day = 1 to n:
        total += a[day]
        if total >= T: print day; stop
    if no day was printed: print NEVER
```

This is clearly correct: it adds the days in order and stops at the first day that reaches `T`. But it adds up to `n` amounts for every target. Our largest anti test has 2 · 10^5 days, 8 · 10^4 targets, and every target is close to the grand total. Then almost every day is added for every target: about 1.5 · 10^10 additions. We timed this version in C++ at about 7 seconds, against a limit of 1 second. We keep it as a checker for small tests.

> **Note:** The brute force repeats the same additions again and again. The totals after day 1, day 2, day 3 are the same for every target. Computing them once and keeping them is the whole idea of a prefix sum.

### Optimal

Here is the plan with library calls.

```
pre = running totals of a, in a 64-bit type      # partial_sum
for each target T:
    i = first index with pre[i] >= T               # lower_bound
    if i == n: print NEVER
    else: print i + 1
```

Why is this correct? `pre[i]` is the total after day `i + 1`. Because every amount is `≥ 0`, `pre` never goes down, so it is sorted. `lower_bound` on a sorted range returns the first position whose value is not less than `T`. Every earlier position has a total below `T`, so those days did not reach the target. The position it returns has a total `≥ T`, so that day did. That makes it the first day. If no total is `≥ T`, `lower_bound` returns the end, and the answer is `NEVER`.

**C++: `partial_sum` and `lower_bound`.** The reference reads the amounts into a `vector<long long>` and writes:

```cpp
partial_sum(a.begin(), a.end(), pre.begin());
auto it = lower_bound(pre.begin(), pre.end(), t);
```

`partial_sum` writes `a[0]`, then `a[0] + a[1]`, and so on into `pre`. `it - pre.begin()` is the index, and the day is the index plus 1. If `it == pre.end()`, no day was enough.

Now a trap that surprises even careful people. Suppose you read the amounts into a `vector<int>`, which looks fine because each amount fits, and you make `pre` a `vector<long long>`. Is the sum safe now? **No.** `partial_sum` keeps its running value in the type of the **input** elements, here `int`. It adds in `int` and only then copies the result into the `long long` slot. On Example 2 the second total, 2 · 10^9, still fits, but the third, 3 · 10^9, wraps around to a negative number. The list is no longer sorted, and `lower_bound` gives nonsense: that program prints `NEVER` for all 3 targets. The fix is to make the input `long long` too. The same rule bites `accumulate`: `accumulate(a.begin(), a.end(), 0)` adds in `int` because the starting value `0` is an `int`. Write `0LL`.

Let's follow the numbers of that wrong program on Example 2, so the failure is not a mystery. Day 1 gives 1000000000, fine. Day 2 gives 2000000000, still below 2147483647, fine. Day 3 should give 3000000000, but an `int` cannot hold it. In practice the value wraps around by 2^32 = 4294967296, so the `int` holds 3000000000 - 4294967296 = -1294967296. The stored totals are now 1000000000, 2000000000, -1294967296. For the target 3000000000, `lower_bound` compares with the middle value 2000000000, sees that it is smaller, and moves right. The last value is negative, smaller again, so the search falls off the end: `NEVER`. The target 2147483648 takes the same path. Nothing crashed and nothing warned; the answers are simply wrong. In C++ a signed overflow is even undefined behaviour, so the compiler is allowed to do something stranger than wrapping.

> **Note:** In C++, the type of the sum in `accumulate` comes from the starting value, and in `partial_sum` it comes from the input elements. The type of the place where you store the result does not help. When a total can pass 2147483647, make the starting value `0LL`, or the input `long long`.

The second trap is the choice of bound. `upper_bound(T)` returns the first total **greater than** `T`. It sounds almost the same, and it gives the same answer for most targets. Let's try it on Example 1 with the target 800. The totals are 300, 300, 800, 1000, 1000, 1400. `upper_bound(800)` skips the 800 and lands on the first 1000, so it prints day 4. **But this gives the wrong answer!** The total after day 3 is exactly 800, and "at least 800" includes 800. The target 1000 is worse: `upper_bound` skips both days with 1000 and prints day 6. "At least `T`" is `lower_bound`. "More than `T`" would be `upper_bound`.

**Java: `Arrays.parallelPrefix` and a hand-written `lower_bound`.** Java has a library call for running totals: `Arrays.parallelPrefix(pre, Long::sum)` turns a `long[]` of amounts into running totals in place. The name says "parallel", but the result is the same as a plain loop; for an array of this size it is just a short way to write the loop. Make the array `long[]`, not `int[]`, for the same overflow reason as in C++.

For the search, Java has no `lower_bound`. The tempting call is `Arrays.binarySearch(pre, t)`. It works when every total is different. But Java's documentation says that if the array has several elements equal to the key, there is no promise which one is found. Days with 0 sales make equal totals. In Example 1, `Arrays.binarySearch(pre, 1000)` happens to stop on index 4, which is day 5, and prints 5 instead of 4. So the Java reference writes the 6-line `lower_bound` loop itself:

```java
int lo = 0, hi = n;
while (lo < hi) {
    int mid = (lo + hi) >>> 1;
    if (pre[mid] < t) lo = mid + 1;
    else hi = mid;
}
```

The loop keeps a simple rule: every index below `lo` has a total `< t`, and `hi` is either `n` or an index with a total `≥ t`. When `lo == hi`, that index is the first total `≥ t`. The `>>> 1` is an unsigned shift. It avoids the overflow of `lo + hi` that bites when the 2 numbers are near 2 · 10^9; here they are small, but the habit is a good one.

**Python: a loop or `itertools.accumulate`, then `bisect_left`.** Python integers never overflow, so the totals are always right. `bisect_left(pre, t)` is Python's `lower_bound`, and it does return the first of several equal values.

**JavaScript: plain numbers.** The largest total is 2 · 10^14. That is below 2^53, the limit for exact whole numbers in a JavaScript `number`, so no `BigInt` is needed.

**C: 2 short loops.** C has no `partial_sum` and no `lower_bound`. Its library search, `bsearch`, looks only for an element **equal** to the key, so it cannot answer "first total `≥ T`" when `T` falls between 2 totals, and with equal totals it may return any of them. The C reference keeps the running total in a `long long` while reading, and writes the same binary search loop as the Java code.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are the amounts read into `long long` (C++) or `long` (Java), not only the totals?
- Is the search "first total `≥ T`", that is `lower_bound`, not `upper_bound`?
- Does a tie between 2 equal totals give the earlier day?
- Is the day the index **plus 1**?
- Does a target above the grand total print `NEVER`, with no read past the end?
- Is the target itself read as a 64-bit number?

[[code-tabs]]

The C++ code reads the amounts into a `vector<long long>`, builds the totals with 1 call to `partial_sum`, and answers every target with 1 `lower_bound`. The Java code reads the numbers with a small reader over a `DataInputStream`, builds the totals with `Arrays.parallelPrefix`, and runs its own `lower_bound` loop, because `Arrays.binarySearch` may stop on any of several equal totals. Both collect the answers in a `string` or a `StringBuilder` and print once. The Python version keeps a running total in a loop and uses `bisect_left`.

## Testing / Reflection

Let's run the code on sample 1 and watch the totals grow and the targets find their days.

[[visual:sales-dry-run]]

The totals grow as 300, 300, 800, 1000, 1000, 1400. Target 800: `lower_bound` stops at index 2, the first total that is not below 800, so the answer is day 3. Target 1000: it stops at index 3, not index 4, because both hold 1000 and `lower_bound` returns the first; the answer is day 4. Target 1: index 0, day 1. Target 1401: every total is below it, so the search ends at index 6, which is `n`, and the answer is `NEVER`. Target 301: index 2 again, day 3.

Example 3 is worth a quick check by hand too. The totals are 0, 0, 7, 7. Target 7: indexes 0 and 1 hold 0, which is below 7, and index 2 holds 7, so `lower_bound` returns index 2 and the answer is day 3. Target 1 gives the same index, because 0 is below 1 and 7 is not. Target 8: every total is below 8, so the answer is `NEVER`. Notice that 2 different targets can share an answer, and that a run of days with 0 sales at the start does not need any special code.

**Time complexity:** O(n + q log n). The running totals take 1 pass, O(n). Each of the `q` targets is 1 binary search, O(log n).

**Space complexity:** O(n) for the totals. In C++ and Java you could even build the totals in the same array as the amounts.

Interesting observations:

- **Non-negative amounts make the running totals sorted.** That is why binary search works here without any sorting.
- **"At least" is `lower_bound`, "more than" is `upper_bound`.** Test the case where a total equals the target exactly.
- **Equal totals are normal when an amount is 0.** You want the first one; `lower_bound` and `bisect_left` give it, `Arrays.binarySearch` does not promise it.
- **The sum type comes from the input in `partial_sum`, and from the start value in `accumulate`.** Not from where you store the result.

How we tested it:

- The brute force, which adds the days up for every target, checked every small test.
- Days with amounts close to 10^9 push the total past 2147483647 on day 3, which catches an `int` sum.
- Many days with 0 sales and targets that equal a total exactly catch `upper_bound` and `Arrays.binarySearch`.
- Targets of 1, of the grand total, of the grand total + 1, and of 10^14 check both ends.
- 2 · 10^5 small amounts with targets near the grand total catch the scan from day 1.

Common mistakes:

- Reading the amounts as `int` and trusting a `long long` output to save the sum.
- `accumulate(..., 0)` instead of `accumulate(..., 0LL)`.
- Using `upper_bound`, or `Arrays.binarySearch` with equal totals.
- Printing the index instead of the index plus 1.
- Reading `*it` when `lower_bound` returned the end.
- Adding the days up again for every target.

Related problems in this chapter: `dedupe-sorted-list` (`lower_bound` on a sorted list of different values) and `frequency-by-search` (`equal_range` on sorted values, where ties are the whole point).

Interview follow-ups:

- **What if an amount could be negative, say a refund?** Then the totals can go down, the list is not sorted, and binary search breaks. Keep the running maximum instead: `best[i] = max(best[i - 1], pre[i])` never goes down, and the first day where the total reaches `T` is the first `i` with `best[i] ≥ T`. So `lower_bound` on `best` still works.
- **What if the question is the total between day `l` and day `r`?** That is `pre[r] - pre[l - 1]`, O(1) per question, with `pre[0] = 0`.
- **What if new days keep being added between the targets?** Appending a total to the end keeps the list sorted, so a `vector` with `push_back` and the same `lower_bound` still works.
- **What if a target asks for the first day when the total of the last `k` days reaches `T`?** That is a sliding window, a different tool; the running totals still help, because the window sum is `pre[d] - pre[d - k]`.

**Revision card:** for "first day the running total reaches `T`" with amounts `≥ 0`, build the totals once with `partial_sum` (C++, input in `long long`) or `Arrays.parallelPrefix` on a `long[]` (Java). Answer each target with `lower_bound`, which gives the first of equal totals; in Java write that loop yourself, because `Arrays.binarySearch` may return any equal element. `end()` means `NEVER`.

**Add the days once, keep the totals, and let `lower_bound` find the first day that is at least the target.**
