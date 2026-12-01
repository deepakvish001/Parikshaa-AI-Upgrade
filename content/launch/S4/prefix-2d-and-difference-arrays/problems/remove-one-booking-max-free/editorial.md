## Problem

**A hall has `D` days and `n` bookings; booking `k` covers the days `l` to `r`. A day is booked if at least 1 booking covers it. Cancel exactly 1 booking so that the most days stay booked, and print that number.**

```
Input:
8 3
1 3
2 5
7 8

Output:
6
```

Days 1 to 5 and 7 to 8 are booked, 7 days in all; day 6 never is. Cancelling booking `1 3` loses only day 1, because days 2 and 3 are still held by booking `2 5`. So `7 - 1 = 6` days stay booked. Cancelling `2 5` would lose days 4 and 5, and cancelling `7 8` would lose days 7 and 8.

## Understand The Problem

Let's not jump to code. The question sounds like "which booking is the smallest?", but it is not. Let's take the statement apart.

- **Days:** `1` to `D`. Nothing exists outside them.
- **Bookings:** `n` ranges `[l, r]`. They can overlap, touch, repeat, or sit far apart.
- **Booked day:** a day covered by **at least 1** booking. 2 bookings on the same day still make 1 booked day.
- **The move:** cancel **exactly 1** booking. Not 0, not 2.
- **The goal:** after the cancel, the number of booked days is as large as possible. **Print that number, not which booking.**

Here is Sample 1 as a table. The row `c` is the **coverage**: how many bookings hold the day.

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| booking 1 to 3 | x | x | x | | | | | |
| booking 2 to 5 | | x | x | x | x | | | |
| booking 7 to 8 | | | | | | | x | x |
| c (coverage) | 1 | 2 | 2 | 1 | 1 | 0 | 1 | 1 |

Now look at what a cancel does to 1 day. If `c = 2` or more, the day keeps at least 1 other booking, so it stays booked. If `c = 0`, the day was never booked, and it still is not. **Only a day with `c = 1` can be lost, and only if the cancelled booking is the 1 that holds it.**

> **Note:** In an interview, before you search for "the best booking to remove", ask what removing 1 booking changes. Here it changes only the days that booking holds alone. Turning "the best choice" into "the cost of each choice" is often the whole problem.

The shape of the solution, before we know it:

```
read D, n and the n bookings -> count coverage for every day -> find the cost of each booking -> print booked - smallest cost
```

### Questions about the input

- How many days? **From 1 to 10^6.**
- How many bookings? **From 1 to 5 · 10^4.**
- Can 2 bookings be the same range? **Yes.** Then neither of them holds any day alone.
- Can a booking be 1 day? **Yes,** `l = r` is allowed.
- Can a booking end on day `D`? **Yes,** `r = D`. Keep that in mind for the difference array.
- Can some days have no booking at all? **Yes.** Those days are never booked, before or after the cancel.

### Questions about the output

- What is printed? **1 number,** the most booked days after the cancel.
- Can it be 0? **Yes,** when `n = 1`: the only booking must go, and the hall is empty every day.
- How big can it be? **At most `D = 10^6`.** It fits in an `int` easily. Coverage is at most `n = 5 · 10^4`, which also fits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand first.

**Example 1:** Sample 1, bookings `1 3`, `2 5`, `7 8` over 8 days → `6`.

**Why this example?** The shortest booking, `7 8`, is **not** the best one to cancel. Booking `1 3` is longer, but 2 of its 3 days are shared with `2 5`, so it holds only 1 day alone. It also has a day, day 6, that no booking covers.

**Example 2:** Sample 2, bookings `2 4`, `2 4`, `5 6` over 6 days → `5`.

**Why this example?** 2 bookings are the same range. Cancelling 1 of them costs 0 days, because its twin still holds every day. Day 1 has coverage 0, so the answer is 5, not 6.

**Example 3:** Sample 3, the single booking `3 5` over 7 days → `0`.

**Why this example?** It is the smallest case of "exactly 1": with `n = 1` the only booking must go. Every day ends with coverage 0, and the answer is 0, not `D - 3 = 4`.

**Example 4:** bookings `1 4`, `3 9`, `9 10` over 10 days → `9`.

**Why this example?** Here the shortest booking, `9 10`, really is the best to cancel, but it does not cost its whole length of 2 days. Day 9 is shared with `3 9`, so it costs only day 10. A solution that subtracts the length prints 8.

