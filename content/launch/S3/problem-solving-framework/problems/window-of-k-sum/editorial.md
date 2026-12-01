## Problem

**Given `n` values (each up to 2·10^9 in size, positive or negative) and a length `k`, print the largest sum of `k` consecutive values and the first position where a run with that sum starts.**

```
Input:
8 3
2 -1 5 -3 6 -2 4 0

Output:
8 3
```

The runs of 3 days start at days 1 to 6 and add up to 6, 1, 8, 1, 8 and 2. The largest total is 8. It appears twice, starting at day 3 and at day 5, and we report the earlier one, day 3.

## Understand The Problem

This is the last problem of the chapter, so let's use all 4 steps with care: understand, plan, code, check. Step 1: no code. We restate the task and read every limit.

**Restate it.** Number the days from 1. A **window** is a block of `k` days in a row, starting at some day `l` with `1 ≤ l ≤ n - k + 1`. There are exactly `n - k + 1` windows. We need the largest window sum, and among the windows with that sum, the smallest `l`.

Let's count the windows in the sample to be sure. With `n = 8` and `k = 3` there are 8 - 3 + 1 = 6 windows: days 1 to 3, 2 to 4, 3 to 5, 4 to 6, 5 to 7 and 6 to 8. The last window starts at day 6 and ends exactly at day 8. A loop that runs only `n - k` times would skip it, and on another input the best window could be exactly that last one. Our output-edge tests include such a case.

Each part of that restatement hides a decision:

- "exactly `k` days": not "at most `k`". A shorter run is not allowed, even if it has a bigger sum.
- "the largest sum": it may be **negative**. If every day is negative, the answer is the least bad window, not 0.
- "the smallest `l`": ties are broken towards the left.

> **Note:** Write the tie rule into your restatement now. In code it becomes 1 character: `>` keeps the first window with the best sum, `>=` keeps the last. Deciding it in step 1 saves a wrong answer in step 4.

### Questions about the input

- How many days? **`1 ≤ k ≤ n ≤ 200000`.** So `k = n` (only 1 window) and `k = 1` (every single day is a window) are both allowed.
- How big is a value? **`-2·10^9 ≤ value ≤ 2·10^9`.** 1 value fits in an `int`, whose limit is 2147483647. But the sum of just 2 values of 2·10^9 is 4·10^9, which does not. The largest possible window sum is 200000 · 2·10^9 = 4·10^14 in size. That needs `long long` in C++ and `long` in Java. Both go up to about 9.22·10^18, so there is plenty of room.
- Negative values? **Yes.** Every window sum can be negative.

### Questions about the output

- What is printed? **2 numbers:** the best sum and the day its earliest window starts.
- Can the sum be negative? **Yes**, and then it must be printed as negative.

Now the task is clear. Let's plan.

## Coming Up With The Solution

Step 2: examples, edge cases, a brute force, and an observation to make it fast.

**Example 1:** `2 -1 5 -3 6 -2 4 0` with `k = 3` → `8 3`.

**Why this example?** It has a tie for the best sum (at days 3 and 5). It checks that we keep the **first** window, so a `>=` would print day 5 and fail.

**Example 2:** `-5 -1 -3 -8` with `k = 2` → `-4 2`.

**Why this example?** Every value is negative, so every window sum is negative too: -6, -4 and -11. The answer is -4, not 0. A program that starts its "best so far" at 0 prints `0 1` here.

**Example 3:** `2000000000 2000000000 -2000000000` with `k = 2` → `4000000000 1`.

**Why this example?** The first window adds up to 4000000000, more than 2147483647. Every value fits in an `int`, but their sum does not.

**Edge cases from the limits:**

- `n = k = 1`: 1 window, 1 value: the answer is that value and day 1.
- `k = 1`: the largest single value, at its first position.
- `k = n`: only 1 window, the whole list, starting at day 1.
- All values equal: every window ties, so the start must be 1.
- Sums below -2147483648, like 2 values of -2·10^9.

### Brute force

The brute force is the definition: for every start `l`, add up the `k` values from `l`, and keep the best.

```
best = none
for l from 1 to n - k + 1:
    s = a[l] + a[l + 1] + ... + a[l + k - 1]
    if best is none or s > best:
        best = s, start = l
print best, start
```

It is surely correct. How fast is it? There are `n - k + 1` windows, and each costs `k` additions, so the work is `(n - k + 1) · k`. That is small when `k` is tiny or close to `n`, but it is largest when `k` is about `n / 2`. For `n = 200000` and `k = 100000` it is about 100000 · 100000 = 10^10 additions. That is roughly 10 seconds or more, far past a limit of 1 second. We keep it as a checker for small tests.

Let's put numbers on that for `n = 200000`. With `k = 1` there are 200000 windows of 1 value: 200000 additions, instant. With `k = 200000` there is 1 window of 200000 values: again 200000 additions. With `k = 100000` there are 100001 windows of 100000 values each: about 10^10 additions. The same program is instant for 2 inputs and hopeless for the 3rd. A test set that only tries tiny and full windows would never notice.

