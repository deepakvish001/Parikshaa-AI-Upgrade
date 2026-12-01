## Problem

**For each of `t` test cases, change at most 1 of the `n` numbers to any integer, and print the smallest possible value of (largest − smallest). The answer can pass 2^31 − 1.**

```
Input:
3
4
1 5 6 100
3
7 7 7
2
-5 10

Output:
5
0
0
```

In `1 5 6 100`, move the tent at 100 to any place between 1 and 6, say 3: the tents span 1 to 6, so the spread is 5. In `7 7 7`, all tents already stand together. In `-5 10`, put 1 tent on top of the other: spread 0.

## Understand The Problem

In our own words: we have `n` integers on a line. The spread is the largest minus the smallest. We may pick at most 1 number and replace it by any integer we like. What is the smallest spread we can reach?

The phrases that matter:

- **"at most 1 tent".** We may also change nothing. And "any integer position" means we choose the new value freely: it may be equal to another value, or anywhere between them.
- **"several tents may share a position".** Equal values are allowed, before and after the move. So the spread can become 0.
- **"negative positions are to the west".** Values can be negative. The spread is still largest minus smallest; with `-5` and `10` it is 15, not 5.
- **"`-2 · 10^9 ≤ a_i ≤ 2 · 10^9`" and "use 64-bit integers".** Each value fits in a 32-bit `int`, whose largest value is 2147483647. But the difference of 2 values can be as large as 4 · 10^9. That does not fit. This is the overflow trap of the problem, and the statement even warns us.
- **"`1 ≤ n`".** A camp can have 1 tent. Then "the second smallest" does not exist. Any formula that looks at 2 values from each end needs care for `n = 1` and `n = 2`.

The budget: all camps together have at most 2 · 10^5 tents. Trying every tent and every new position is hopeless; even trying every tent with a smart new position and recomputing the spread each time is `O(n^2)`, about 4 · 10^10 for 1 big camp. We want sorting or 1 pass.

Notice also what we print: 1 number per camp, the spread, not the move itself. So when 2 different moves give the same spread, we do not have to choose between them.

This chapter sorts easy problems into families. This 1 is a **min/max and sorting** problem: the quantity in the question is "largest − smallest". For such problems there is 1 question to ask first.

> **Note:** The first question to ask in a min/max problem: which few elements decide the answer? Here the spread depends only on the smallest and the largest value. Every other value could move a little and nothing would change.

## Coming Up With The Solution

**The first question to ask:** the spread depends only on the westmost and the eastmost tent. So which tent is worth moving?

Think about a tent somewhere in the middle, neither the smallest nor the largest. If we move it, the smallest and the largest tent are still there, so the spread is at least what it was. Moving a middle tent never helps.

So only 2 moves are worth thinking about: move the smallest value, or move the largest value. And where should the moved tent go? Anywhere inside the range of the other tents. Then it is neither a new smallest nor a new largest, and the spread is just the spread of the other `n - 1` tents.

Let us check this with small cases by hand. In each case, we sort first, because then the smallest is at the start and the largest at the end.

**Example 1:** `1 5 6 100` → 5.

**Why this example?** It is the first sample, and it has an obvious outlier: 100 is far from the rest. Move it inside, and the rest `1 5 6` has spread 5. Moving the west tent instead leaves `5 6 100`, spread 95. The best is 5.

**Example 2:** `-1000 1 2 3 4` → 3.

**Why this example?** Here the outlier is in the west. Moving the east tent leaves `-1000 1 2 3`, spread 1003. Moving the west tent leaves `1 2 3 4`, spread 3. So we cannot always move the largest tent. We must try both ends.

**Example 3:** `1 1 9 9` → 8.

**Why this example?** There are 2 tents at each end. Moving 1 tent at position 1 leaves another tent at 1. Moving 1 tent at 9 leaves another at 9. Either way the spread stays 8. Our rule handles this by itself: after moving the smallest, the new smallest is the second value, which is again 1.

**Example 4:** `10 -10 0` → 10.

**Why this example?** Sorted, it is `-10 0 10`. Moving `-10` leaves `0 10`, spread 10. Moving `10` leaves `-10 0`, spread 10. A tie, and both give the same answer. Negative values work the same way as positive ones.

**Example 5:** `5` → 0, and `-5 10` → 0.

**Why this example?** With 1 tent the spread is 0 from the start. With 2 tents we move 1 onto the other, and the spread is 0. These cases have no "second smallest" or "second largest" in a useful sense, so we will answer them before any formula.

Here are the examples in 1 table, sorted, with both candidates.

| sorted tents | move the west tent | move the east tent | answer |
|---|---|---|---|
| `1 5 6 100` | 95 | 5 | 5 |
| `-1000 1 2 3 4` | 3 | 1003 | 3 |
| `1 1 9 9` | 8 | 8 | 8 |
| `-10 0 10` | 10 | 10 | 10 |
| `7 7 7` | 0 | 0 | 0 |

