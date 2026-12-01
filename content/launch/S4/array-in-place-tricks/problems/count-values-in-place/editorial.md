## Problem

**Given `n` log entries, each a ward number from `1` to `n`, print for every ward `1..n` how many entries name it: 1 line of `n` counts.**

```
Input:
5
2 3 2 5 1

Output:
1 2 1 0 1
```

Ward 2 appears 2 times (trips 1 and 3). Wards 1, 3 and 5 appear 1 time each. Ward 4 never appears, so its count is 0, and it is still printed.

## Understand The Problem

Let's not jump to code. Counting how often each value appears is something you met long ago: make an array `cnt` of size `n + 1`, add 1 for each entry, print. That solution is correct, O(n), and accepted here. So why is this problem in the chapter on in-place tricks?

Because of the follow-up an interviewer asks next: **"Now count without the extra array. Use O(1) extra space; you may change the input array."** That is a real skill: the input already has `n` cells, and there are exactly `n` wards. If each ward could use 1 cell of the input as its counter, we would need nothing else. The trouble is that those cells are not empty. They hold log entries we still have to read.

**Is saving 1 array ever worth it?** On a laptop with `10^5` entries, no: the count array is a few hundred kilobytes. But the same question shows up where memory is tight: a log of `10^9` sensor readings that barely fits in memory, a small device that keeps the last day of entries, or a function that must not allocate at all. There, doubling the memory is not an option, and "reuse the input as the counter" is the standard answer. The interview asks for it on a small array because the idea is the same at any size.

Here is Sample 1 with positions and the cell each ward would own:

| position i (0-based) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| log entry a[i] | 2 | 3 | 2 | 5 | 1 |
| ward that owns cell i | 1 | 2 | 3 | 4 | 5 |
| count of that ward | 1 | 2 | 1 | 0 | 1 |

The idea of "the value names a cell" is the **index as hash** idea from the lesson: ward `v` lives in cell `v - 1`. The whole problem is how to store a count in that cell without destroying the log entry already sitting there.

> **Note:** The judge cannot measure a few hundred kilobytes of extra memory, so a solution with a separate count array is accepted. Write that first if you are short of time. The in-place version is the point of this problem, because in an interview the count array is the very thing you will be asked to remove.

The shape of the solution, before we know it:

```
read n and a[0..n-1] -> turn each cell into "its own entry + its ward's count" -> read the counts back -> print 1 line
```

### Questions about the input

- How many entries? **From 1 to 10^5.** And the number of wards is the same `n`.
- What values can an entry have? **From 1 to `n`.** Never 0, never more than `n`.
- Can the same ward appear many times? **Yes,** even all `n` times.
- Can a ward be missing? **Yes.** If some ward appears 2 times, some other ward must be missing, because there are only `n` entries.

### Questions about the output

- What is printed? **`n` counts on 1 line, ward 1 first.** Zeros are printed too.
- How big can a count be? **Up to `n`,** when every trip goes to 1 ward. The counts always add up to `n`.
- How big do the numbers in the cells get? Each trip adds something to 1 cell. With the trick below a cell can reach about `n + n · n`, about `10^10` for `n = 10^5`. **That does not fit in a 32-bit `int`.** We will come back to it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few logs by hand.

**Example 1:** Sample 1, `2 3 2 5 1` → `1 2 1 0 1`.

**Why this example?** It has a repeated ward (2), a missing ward (4), and an entry equal to `n` (the 5 at position 3). The entry equal to `n` sits in the cell of ward 4, whose count is 0. That is exactly where a careless count formula reports 1 instead of 0.

**Example 2:** `4 4 4 4` → `0 0 0 4`.

**Why this example?** Every trip goes to the last ward. Its cell gets all `n` additions, which is the largest possible count, and 3 wards print 0. It also shows that once cell 3 has been changed, reading position 3 as a log entry needs care.

**Example 3:** `1 2 3 4 5 6` → `1 1 1 1 1 1`.

**Why this example?** Every ward appears once, the most even log there is. Each trip lands on its own position, so the cell a trip adds to is the cell we are reading.

**Example 4:** `2 1 4 3` → `1 1 1 1`.

