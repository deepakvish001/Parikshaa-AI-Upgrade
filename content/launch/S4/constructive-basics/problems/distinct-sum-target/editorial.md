## Problem

**For each test you get `n` and a target `s`. Print `n` different ticket numbers, each from 1 to 10^9, whose sum is exactly `s`, or `-1` if that is impossible.**

```
Input:
3
3 10
2 2
3 2999999997

Output:
1 2 7
-1
999999998 999999999 1000000000
```

For `n = 3, s = 10`, the tickets `1 2 7` are different and add up to 10. For `n = 2, s = 2`, even the 2 smallest tickets, 1 and 2, add up to 3, which is already too much, so the answer is `-1`. For `n = 3, s = 2999999997`, the tickets must be the 3 largest numbers allowed: 10^9, 10^9 - 1 and 10^9 - 2.

Many answers are accepted. A checker tests that you printed `n` different numbers from 1 to 10^9 with the right sum.

## Understand The Problem

Let's not jump to code. Let's first see what makes this problem different from a simpler one.

Without the upper limit 10^9 the task would be easy: take `1, 2, ..., n - 1` and put everything that is left on the last ticket. That works whenever `s` is at least `1 + 2 + ... + n`. The course had such a problem earlier, with prize money and no upper limit.

Here **every ticket is at most 10^9**. That one rule changes 2 things:

- **There is an upper bound on `s`.** `n` different tickets can only add up to so much.
- **The "dump the rest on the last ticket" idea breaks.** The rest can be far more than 10^9.

So the question is: **for which `s` does an answer exist, and how do we spread `s` over `n` tickets without any of them passing 10^9?**

The shape of the solution, before we know it:

```
read n, s -> compute the smallest and the largest possible total -> if s is outside: -1 -> else build tickets -> print them
```

> **Note:** A construction problem usually has 2 halves: prove when it is impossible, and build an answer in every other case. The building half is also the proof that those cases are possible. If your construction cannot cover some `s` that your bounds allow, either the bounds or the construction is wrong.

### Questions about the input

- How many tests? **Up to 10^4,** with the sizes `n` adding up to at most 10^5.
- How big is `s`? **Up to 2 · 10^14.** That is far beyond 32-bit integers; use `long long` or `long`.
- Can `n` be 1? **Yes.** Then the 1 ticket is `s` itself, if `s ≤ 10^9`.

### Questions about the output

- Is the answer unique? **No.** For `n = 3, s = 10`, the answers `1 2 7`, `1 3 6`, `1 4 5` and `2 3 5` are all accepted, in any order.
- What exactly must be true? **`n` numbers, each from 1 to 10^9, all different, sum exactly `s`.**
- When is it `-1`? **When `s` is below the smallest possible total or above the largest one.** We will see that every total in between is reachable.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Start with small cases by hand.

**Example 1:** `n = 1`.

**Why this example?** With 1 ticket the only answer is the ticket `s`. It is allowed exactly when `1 ≤ s ≤ 10^9`. So `n = 1, s = 1000000000` gives `1000000000`, and `n = 1, s = 1000000001` gives `-1`. Already the cap matters.

**Example 2:** `n = 2`.

**Why this example?** The smallest total is `1 + 2 = 3`. The largest is not `2 · 10^9`, because 2 tickets of 10^9 are not different. It is `10^9 + (10^9 - 1) = 1999999999`. So `s = 2000000000` is impossible, even though it is only `2 · 10^9`. This is the trap of the problem: the upper bound is not `n · 10^9`.

**Example 3:** `n = 3, s = 10`.

**Why this example?** It shows how to reach a total between the bounds. Start from the smallest tickets `1 2 3`, which add up to 6. We need 4 more. Add them to the largest ticket: `1 2 7`. The tickets are still different, because 7 is still larger than 2.

Now the general bounds. Sort any valid answer: `b[1] < b[2] < ... < b[n]`.