Let's do Example 1 by hand, from day 1. First the coverage, day by day:

- Day 1: only `1 3` covers it. `c = 1`.
- Day 2: `1 3` and `2 5`. `c = 2`.
- Day 3: `1 3` and `2 5`. `c = 2`.
- Day 4: only `2 5`. `c = 1`.
- Day 5: only `2 5`. `c = 1`.
- Day 6: nobody. `c = 0`.
- Day 7: only `7 8`. `c = 1`.
- Day 8: only `7 8`. `c = 1`.

Booked days: all days with `c ≥ 1`, which is 7. Now the cost of each cancel, counting the days in its range with `c = 1`:

- Cancel `1 3`: days 1, 2, 3 have `c = 1, 2, 2`. Only day 1 is lost. Cost 1.
- Cancel `2 5`: days 2 to 5 have `c = 2, 2, 1, 1`. Days 4 and 5 are lost. Cost 2.
- Cancel `7 8`: days 7 and 8 have `c = 1, 1`. Both are lost. Cost 2.

The cheapest cancel costs 1, so `7 - 1 = 6` days stay booked.

Observations:

- **The answer is `booked` minus the cheapest cost.** Every cancel keeps all the booked days except the ones it held alone. So we want the booking with the fewest "alone" days.
- **The cost of a booking is the number of days in `[l, r]` with `c = 1`.** Inside its own range, a booking's day has `c ≥ 1` (the booking itself), so `c = 1` means "only this booking".
- **Coverage for all days is a range-update job.** Each booking adds 1 to every day of `[l, r]`. That is exactly a difference array: `d[l] += 1`, `d[r + 1] -= 1`, then 1 running sum.
- **Counting `c = 1` days in a range is a range-sum job.** Mark each day with 1 if `c = 1` and 0 otherwise; then a prefix sum over the marks answers "how many in `[l, r]`" in O(1).

**A wrong turn first.** "Cancelling a booking frees its days, so cancel the shortest one." On Example 1 the shortest is `7 8` with 2 days, and the code prints `7 - 2 = 5`. **But this gives the wrong answer!** The answer is 6. A cancel does not free a day that another booking still holds. Booking `1 3` is longer but shares 2 days, so it frees only 1. **Lesson: the cost of removing a range is not its length but the part of it that nothing else covers.**

**A second wrong turn.** Now the cost is right (the `c = 1` days), but the start is wrong: "after the cancel, `D` minus the lost days stay booked." On Example 1 that prints `8 - 1 = 7`. **But this gives the wrong answer!** Day 6 was never booked. It cannot "stay booked" after the cancel. On Example 3 the same slip prints `7 - 3 = 4` instead of 0. **Lesson: start from the days that are booked now, the days with `c ≥ 1`, not from all `D` days.**

**A third slip, in the difference array itself.** Writing `d[r] -= 1` instead of `d[r + 1] -= 1` makes every booking stop 1 day early. On Example 1 the coverage becomes `1, 2, 1, 1, 0, 0, 1, 0`: day 3 seems held by 1 booking, days 5 and 8 seem empty, and the code prints 4. **Lesson: the "stop" mark goes on the first day after the range. Check it on a booking of 1 day: `l = r` must give coverage 1 on that day.**

### Brute force

The plain way follows the rule: try every booking as the one to cancel, and count.

```
best = 0
for each booking k to cancel:
    clear d
    for each booking j != k: d[l_j] += 1, d[r_j + 1] -= 1
    walk the days, count the days with running sum > 0
    best = max(best, that count)
print best
```

It is clearly correct: it tries all `n` choices and counts each one exactly. Even this brute force already uses a difference array to count the coverage. Without it, marking the days of each booking one at a time would cost up to `n · D` per choice.

How slow is it? Each of the `n` choices clears `D + 2` slots, writes `2(n - 1)` marks and walks `D` days: about `n · (n + D)` steps in all. With `n = 5 · 10^4` and `D = 10^6` that is about `5 · 10^10` steps. The C++ version runs for more than 20 seconds against a 1 second limit on our large tests. It is a fine checker for small tests.

Where is the waste? Every choice rebuilds almost the same coverage. Cancelling 1 booking only lowers the coverage by 1 on its own range. The coverage of all `n` bookings, built once, already holds everything we need.

### Optimal