**The guess:** for `n ≤ 2` the answer is 0. For `n ≥ 3`, sort the values as `a[0] ≤ a[1] ≤ ... ≤ a[n-1]` and print the smaller of `a[n-1] - a[1]` (move the smallest) and `a[n-2] - a[0]` (move the largest).

As always in this chapter, a guess that fits examples is not yet a proof. We prove it below. But first, the trap the samples set.

**The tempting wrong turn.** In all 3 samples, the far-away tent is in the east: `100` in sample 1, `30` and `50` in sample 2, `1000` in sample 3. So a program that always moves the largest tent and prints `a[n-2] - a[0]` passes all 3 samples. **But this gives the wrong answer!** On `-1000 1 2 3 4` it prints 1003, while moving the west tent gives 3. The samples just happened to put every outlier on the same side. A min/max problem has 2 ends, and we must check both.

### Brute force

Try every possible change. For each tent `i`, try putting it on the position of every other tent `j`, and compute the spread. Also count "change nothing". Keep the smallest spread.

```
best = max(a) - min(a)
for i in 0 .. n-1:
    for j in 0 .. n-1, j != i:
        b = a with b[i] = a[j]
        best = min(best, max(b) - min(b))
answer best
```

Why are the positions of other tents enough as new places? Any position inside the range of the other tents is equally good, and the position of another tent is inside that range. A position outside it is never better. So this tries every useful choice. It costs `O(n^3)`: fine for 8 tents, far too slow for 2 · 10^5. We keep it for the stress test.

### Optimal

We prove the guess for `n ≥ 3`. Sort the values: `a[0] ≤ a[1] ≤ ... ≤ a[n-1]`.

**Proof, part 1: the answer is at least `min(a[n-1] - a[1], a[n-2] - a[0])`.** Take any plan that changes at most 1 value. Look at the values that were not changed. At least `n - 1` of them stay.

- If we changed nothing, the spread is `a[n-1] - a[0]`, which is at least both candidates.
- If we changed a value at a position other than `0` and `n-1` in the sorted order, then `a[0]` and `a[n-1]` both stay, and the spread is at least `a[n-1] - a[0]`.
- If we changed `a[0]`, the values `a[1]` and `a[n-1]` stay, so the spread is at least `a[n-1] - a[1]`.
- If we changed `a[n-1]`, the values `a[0]` and `a[n-2]` stay, so the spread is at least `a[n-2] - a[0]`.

In every case the spread is at least the smaller candidate. (If 2 tents share the smallest position, "changing `a[0]`" means changing 1 of them; the other is `a[1]`, which stays, so the argument still holds.)

**Proof, part 2: the smaller candidate can really be reached.** If `a[n-1] - a[1]` is smaller, change `a[0]` to `a[1]`. Now the smallest value is `a[1]` and the largest is `a[n-1]`, so the spread is exactly `a[n-1] - a[1]`. If `a[n-2] - a[0]` is smaller, change `a[n-1]` to `a[0]`; the spread is exactly `a[n-2] - a[0]`.

Let us test part 1 on `1 5 6 100` with each kind of change. Change nothing: spread 99. Change the `5` to anything: `1` and `100` stay, so at least 99. Change the `6`: again at least 99. Change the `1`: `5` and `100` stay, at least 95. Change the `100`: `1` and `6` stay, at least 5. The smallest of these lower limits is 5, and part 2 reaches it by moving 100 to 1.

Both parts together: for `n ≥ 3` the answer is exactly `min(a[n-1] - a[1], a[n-2] - a[0])`.

Why does the proof need `n ≥ 3`? For `n = 2`, part 2 still works: `a[1] - a[1] = 0`. But for `n = 1`, the index `a[1]` does not exist. In Python that is an `IndexError`; in C++ it reads memory that is not ours. So we answer `n ≤ 2` with 0 before using the formula. The proof is honest about its own limits: it talks about `a[1]` and `a[n-2]`, so it only works when those are real elements.

```
answer(a):
    if n <= 2: return 0
    sort a
    return min(a[n-1] - a[1], a[n-2] - a[0])     # in 64-bit integers
```

Sorting costs `O(n log n)`. That is fast enough, but we only need 4 values: the 2 smallest and the 2 largest. 1 pass that keeps them gives `O(n)`. Our C solution does that, as a small example of "find the few elements that decide the answer, and ignore the rest".

**Wrong turn 2: the differences in `int`.** A Java program that keeps the positions in an `int[]` and computes `a[n-1] - a[1]` in `int` passes every sample, because the sample values are small. **But this gives the wrong answer too!** Take `-2000000000 1000000000 2000000000`. The first candidate is `2000000000 - 1000000000 = 10^9`, fine. The second is `1000000000 - (-2000000000) = 3 · 10^9`, which is more than 2147483647. In `int` it wraps around to `-1294967296`. Now `Math.min` picks this negative number and prints it. The right answer is 10^9.

> **Note:** "Each value fits in `int`" does not mean "each difference fits in `int`". With values up to 2 · 10^9 in size, a difference reaches 4 · 10^9. Read the limits and ask: what is the largest number my program computes, not only reads?