**Why this example?** It is also "every ward once", but each trip points to a different cell, and positions 1 and 3 are read after a trip has already added to them. Any method that cannot read an entry from a changed cell breaks here, even though the answer is all ones.

Let's start from position 0 and count Example 1 with a separate array `cnt`:

- Position 0: ward 2, so `cnt[2] = 1`.
- Position 1: ward 3, so `cnt[3] = 1`.
- Position 2: ward 2, so `cnt[2] = 2`.
- Position 3: ward 5, so `cnt[5] = 1`.
- Position 4: ward 1, so `cnt[1] = 1`.

Print `cnt[1..5]`: `1 2 1 0 1`.

Observations:

- **Every entry is between 1 and `n`.** So ward `v` can own cell `v - 1`, and every ward has exactly 1 cell.
- **We read each entry exactly once,** at its own position, in order.
- **A cell may receive additions before its own entry is read.** In Example 1, cell 1 holds the entry 3, but trip 1 (ward 2) adds to cell 1 before we reach position 1.
- **So every cell must keep its original entry readable, and also hold a count.** That is 2 numbers in 1 cell.

**A wrong turn first.** "Let cell `v - 1` count ward `v` by adding 1 for each trip." Try it on Example 1. Position 0 has ward 2, so cell 1 goes from 3 to 4. Position 1 now reads 4 and thinks trip 2 went to ward 4. **But this gives the wrong answer!** Trip 2 went to ward 3. An addition of 1 mixes with the entry itself: 3 plus 1 trip looks exactly like the entry 4. **Lesson: the step you add must be bigger than any entry, so the entry and the count cannot be confused.**

**A second wrong turn.** The lesson showed sign marking: make `a[v - 1]` negative to say "ward `v` was seen", and read entries with `abs`. That keeps the entries readable, but a sign holds only 1 bit. It can say "ward 2 appeared", not "ward 2 appeared 2 times". On Example 1 it would report `1 1 1 0 1`. **Lesson: a sign stores yes or no; to store a number you need an offset that can be added many times.**

### Brute force

First, the honest solution with extra space, because it is correct and accepted:

```
cnt = array of n + 1 zeros
for each entry x: cnt[x] += 1
print cnt[1..n]
```

It is O(n) time and O(n) extra space. In the interview version, `cnt` is what we must remove.

Now the genuinely slow idea, the one people reach for when told "no extra array": for every ward, walk the whole log and count its entries.

```
for v = 1 .. n:
    count = 0
    for i = 0 .. n-1:
        if a[i] == v: count += 1
    print count
```

It uses O(1) extra space and it is clearly correct. But it walks `n` entries for each of `n` wards: `n^2 = 10^10` comparisons for `n = 10^5`. In C++ that takes about 6 seconds against a 1 second limit.

Where is the waste? For every ward we look at all `n` entries, although each entry belongs to only 1 ward. If each entry could send its "+1" straight to its ward's cell, 1 pass would be enough. That is what the counting array does, and what we now want to do inside `a`.

### Optimal

We want each cell to hold 2 numbers: its **original entry** (still to be read) and the **count** of the ward that owns it. The entry is between 1 and `n`. If we add `n` for every trip, the cell becomes:

```
cell = entry + count * n
```

How do we get the 2 numbers back? Subtract 1 first, so the entry part `entry - 1` is between 0 and `n - 1`:

```
cell - 1 = (entry - 1) + count * n
entry = (cell - 1) % n + 1
count = (cell - 1) / n
```

Since `entry - 1` is smaller than `n`, dividing `cell - 1` by `n` gives the count as the quotient and `entry - 1` as the remainder, with nothing mixed up.

**A picture that helps.** Think of `cell - 1` as a number written in base `n` with 2 digits. The low digit is `entry - 1`, the log entry that was there from the start. The high digit is the count. Adding `n` is like adding 1 to the high digit: the low digit never changes, no matter how many times we add. It is the same as a milk booth register that writes "litres" in the left column and "token number" in the right column: filling in more litres never smudges the token number, because the 2 columns never overlap.

**Pass 1.** For `i = 0, 1, ..., n - 1`:

```
j = (a[i] - 1) % n      // the cell of the ward written at position i
a[j] += n               // 1 more trip for that ward
```

`a[i]` may already have some `n` added (if earlier trips went to the ward that owns cell `i`). The `% n` throws those away and leaves `entry - 1`, which is exactly the cell index we need. Without `% n` the index could be `n` or more, outside the array.

**Pass 2.** For `v = 0, 1, ..., n - 1`, the count of ward `v + 1` is `(a[v] - 1) / n`.

Let's walk Example 1 with `n = 5`. Start: `a = 2 3 2 5 1`.

| i | a[i] now | (a[i] - 1) % 5 = j | ward | a[j] after |
|---|---|---|---|---|
| 0 | 2 | 1 | 2 | 3 + 5 = 8 |
| 1 | 8 | 2 | 3 | 2 + 5 = 7 |
| 2 | 7 | 1 | 2 | 8 + 5 = 13 |
| 3 | 5 | 4 | 5 | 1 + 5 = 6 |
| 4 | 6 | 0 | 1 | 2 + 5 = 7 |

After pass 1: `a = 7 13 7 5 6`. Row 1 is the moment the first wrong turn failed: position 1 now holds 8, not 3, yet `(8 - 1) % 5 = 2` still names ward 3. Row 4 is the same story: position 4 holds 6, and `(6 - 1) % 5 = 0` still names ward 1.

Pass 2: `(7 - 1) / 5 = 1`, `(13 - 1) / 5 = 2`, `(7 - 1) / 5 = 1`, `(5 - 1) / 5 = 0`, `(6 - 1) / 5 = 1`. Output `1 2 1 0 1`. Look at cell 3: it holds 5, the untouched entry `n`, and its count is 0. Reading it as `5 / 5` would say 1.

Now Example 4, `a = 2 1 4 3`, `n = 4`:

- `i = 0`: entry 2, cell 1 becomes `1 + 4 = 5`.
- `i = 1`: `a[1] = 5`, `(5 - 1) % 4 = 0`, ward 1, cell 0 becomes `2 + 4 = 6`.
- `i = 2`: entry 4, `(4 - 1) % 4 = 3`, cell 3 becomes `3 + 4 = 7`.
- `i = 3`: `a[3] = 7`, `(7 - 1) % 4 = 2`, ward 3, cell 2 becomes `4 + 4 = 8`.

Counts: `(6 - 1) / 4 = 1`, `(5 - 1) / 4 = 1`, `(8 - 1) / 4 = 1`, `(7 - 1) / 4 = 1`. All ones, as expected. Cell 2 shows why the `- 1` matters in pass 2: it holds 8, and `8 / 4 = 2` would be wrong.

And Example 2, `a = 4 4 4 4`, the log where 1 ward takes every trip. Positions 0, 1 and 2 each name ward 4, so cell 3 grows `4 → 8 → 12 → 16`. Then position 3 itself is read: it now holds 16, not 4, and `(16 - 1) % 4 = 3` still names ward 4, so cell 3 becomes 20. Pass 2 gives `(4 - 1) / 4 = 0` for wards 1, 2 and 3, and `(20 - 1) / 4 = 4` for ward 4. Both traps are visible in this log: without `% n`, position 3 would use 15 as an index, far outside an array of 4 cells; without the `- 1`, ward 4 would get `20 / 4 = 5` trips out of 4.

> **Note:** The `- 1` is needed in both passes, and it must come **before** `% n` and `/ n`. Written as `a[i] % n - 1`, the entry `n` gives `0 - 1 = -1`, an index outside the array. Many people avoid this by subtracting 1 from every entry first, so the entries become `0..n - 1`; then pass 1 is `a[a[i] % n] += n` and the count is `a[v] / n`. Both forms are fine; mixing them is not.

**Can you put the log back afterwards?** Yes. After pass 2 (or instead of a separate pass), `a[i] = (a[i] - 1) % n + 1` restores every original entry. Interviewers often ask for this: "you may change the input, but leave it as you found it."