Build the coverage once, then price every booking in O(1).

**Step 1: the coverage.** Make `d` of size `D + 2`, all 0. For each booking:

```
d[l]     += 1     one more booking from day l
d[r + 1] -= 1     one less after day r
```

The size is `D + 2` because days go from 1 to `D` and a booking with `r = D` writes `d[D + 1]`.

**Step 2: 1 pass over the days.** Keep the running sum `c[day] = c[day - 1] + d[day]`. In the same loop:

- if `c[day] > 0`, count the day in `booked`;
- build `one[day] = one[day - 1] + (1 if c[day] == 1 else 0)`, the number of days from 1 to `day` that are held by exactly 1 booking.

Here are the 2 layers of this chapter again. The running sum of `d` is layer 1: it turns marks into the coverage. The running count `one` is layer 2: a prefix sum over the "is `c` equal to 1?" marks.

**Step 3: the cost of each booking.**

```
lost(l, r) = one[r] - one[l - 1]
```

**Step 4: the answer.**

```
answer = booked - (smallest lost over all bookings)
```

Let's walk Example 1:

| day | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| d[day] | - | 1 | 1 | 0 | -1 | 0 | -1 | 1 | 0 | -1 |
| c[day] | 0 | 1 | 2 | 2 | 1 | 1 | 0 | 1 | 1 | - |
| c == 1? | - | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 1 | - |
| one[day] | 0 | 1 | 1 | 1 | 2 | 3 | 3 | 4 | 5 | - |

`booked = 7`, the days with `c > 0`. Then:

- `1 3`: `one[3] - one[0] = 1 - 0 = 1`.
- `2 5`: `one[5] - one[1] = 3 - 1 = 2`.
- `7 8`: `one[8] - one[6] = 5 - 3 = 2`.

The smallest cost is 1, so the answer is `7 - 1 = 6`. It matches the hand run. Notice that `d[9] = -1` is written by booking `7 8` but never read, because the loop stops at day 8.

And Example 4, bookings `1 4`, `3 9`, `9 10` over 10 days. The coverage is `1, 1, 2, 2, 1, 1, 1, 1, 2, 1`, so all 10 days are booked. The days with `c = 1` are 1, 2, 5, 6, 7, 8 and 10, so `one = 1, 2, 2, 2, 3, 4, 5, 6, 6, 7`. Booking `1 4` costs `one[4] - one[0] = 2`, booking `3 9` costs `one[9] - one[2] = 6 - 2 = 4`, and booking `9 10` costs `one[10] - one[8] = 7 - 6 = 1`. The answer is `10 - 1 = 9`.

Examples 2 and 3 test the 2 ends of the cost. In Example 2, bookings `2 4`, `2 4`, `5 6` over 6 days, the coverage is `0, 2, 2, 2, 1, 1`. Days 2 to 6 are booked, so `booked = 5`, and the days with `c = 1` are only 5 and 6, so `one = 0, 0, 0, 0, 1, 2`. Each copy of `2 4` costs `one[4] - one[1] = 0 - 0 = 0`: its twin holds every one of its days. Booking `5 6` costs `one[6] - one[4] = 2`. The smallest cost is 0, and the answer is `5 - 0 = 5`. Day 1, with coverage 0, never enters the count. In Example 3, the single booking `3 5` over 7 days gives the coverage `0, 0, 1, 1, 1, 0, 0`, so `booked = 3` and `one` ends at 3. The only booking costs `one[5] - one[2] = 3 - 0 = 3`, and the answer is `3 - 3 = 0`. No special case for `n = 1` is needed: a booking that is alone everywhere costs all of its days, and those are all the booked days.

**Why is it correct?** Fix the cancelled booking `k = [l, r]`. A day outside `[l, r]` keeps its coverage, so it is booked after the cancel exactly when it was booked before. A day inside `[l, r]` loses 1 from its coverage: it stays booked if `c ≥ 2`, and it is lost if `c = 1` (it cannot be 0, because booking `k` covers it). So after cancelling `k`, the booked days are `booked` minus the days in `[l, r]` with `c = 1`, and `one[r] - one[l - 1]` counts exactly those days. Taking the smallest cost over all `k` gives the largest result.