- **Lower bound:** `b[1] ≥ 1`, and each next ticket is at least 1 more than the one before, so `b[i] ≥ i`. Adding up, `s ≥ 1 + 2 + ... + n = n(n + 1) / 2`. We call it `low`.
- **Upper bound:** `b[n] ≤ 10^9`, and each ticket before is at least 1 less than the one after, so `b[i] ≤ 10^9 - (n - i)`. Adding up, `s ≤ n · 10^9 - (0 + 1 + ... + (n - 1)) = n · 10^9 - n(n - 1) / 2`. We call it `high`.

Both bounds are reached: `low` by `1, 2, ..., n` and `high` by the `n` largest numbers `10^9 - n + 1, ..., 10^9`.

Observations:

- **Every answer lies between `low` and `high`.** Outside, the answer is `-1`.
- **Inside, there is room to move.** Each ticket `i`, in sorted order, can sit anywhere from `i` up to `10^9 - (n - i)`, as long as the order stays strict.
- **`low` can pass 2^31.** For `n = 10^5`, `low = 5000050000`. The product `n(n + 1)` is about 10^10.
- **`high` can be about 10^14,** and `s` can be up to 2 · 10^14, above every `high`.

### Brute force

The plainest way to search is to try increasing ticket numbers one by one: choose `b[1]`, then `b[2] > b[1]`, and so on, and stop when the sum is right.

```
search(k, lo, rem):            // k tickets left, each > lo - 1, total rem
    if k == 0: return rem == 0
    for v = lo to rem:
        if v * k > rem: stop   // the k tickets left are all at least v
        if search(k - 1, v + 1, rem - v): return found
    return not found
```

It is correct for small totals, and our `brute.py` uses it when `s ≤ 300`. But the ticket numbers go up to 10^9, so for a real test the loop over `v` alone has up to 10^9 steps, and the number of ways to pick `n` different numbers below 10^9 is astronomically large. For bigger `s` the brute uses a second, simple idea: choose the tickets from the smallest up, each time the smallest number that still lets the remaining tickets reach the rest of the total. That gives the answer that comes first in sorted order, which is different from ours, and the checker accepts both.

### Optimal

Start from the smallest answer `1, 2, ..., n`, with total `low`. We still have to add `extra = s - low`. Now push the extra into the tickets **from the top**:

- Ticket `n` can go up to 10^9. Give it as much as it can take: `min(extra, 10^9 - n)`.
- Ticket `n - 1` can go up to `10^9 - 1`. Give it `min(extra, 10^9 - 1 - (n - 1))`, with the extra that is left.
- In general ticket `i` can go up to `10^9 - (n - i)`, and gets `min(extra, 10^9 - (n - i) - i)` from what is left.
- Stop as soon as the extra is 0.

```
a[i] = i for every i
extra = s - low
for i = n down to 1, while extra > 0:
    add = min(extra, CAP - (n - i) - a[i])
    a[i] += add
    extra -= add
```

Let's run the third sample, `n = 3, s = 2999999997`, from the start. `low = 6`, so `extra = 2999999991`.

- `i = 3`: room `10^9 - 0 - 3 = 999999997`. Add all of it: `a[3] = 1000000000`, extra `1999999994`.
- `i = 2`: room `10^9 - 1 - 2 = 999999997`. Add it: `a[2] = 999999999`, extra `999999997`.
- `i = 1`: room `10^9 - 2 - 1 = 999999997`. Add it: `a[1] = 999999998`, extra 0.

The tickets are `999999998 999999999 1000000000`, the 3 largest numbers, as expected for `s = high`.

**Why is it valid?** 3 things must hold at the end.

- **Every ticket is from 1 to 10^9.** Ticket `i` starts at `i ≥ 1` and never goes past `10^9 - (n - i) ≤ 10^9`.
- **The tickets are different.** At the end the tickets look like this: the lowest ones are untouched, `1, 2, ..., j - 1`; ticket `j` may be partly raised; the tickets above `j` are all at their caps `10^9 - (n - i)`. The untouched ones increase by 1 each step. Ticket `j` is at least `j`, so above `j - 1`, and at most its cap `10^9 - (n - j)`, which is below the next cap `10^9 - (n - j - 1)`. The caps increase by 1 each step. So the whole list is strictly increasing, and in particular all different.
- **The sum is `s`.** We add exactly `extra` in total, as long as the rooms are enough. The total room of all tickets is `high - low`, and `extra = s - low ≤ high - low` because `s ≤ high`. So the loop always runs out of extra before it runs out of tickets.