**How big do the cells get?** A cell holds its entry, at most `n`, plus `n` for each trip to its ward, at most `n` trips. So at most `n + n · n`. For `n = 10^5` that is `10,000,100,000`, about `10^10`. A 32-bit `int` stops at `2,147,483,647`, so `int` breaks as soon as 1 ward gets more than about 21,000 trips with `n = 10^5`. **Use `long long` in C++ and `long` in Java.** Python integers never overflow, and JavaScript numbers are exact up to about `9 · 10^15`.

**C++.**

```cpp
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
for (int i = 0; i < n; i++) {
    long long j = (a[i] - 1) % n;
    a[j] += n;
}
for (int v = 0; v < n; v++) {
    long long cnt = (a[v] - 1) / n;
    // print cnt
}
```

**Java.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) {
    int j = (int) ((a[i] - 1) % n);
    a[j] += n;
}
for (int v = 0; v < n; v++) {
    long cnt = (a[v] - 1) / n;
    // print cnt
}
```

In Java the index must be an `int`, so the result of `% n`, which is below `n`, is cast. If you forget `% n`, Java throws `ArrayIndexOutOfBoundsException`; in C++ the same mistake writes outside the vector, which is undefined behaviour and may crash or quietly corrupt memory.

**Why is it correct?** Pass 1 keeps an invariant: every cell `c` equals its original entry plus `n` times the number of trips processed so far to ward `c + 1`. At the start no trips are processed. At step `i`, by the invariant `a[i] - 1 = (entry_i - 1) + k · n` for some `k`, so `(a[i] - 1) % n = entry_i - 1`: we add `n` to the right cell, and the invariant holds again. After all `n` steps, `a[v] - 1 = (entry_v - 1) + count · n` with `0 ≤ entry_v - 1 < n`, so `(a[v] - 1) / n` is exactly the count.

**Complexity boxes.** The scan per ward is O(n^2) time, O(1) space. The count array is O(n) time, O(n) space. The offset trick is O(n) time and O(1) extra space. Sorting the log in place and counting runs would also be O(1) extra, but O(n log n) time. We cannot beat O(n) because every entry must be read.

## Writing The Solution

If the packing and the table are clear, the code is short. Sanity checks first:

- Are the cells 64-bit (`long long` / `long`)?
- In pass 1, is the ward read as `(a[i] - 1) % n`, with the `- 1` before the `% n`?
- Is the addition `n`, not 1?
- In pass 2, is the count `(a[v] - 1) / n`, with the `- 1`?
- Is pass 2 a separate loop after pass 1 is finished?
- Are all `n` counts printed on 1 line, zeros included?

**Why must the passes be separate?** If you read a count out of cell `v` in the middle of pass 1, later trips to ward `v + 1` have not been added yet. The counts are only complete after every entry has been read. This is the general shape of in-place encoding: first mark everything, then decode everything.

**About the input size.** The largest tests have `10^5` entries of up to 6 digits, about 600 KB in. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output line in 1 string before printing.

**Test it against the count array.** The fastest way to trust the trick is a stress test: a tiny script that makes random logs with `n` up to 8, runs your in-place code and the plain counting version, and stops at the first difference. Logs with many repeats of the ward `n` find the missing `- 1` in pass 2 within a few tries; logs with repeats find the missing `% n` at once. Small logs never show `int` overflow, though, because the cells stay small. That needs a big `n` and 1 ward with many trips, which is why the hidden tests send all `10^5` trips to ward 1.

**What overflow looks like.** With `n = 10^5` and every entry equal to 1, cell 0 should end at `1 + 10^5 · 10^5 = 10,000,000,001`. A Java `int` wraps that to `10,000,000,001 - 2 · 2^32 = 1,410,065,409`, and pass 2 prints `14100` instead of `100000` for ward 1. No exception, just a wrong number on the notice board.

[[code-tabs]]

The C++ and Java code match step by step: read the log, pass 1 adds `n` to the cell of each entry's ward, pass 2 reads every count with `(a[v] - 1) / n` and builds the output line. The C version does the same with `long long` cells and 1 output buffer. JavaScript keeps the cells in a `Float64Array`, exact for whole numbers far beyond `10^10`. The Python version is the one the dry run below follows.

## Testing / Reflection

Let's run the code on Sample 1. We watch each trip add 5 to the cell of its ward, and then each count come out of its cell.

[[visual:tanker-offset-count-dry-run]]

Pass 1 turns the log `2 3 2 5 1` into `7 13 7 5 6`, and pass 2 reads the counts `1 2 1 0 1`.

**Time complexity:** O(n): 2 passes over the array with a few arithmetic steps each. For `n = 10^5` that is about `2 · 10^5` steps, against `10^10` for the scan per ward.

**Space complexity:** O(1) extra beyond the input array. The count array version uses O(n) extra and is also accepted here.

Interesting observations:

- **Index as hash turns values into addresses.** Because every entry is in `1..n`, each ward gets its own cell, with no collisions and no hash function.
- **An offset of `n` can be added many times.** A sign can mark "seen" once; adding `n` again and again stores a full count, and `% n` still recovers the entry.
- **The `- 1` is about the range, not the formula.** The entries are `1..n`, but `% n` and `/ n` work cleanly on `0..n - 1`. Shift first, then split.
- **The cells grow to about `n^2`.** In-place counting trades memory for bigger numbers, so the type must grow.
- **The order of the trips does not matter.** Each trip adds the same `n` to the same cell, and additions can come in any order.
- **Offset beats sign when you need more than yes or no.** The sign trick from the lesson is lighter (no growth, no 64-bit worry) and is the right tool for "which values are missing". The offset trick costs bigger numbers but stores a full count. Pick the lighter tool when 1 bit is enough.

How we tested it:

- The plain counting version checked every small test.
- Every sample has an entry equal to `n` sitting in a cell whose ward has a known count, which catches `a[v] / n` without the `- 1`.
- Logs with repeats make cells change before their own position is read, which catches a missing `% n`.
- All `10^5` trips to ward 1, and half of them to ward 1, push a cell to about `10^10`, which catches `int`.
- Every ward once, in random and reverse order, checks the all-ones answer.
- `n = 1` and `n = 2` check the smallest logs.
- Large random logs with `n = 10^5` catch the O(n^2) scan.

Common mistakes:

- Adding 1 instead of `n`, so counts and entries get mixed up.
- Forgetting `% n` when reading an entry, so the index runs past the end of the array.
- Reading the count as `a[v] / n`, which is 1 too many when the cell's own entry is `n`.
- Writing `a[i] % n - 1` instead of `(a[i] - 1) % n`, which turns the entry `n` into the index -1.
- Keeping the cells in 32-bit `int`.

Related problems in this chapter: `rebuild-by-index-offset` (the same offset packing, storing a second value instead of a count), `all-missing-badges` (marking in place to find the values that never appear) and `all-twice-badges` (marking in place to find the values that appear 2 times).

Interview follow-ups:

- **Print only the wards that got no trips.** Run pass 1, then print every `v + 1` with `a[v] ≤ n`: the cell never received an addition.
- **Print only the wards that got 2 or more trips.** Same pass 1; the test is `(a[v] - 1) / n ≥ 2`.
- **Which ward got the most trips?** Same pass 1, then keep the largest `(a[v] - 1) / n` and its `v + 1` while you scan. On a tie, decide with the interviewer whether the smaller or the larger ward number wins.
- **Leave the input unchanged at the end.** Add a third pass `a[i] = (a[i] - 1) % n + 1`, or combine it with pass 2.
- **What if the entries could be up to some `m > n`?** Then there are more wards than cells, so a ward has no cell of its own and the trick does not apply; use a count array or a hash map, or sort and count runs.
- **What if the log is a read-only stream?** In-place tricks need a writable array. With a stream you need O(n) memory for the counts, and you should say so.

**Revision card:** ward `v` counts in cell `v - 1`; pass 1: `a[(a[i] - 1) % n] += n`; pass 2: count = `(a[v] - 1) / n`; O(n) time, O(1) extra; 64-bit cells (about `10^10`); never add 1, never skip `% n`, never forget the `- 1`.

**When every value names a cell of the array, the array can count its own values: add a step larger than any value, read the value with `%`, and read the count with `/`.**