**A picture that helps.** Draw the coverage as a skyline: day `d` is a column of height `c[d]`. Cancelling a booking removes 1 layer from the columns of its range. Columns of height 2 or more are still standing; only columns of height exactly 1 fall to the ground. The `one` array counts, from the left, how many columns have height exactly 1, so `one[r] - one[l - 1]` counts the columns that would fall.

> **Note:** The same idea answers many "remove 1 interval" questions. Build the coverage once, mark the days with the exact coverage that matters (here 1), take a prefix sum of the marks, and price every interval with 1 subtraction. For "remove 2 intervals" it needs more care, because 2 intervals can share a day of coverage 2.

**C++.**

```cpp
vector<int> d(D + 2, 0);
for (int k = 0; k < n; k++) {
    d[L[k]] += 1;
    d[R[k] + 1] -= 1;
}
vector<int> c(D + 1, 0), one(D + 1, 0);
int booked = 0;
for (int day = 1; day <= D; day++) {
    c[day] = c[day - 1] + d[day];
    if (c[day] > 0) booked++;
    one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);
}
int least = D + 1;
for (int k = 0; k < n; k++)
    least = std::min(least, one[R[k]] - one[L[k] - 1]);
// answer: booked - least
```

Everything fits in `int`: coverage is at most `5 · 10^4`, and `booked` and `one` are at most `10^6`. We start `least` at `D + 1`, larger than any cost, so the first booking always replaces it.

**Java.**

```java
int[] d = new int[D + 2];
for (int k = 0; k < n; k++) {
    d[L[k]] += 1;
    d[R[k] + 1] -= 1;
}
int[] c = new int[D + 1], one = new int[D + 1];
int booked = 0;
for (int day = 1; day <= D; day++) {
    c[day] = c[day - 1] + d[day];
    if (c[day] > 0) booked++;
    one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);
}
int least = D + 1;
for (int k = 0; k < n; k++)
    least = Math.min(least, one[R[k]] - one[L[k] - 1]);
// answer: booked - least
```

The bookings must be stored (in `L` and `R`), because we need them twice: once to write the marks, once to price them after the coverage is complete. We cannot price a booking while reading it, because later bookings can still change the coverage of its days.

**Complexity boxes.** The brute force is O(n · (n + D)). Sorting the bookings gives an O(n log n) sweep, which also works, but the days are small enough (`10^6`) to use them as array indexes directly. O(n + D) means 1 pass over the bookings and 1 pass over the days, and we cannot avoid reading all the bookings.

## Writing The Solution

If the coverage table and the cost formula are clear, the code is short. Sanity checks first:

- Is `d` of size `D + 2`, so `d[r + 1]` is safe when `r = D`?
- Is the stop mark on `d[r + 1]`, not `d[r]`?
- Does `booked` count the days with `c > 0`, not all `D` days?
- Is `one[0] = 0`, and the cost `one[r] - one[l - 1]`, with `l - 1`, not `l`?
- Are the bookings priced only after the coverage of **all** of them is built?
- Does `least` start above every possible cost, and does `n = 1` give 0?

**About the input size.** The largest tests have `5 · 10^4` bookings with 7-digit days, about 700 KB of input, and `D = 10^6` days to walk. The walk is cheap in any language: 3 simple statements per day. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class. The output is 1 number, so printing costs nothing.

**Memory.** `d`, `c` and `one` are 3 arrays of about `10^6` integers each, 12 MB in `int`, well under 256 MB. The `c` array can be a single running variable, as the C version does, because each `c[day]` is used only in its own step.

**Test it against the brute force.** A small script that makes random inputs with `D` up to 15 and `n` up to 6, runs both programs and stops at the first difference finds the "whole length" slip and the `d[r]` slip at once. To catch "start from `D`" it needs inputs with uncovered days, so give some bookings a narrow range on purpose. To catch a broken `n = 1`, include it; random tests with `n ≥ 2` never show it.

**What the wrong answers look like on big tests.** On a season of `10^6` days with all `5 · 10^4` bookings packed into the first `10^4` days, the true answer is about `10^4`, because the other days are never booked. A solution that starts from `D` prints about `10^6`, a number that looks fine until you compare it with the input. On a test where every range appears twice, every booking costs 0 and the answer is simply `booked`; a solution that subtracts the shortest length prints less, by that length. These are the kinds of tests our hidden groups `anti` and `random_large` hold, so each slip shows up as a wrong answer, not a lucky pass.

[[code-tabs]]