> **Note:** When you estimate a brute force, try the worst value of every parameter, not just the largest. Here the largest `k` is cheap (1 window), and the middle `k` is the expensive one.

### Optimal

Let's look at what changes between 2 neighbouring windows. Take Example 1 with `k = 3`:

```
window at day 1: 2 + (-1) + 5          = 6
window at day 2:     (-1) + 5 + (-3)   = 1
```

The 2 windows share 2 values, `-1` and `5`. Moving 1 day to the right, 1 value leaves on the left (the 2) and 1 value enters on the right (the -3).

**Observation: the next window sum is the old sum, minus the value that leaves, plus the value that enters.** In 0-based positions, when the window's right end moves to position `i`, the value `a[i - k]` leaves and `a[i]` enters:

```
s = s - a[i - k] + a[i]
```

Check it: 6 - 2 + (-3) = 1. It matches.

So we add up the first window once, in `k` steps, and then every other window costs 1 subtraction and 1 addition. The whole job is O(n). This is called a **sliding window**: the window slides along the array and we update its sum instead of recomputing it.

```
s = a[0] + a[1] + ... + a[k - 1]
best = s, start = 1
for i from k to n - 1:
    s = s + a[i] - a[i - k]
    if s > best:
        best = s, start = i - k + 2
print best, start
```

Where does `i - k + 2` come from? The window that ends at 0-based position `i` starts at 0-based position `i - k + 1`. Days are numbered from 1, so we add 1 more: `i - k + 2`. For the first slide, `i = k`, the start is day 2, which is right.

**Why is this correct?** We keep 1 promise: after handling the window that ends at `i`, `s` is that window's sum, and `best`, `start` describe the best window so far, the earliest one among ties. It is true after the first window. Each slide makes `s` the next window's exact sum, by the observation. And `best` changes only when `s` is strictly larger, so on a tie the earlier start stays. After the last window, the promise covers all windows.

Let's run Example 1 with the formula `s = s - a[i - k] + a[i]`. First window: 2 - 1 + 5 = 6, best 6 at day 1. Next: 6 - 2 + (-3) = 1. Next: 1 - (-1) + 6 = 8, a new best at day 3. Next: 8 - 5 + (-2) = 1. Next: 1 - (-3) + 4 = 8, a tie, not strictly larger, so day 3 stays. Last: 8 - 6 + 0 = 2. The answer is `8 3`.

There is a second O(n) road that is worth knowing: **prefix sums**. Let `p[0] = 0` and `p[j] = a[0] + ... + a[j - 1]`. Then the window starting at 0-based position `l` has sum `p[l + k] - p[l]`. Build `p` in 1 pass, then check all `n - k + 1` windows with 1 subtraction each. It is just as fast and needs 1 more array. The sliding window is the same idea with the prefix array folded into 1 running variable. Prefix sums win when you must answer many different window questions on the same array; for 1 fixed `k`, the sliding window is shorter.

Now the wrong turns.

**Wrong turn 1: the brute force in C++.** "C++ is fast" is not enough for 10^10 steps. The numbers it would print are right; it just never gets to print them in time. On our machine the C++ brute force took about 3.3 seconds on a test with `n = 200000` and `k = 100000`, against a limit of 1 second. The verdict is Time Limit Exceeded.

**Wrong turn 2: `int` sums.** Every value fits in an `int`, so `int s` looks fine. It is a trap for sums, though. On Example 3, the first window is 2000000000 + 2000000000 = 4000000000, which wraps in Java to -294967296. The next window computes `a[2] - a[0] = -4000000000`, which also wraps, to +294967296, so `s` becomes 0. That 0 looks better than -294967296, and the program prints `0 2` instead of `4000000000 1`. In C++, signed `int` overflow is undefined behaviour, which is worse. The fix: `long long` in C++ and `long` in Java for `s` and `best`. In C++ the subtraction `a[i] - a[i - k]` must also happen in `long long`, so keep the array in `long long` too.

**Wrong turn 3: `best = 0`.** Starting the best at 0 is a habit from problems where sums are never negative. **But this gives the wrong answer!** On Example 2 every window sum is negative, no window ever beats 0, and the program prints `0 1`, a sum that no window has. The fix is to start `best` at the first window's sum, which is always a real answer. Starting at `LLONG_MIN` also works, but then the first window must be compared like all the others.

> **Note:** "Start best at the first real candidate" is a safe habit for every maximum. It cannot be beaten by a value that does not exist in the input, and it never needs a special sentinel.

**C++.** `vector<long long> a(n)`, `long long s, best`, and the fast I/O lines. The loop is 5 lines.

**Java.** `long[] a`, `long s, best`, read with `BufferedReader` and `StringTokenizer`. `Long.parseLong` reads each value.

**Python.** `sum(a[:k])` for the first window, then the same loop. Integers have no size limit, so wrong turn 2 cannot happen.