That last point is also the proof that **every `s` from `low` to `high` is possible**. So the answer is `-1` exactly when `s < low` or `s > high`, and the checker uses the same 2 formulas.

Now the wrong turns.

The first is **forgetting the cap**: check only `s ≥ low`, then print `1, 2, ..., n - 1` and `s - (n - 1)n / 2`. On the third sample that prints `1 2 2999999994`. **This gives the wrong answer!** The last ticket is about 3 · 10^9. This is the solution of the easier problem, and the lesson is to read every limit in the statement: a value cap usually means an upper bound on the total too.

The second is the **wrong upper bound** `n · 10^9`. It forgets that the tickets must be different. For `n = 2, s = 2000000000` it believes an answer exists; the construction then fills both tickets to their caps, `999999999 1000000000`, and the total is 1 short. The fix is to subtract `0 + 1 + ... + (n - 1)`, the gaps that distinct tickets need below the cap.

The third is **raising only the last ticket**. It works while the extra fits in 1 ticket, and when it does not, it prints `-1`. On the third sample it prints `-1` although an answer exists. Printing `-1` because your construction got stuck is never a proof. The extra must be spread over several tickets, and filling from the top is the simplest way.

The fourth is **32-bit overflow**. In C++ or Java, `n * (n + 1) / 2` with `int n = 100000` overflows: `n * (n + 1)` is about 10^10. The result wraps to a small number, about 7 · 10^8, and then the bounds and the extra are all wrong. Use `long long` (C++) or `long` (Java) for `n`, `s`, `low`, `high` and the tickets.

**How would you write the checker?** Read `n` and `s`, compute `low` and `high` with big enough integers, and decide whether an answer exists. If not, accept only `-1`. If yes, read `n` tokens, check that each is a number from 1 to 10^9, put them in a set to catch repeats, add them up, and compare the sum with `s`. Reject `-1` when an answer exists, and reject extra tokens at the end. Note that the checker never has to build an answer itself; it only checks the bounds and the 4 rules.

**C++: bounds in `long long`, then fill from the top.**

```cpp
const long long CAP = 1000000000LL;
long long n, s;
cin >> n >> s;
long long low = n * (n + 1) / 2;
long long high = n * CAP - n * (n - 1) / 2;
if (s < low || s > high) { out += "-1\n"; continue; }
vector<long long> a(n + 1);
for (int i = 1; i <= n; i++) a[i] = i;
long long extra = s - low;
for (long long i = n; extra > 0; i--) {
    long long add = min(extra, CAP - (n - i) - a[i]);
    a[i] += add;
    extra -= add;
}
```

**Java: the same with `long`.**

```java
final long CAP = 1000000000L;
long n = in.nextLong(), s = in.nextLong();
long low = n * (n + 1) / 2;
long high = n * CAP - n * (n - 1) / 2;
if (s < low || s > high) { out.append("-1\n"); continue; }
int m = (int) n;
long[] a = new long[m + 1];
for (int i = 1; i <= m; i++) a[i] = i;
long extra = s - low;
for (int i = m; extra > 0; i--) {
    long add = Math.min(extra, CAP - (n - i) - a[i]);
    a[i] += add;
    extra -= add;
}
```

Reading `n` as a `long` in Java is deliberate: then `n * (n + 1)` is computed in 64 bits without any cast.

A last check on the speed of the loop. It runs at most `n` times per test, because every pass either uses up the whole extra or fills 1 ticket to its cap, and there are only `n` tickets. In the worst case, `s = high`, all `n` tickets reach their caps. Across the file that is at most 10^5 passes. Building the output string costs about as much as the loop, so the whole program is linear in the total size of the answer. There is no hidden quadratic step, such as raising a ticket by 1 at a time: that would take up to 10^14 steps for 1 test.

## Writing The Solution

Sanity checks first:

- Are `n`, `s`, `low`, `high`, `extra` and the tickets all 64-bit?
- Is `high` equal to `n · 10^9 - n(n - 1) / 2`, not `n · 10^9`?
- Does ticket `i` stop at `10^9 - (n - i)`, so that the top tickets stay different?
- Does the loop stop when the extra is 0?
- Is `-1` printed only when `s` is outside `[low, high]`?

[[code-tabs]]

All 5 programs compute the 2 bounds, print `-1` outside them, and otherwise start from `1..n` and fill the extra from the top. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so the totals up to 2 · 10^14 are safe there.

## Testing / Reflection

Let's run the code on the first sample: `(3, 10)`, `(2, 2)` and `(3, 2999999997)`.

[[visual:fill-dry-run]]

The first test needs only 4 extra, all on ticket 3. The second is below `low = 3`, so `-1`. The third is exactly `high`, so all 3 tickets go up to their caps, from the top down.

**Time complexity:** O(n) per test: `n` tickets to start and at most `n` raises. O(total of n) for the file.

**Space complexity:** O(n) for the tickets of 1 test.

Interesting observations:

- **A value cap creates an upper bound on the total.** The bound is the sum of the `n` largest allowed values, not `n` times the cap.
- **Between the bounds, every total is reachable.** The fill-from-the-top construction proves it, 1 ticket at a time.
- **Fill from one end** is a standard construction piece: start from the extreme answer and push the difference into one side until it is used up.
- **The output can be long.** 10^5 numbers of 10 digits are over 1 MB, which is why our largest tests keep many tickets small.

How we tested it:

- The brute force checked every small test, with an exhaustive search for `s ≤ 300` and a smallest-first build otherwise.
- `s = low`, `low - 1`, `high` and `high + 1` for many `n` test both bounds exactly.
- `n = 2, s = 2000000000` and its friends catch the bound `n · 10^9`.
- Totals between 10^9 and 2 · 10^9 with 1 to 3 tickets catch "only the last ticket" and the missing cap.
- `n = 10^5` with `s` just below and at `low` catches 32-bit `n(n + 1) / 2`.
- `n = 7 · 10^4` with `s = high` makes the largest output, about 770 KB.

Common mistakes:

- Forgetting the cap 10^9 and putting everything on the last ticket.
- Using `n · 10^9` as the upper bound.
- Printing `-1` when the extra does not fit on 1 ticket.
- Computing `n(n + 1) / 2` or `n · 10^9` in 32 bits.
- Thinking the answer must look like the sample, for example sorted, or starting with 1.

Related problems in this chapter: `no-fixed-point-order` (the first construction of the chapter), `spaced-ones-string` (a bound from counting, then a fill from one end) and `zero-sum-distinct-values` (different numbers, this time with a sum of 0).

Interview follow-ups:

- **What if the tickets must be from `L` to `R` instead of 1 to 10^9?** The same idea: `low` is `L + (L + 1) + ... + (L + n - 1)`, `high` is `R + (R - 1) + ... + (R - n + 1)`, and you fill from the top in the same way.
- **What if you want the answer whose largest ticket is as small as possible?** Spread the extra evenly instead: raise every ticket by `extra / n` and give the remainder to the top tickets, 1 each.
- **What if the tickets do not need to be different?** Then the bounds are `n` and `n · 10^9`, and any split works, for example as equal as possible.
- **What if you must use exactly `n` tickets from a given list of numbers?** That is a subset-sum problem, which is much harder and has no simple formula.
- **How would you check your construction for all small cases?** Run it against the brute force for every `n ≤ 6` and every `s ≤ 300`, through the checker.

**Revision card:** `n` different numbers in `[1, 10^9]` with sum `s`: possible exactly when `n(n + 1)/2 ≤ s ≤ n · 10^9 - n(n - 1)/2`; start from `1..n`, raise ticket `i` up to `10^9 - (n - i)` from the top; 64-bit everywhere.

**When a problem caps every value, look for the upper bound on the total, prove that everything between the 2 bounds is reachable by building it, and let the checker, not the sample, judge your answer.**