**Wrong turn 3: forgetting `n = 1`.** A program that uses the formula for every `n` gives 0 for `n = 2` by luck: `a[1] - a[1]` and `a[0] - a[0]`. For `n = 1` it reads `a[1]`, which is not there. In Python, that is an `IndexError`, and the judge shows a runtime error. In C++ the program may print garbage, which shows up as WA.

**C++ details.** Read into `vector<long long>`, sort, and compute the 2 differences in `long long`. Writing `long long d = a[n-1] - a[1];` is only safe when the elements themselves are `long long`; if they were `int`, the subtraction would overflow in `int` before the result is stored. Read with `cin` after `ios::sync_with_stdio(false)`.

**Java details.** Use `long[]` and `Arrays.sort`. `Arrays.sort` on a primitive `long[]` is fast enough for 2 · 10^5 values. Read with a fast byte reader that understands the `-` sign. Print with a `StringBuilder`.

## Writing The Solution

A checklist from the statement, before typing:

- Do we answer `n ≤ 2` with 0 before touching `a[1]`?
- Do we compare both candidates, moving the west tent and moving the east tent?
- Are the values and the differences 64-bit (`long long`, `long`)?
- Do we sort each camp's own values, and reset between camps?

[[code-tabs]]

The Python, C++, Java and JavaScript versions sort and read off the 2 candidates. The C version keeps the 2 smallest and the 2 largest values in 1 pass, without sorting. In JavaScript, plain numbers are exact up to 2^53, so values of 4 · 10^9 need no `BigInt`.

## Testing / Reflection

Let us watch the code on sample 1: `1 5 6 100`, `7 7 7` and `-5 10`.

[[visual:gap-fix-dry-run]]

For `1 5 6 100`, moving the west tent leaves `5 6 100`, spread 95; moving the east tent leaves `1 5 6`, spread 5. The answer is 5. For `7 7 7`, both candidates are 0. For `-5 10`, `n = 2`, so the answer is 0 at once.

First, run the 3 samples. They pass for the "always move the east tent" program and for the `int` program, so we add hand tests:

- `-1000 1 2 3 4` → 3. The outlier is in the west.
- `-2000000000 1000000000 2000000000` → 1000000000. 1 candidate is 3 · 10^9 and does not fit in `int`.
- `-2000000000 -2000000000 2000000000 2000000000` → 4000000000. Here the answer itself does not fit in `int`.
- `5` → 0. `n = 1`.
- `1 1 9 9` → 8. 2 tents at each end.

Then the stress test: the brute force against our solution on many small camps, with positions from -10 to 10, and sometimes 1 tent at -2 · 10^9 or 2 · 10^9.

```
for i in $(seq 1 300); do
  echo "$i 20 tiny" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched for us. The "always move the east tent" program fails in round 1. The brute force is too slow for big camps, but it does not need to be clever: it tries every move, so it catches every wrong guess about which tent to move.

For time, the largest camp matters: 2 · 10^5 tents. Sorting them takes the C++ solution about 0.02 seconds and the Python solution under 0.1 seconds.

> **Note:** In min/max problems, find the few elements that decide the answer, and prove that the others do not matter. Then check both ends, and check the sizes of your differences.

**Time complexity:** O(n log n) per camp with sorting; O(n) with the 1-pass version.

**Space complexity:** O(n) for the values; O(1) extra in the 1-pass version.

Interesting observations:

- **Middle values never matter.** Moving a value that is neither the smallest nor the largest leaves the spread as it is.
- **The moved value disappears.** Put it inside the others, and the spread is the spread of the remaining `n - 1` values. So the problem is really "delete 1 value to make the spread smallest".
- **Only 4 values are needed.** The 2 smallest and the 2 largest decide everything.

Common mistakes:

- Always moving the largest value.
- Computing the differences in 32-bit `int`.
- Using `a[1]` when `n = 1`.
- Keeping 1 array for all camps and not clearing it, so tents of an earlier camp leak into the next one.
- Forgetting that changing nothing is allowed (it never wins for `n ≥ 3`, but the proof must cover it).

Related problems in this chapter: `two-smallest-cost` (another problem where the answer comes from the extremes, and the cheapest item is always part of it) and `sort-and-pair-heights` (sort first, then prove that neighbours in sorted order are the best choice).

Interview follow-ups:

- **What if we may change up to `k` values?** Then we delete `k` values from the ends: `i` from the west and `k - i` from the east, for each `i` from 0 to `k`. The answer is the smallest `a[n-1-(k-i)] - a[i]`. Sort once, then `O(k)` work. If `k ≥ n - 1`, the answer is 0.
- **What if the positions arrive one at a time and we cannot store them all?** Keep only the 2 smallest and the 2 largest values seen so far, as our C solution does. That is `O(1)` memory, and the same formula works at the end.
- **What if we must print which tent to move?** Print the index of the smallest value when `a[n-1] - a[1]` is the smaller candidate, else the index of the largest. With ties, either is correct, so the checker would have to accept both.

**The spread depends only on the 2 ends: move the westmost or the eastmost value inside the rest, compare both, answer `n ≤ 2` with 0, and keep the differences in 64 bits.**