The C++ and Java code match step by step: read and store the bookings while writing their marks, walk the days once to get `c`, `booked` and `one`, then price every booking with 1 subtraction and print `booked - least`. The C and JavaScript versions keep the coverage in 1 running variable instead of an array.

## Testing / Reflection

Let's run the code on Sample 1. We watch the walk over the 8 days build the coverage, the booked count and the `one` array, and then each booking priced with 1 subtraction.

[[visual:hall-cancel-dry-run]]

The coverage is `1, 2, 2, 1, 1, 0, 1, 1`, so 7 days are booked, and `one` ends at 5. The 3 bookings cost 1, 2 and 2, and the program prints `7 - 1 = 6`.

**Time complexity:** O(n) to write the marks, O(D) for the walk over the days, O(n) to price the bookings, so O(n + D) in all. For `n = 5 · 10^4` and `D = 10^6` that is about `1.1 · 10^6` simple steps, against about `5 · 10^10` for the brute force.

**Space complexity:** O(n + D): the 2 arrays of bookings and the arrays over the days.

Interesting observations:

- **Removing 1 thing often has a local cost.** Only the days held alone by the cancelled booking change. Find that local cost and the global search becomes a minimum over `n` numbers.
- **Coverage exactly 1 is the key mark.** Not "covered" (`c ≥ 1`) and not "free" (`c = 0`), but "covered by only 1". Choosing which days to mark is the real step.
- **A prefix sum works on any 0/1 mark.** Once each day is marked, "how many marked days in `[l, r]`" is 1 subtraction, the same as a range sum.
- **The shortest booking is a trap.** Length and cost differ whenever bookings overlap; Example 1 shows the shortest is not even the cheapest.
- **Uncovered days are outside the game.** They are free before and after the cancel, so they never enter the answer.

How we tested it:

- The brute force, trying every cancel, checked every small test.
- Overlapping bookings where the shortest is not the cheapest catch subtracting `r - l + 1`.
- Bookings packed into a few days of a long season catch starting from `D`.
- Bookings of 1 day and bookings that end on day `D` catch `d[r]` instead of `d[r + 1]`, and the size of `d`.
- Equal bookings and nested bookings check a cost of 0; `n = 1` checks the answer 0.
- `5 · 10^4` bookings over `10^6` days catch the O(n · (n + D)) recount.

Common mistakes:

- Subtracting the length of the shortest booking instead of its days held alone.
- Starting from `D` instead of the days with coverage at least 1.
- Writing the stop mark on `d[r]`, or making `d` of size `D + 1`.
- Pricing a booking before all the bookings are in the coverage.
- Using `one[l]` instead of `one[l - 1]`, which drops day `l` from the cost.

Related problems in this chapter: `meeting-room-peak` (coverage with a difference array, then its maximum), `festival-lights-on` (coverage, then the days with coverage at least 1), and `covered-by-exactly-k-carpets` (the same "coverage equal to a number" mark, in 2D).

Interview follow-ups:

- **Which booking should be cancelled?** Keep the index `k` along with `least`. With ties, the statement must say which one to print, for example the smallest index.
- **What if the days go up to `10^9`?** An array over the days is too big. Sort the 2n endpoints, compress them, and run the same coverage and `one` counts over the gaps between them, weighting each gap by its length.
- **What if exactly 2 bookings must be cancelled?** The cost is no longer a sum of 2 single costs: a day with coverage 2 held by exactly those 2 bookings is also lost. You need to count, for each pair, the days they hold together, which takes a smarter structure.
- **What if each booked day earns a different rent `w[day]`?** Replace the 0/1 marks with `w[day]` on days with `c = 1`, and count `booked` as the sum of `w` on days with `c ≥ 1`. The same 2 prefix steps work.
- **What if the panchayat can cancel any number of bookings but wants to keep all booked days?** Then a booking can go only if it holds no day alone, and removing it can change the costs of the others. It becomes a greedy set-cover style question, not 1 formula.

**Revision card:** `d[l] += 1`, `d[r + 1] -= 1` (size `D + 2`); 1 pass: `c[day]`, `booked` (days with `c > 0`), `one[day]` (prefix count of `c == 1`); cost of `[l, r]` is `one[r] - one[l - 1]`; answer `booked` minus the smallest cost; O(n + D).

**When you must remove 1 range, price each range by what only it covers: count the coverage once, mark the days covered exactly once, and let a prefix sum do the rest.**