**JavaScript.** The largest sum in size is 4·10^14, below 2^53 (about 9·10^15), so plain numbers are exact. No `BigInt` is needed.

## Writing The Solution

Step 3 is the code. Checks before typing:

- Are `s` and `best` 64-bit (`long long`, `long`), and is the subtraction done in 64 bits?
- Does `best` start at the first window's sum, not at 0?
- Does the loop run `i` from `k` to `n - 1`, removing `a[i - k]` and adding `a[i]`?
- Is the update `s > best` (strict), so ties keep the earlier start?
- Is the start printed as a day number from 1: `i - k + 2`?

[[code-tabs]]

The 3 references are the same 8 lines. The only differences are the type names and how the input is read.

## Testing / Reflection

Step 4 is the check. Let's watch the window slide over Example 1.

[[visual:window-dry-run]]

The first window, days 1 to 3, adds up to 6, and it is the best so far. Sliding to days 2 to 4 drops 2 and adds -3: 1. Sliding to days 3 to 5 drops -1 and adds 6: 8, a new best from day 3. Days 4 to 6 drop 5 and add -2: 1. Days 5 to 7 drop -3 and add 4: 8, only a tie, so the best stays at day 3. Days 6 to 8 drop 6 and add 0: 2. The output is `8 3`.

The edge cases from step 2, by hand:

- `3 -1 3 2 3` with `k = 1`: the windows are the single values; the largest is 3, first at day 1: `3 1`.
- `-1 -2 -3 -4 -5` with `k = 5`: only 1 window: `-15 1`.
- `0 0 0 0 0 0` with `k = 2`: every window is 0: `0 1`. A `>=` update would print `0 5`.
- `-9 -9 -1 -1 -1 -9` with `k = 3`: the best window is days 3 to 5: `-3 3`. With `best = 0` it would print `0 1`.
- `1 2 3 -100 3 2 1` with `k = 3`: windows 6, -95, -94, -95, 6: `6 1`, not `6 5`.

A 1-minute check before the stress test: run the 3 samples. Example 1 catches `>=`, Example 2 catches `best = 0`, and Example 3 catches `int`. Then make 1 big file with `n = 200000` and `k = 100000` and time your program: if it takes more than a moment, a hidden O(n · k) loop is still in there.

### A tiny stress test

```
for t in $(seq 1 500); do
  echo "$t 9 3 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

With 9 values from -5 to 5, ties between windows happen all the time, and all-negative windows appear too. The brute force recomputes every window from scratch and shares no code with the sliding update, so an off-by-one in `a[i - k]` or in `i - k + 2` shows up within a few rounds. Change `3` to `1` and to `9` to test the 2 extreme values of `k`.

> **Note:** Stress-test the extreme parameters on purpose. `k = 1` and `k = n` are where window code most often reads 1 position too far.

**Time complexity:** O(n): `k` additions for the first window, then 2 operations per slide.

**Space complexity:** O(n) for the values. (With a queue of the last `k` values it could be O(k), but the array is simpler.)

Interesting observations:

- **Neighbouring windows share almost everything.** Spotting the shared part turned O(n · k) into O(n).
- **The start value of a maximum is a real decision.** The first window is always a valid answer; 0 is not.
- **Ties are part of the answer.** 1 character, `>` against `>=`, decides which start is printed.

How we tested it:

- The brute force checked every sample, edge and small random test.
- A test with `n = 200000` and `k = 100000` catches the O(n · k) loop.
- Values near 2·10^9 make even 2-value sums overflow an `int`.
- All-negative values catch `best = 0`.
- Equal values make every window tie and check the earliest start.

Common mistakes:

- `int` sums, or an `int` subtraction `a[i] - a[i - k]` inside a `long long` sum.
- `best = 0` as the start value.
- `>=` in the update, which reports the last best window.
- Printing a 0-based start, or the end of the window instead of its start.

Related problems in this chapter: `second-best-score` (another 1-pass maximum where the start value is a trap) and `mirror-string-fix` (another pair of positions that move together).

Interview follow-ups:

- **What if the window length may be anything from 1 to `k`?** Then a sliding window of fixed size is not enough; use prefix sums and, for each end, the smallest prefix among the last `k` positions, kept with a monotonic deque. O(n).
- **What if we need the largest sum of any length, with no limit?** That is the classic best-subarray problem: keep the best sum ending at each position, either extending the previous run or starting fresh. O(n).
- **What if the values arrive as a stream and memory is limited to O(k)?** Keep the last `k` values in a circular buffer of size `k`; `a[i - k]` is the slot you are about to overwrite.

**Revision card:** add up the first window, then `s += a[i] - a[i - k]` for each next window; keep `best` in `long long` / `long`, start it at the first window, and update only on a strictly larger sum, with start `i - k + 2`. O(n).

**Neighbouring windows share all but 2 values: update the sum, never recompute it, and let the first window be the first best.**
