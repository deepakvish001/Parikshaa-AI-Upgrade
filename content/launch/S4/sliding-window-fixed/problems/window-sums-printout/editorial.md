## Problem

**Given the milk of `n` days, `d[1..n]`, and a block length `k`, print the total of every block of `k` days in a row, from the block that starts on day 1 to the block that ends on day `n`, all on 1 line.**

```
Input:
7 3
40 35 50 45 30 55 60

Output:
125 130 125 130 145
```

There are 5 blocks of 3 days: days 1 to 3, 2 to 4, 3 to 5, 4 to 6 and 5 to 7. Their totals are 125, 130, 125, 130 and 145, and we print them in that order, separated by single spaces.

## Understand The Problem

Let's not jump to code. First let's be sure what a block is, how many there are, and what the output line looks like.

A block is **exactly `k` days in a row**. The block that starts on day `s` covers `s, s + 1, ..., s + k - 1`. Its last day must exist, so `s + k - 1 ≤ n`, that is `s ≤ n - k + 1`. So the start days are `1, 2, ..., n - k + 1`, and the line has **`n - k + 1` numbers**.

Check that count on the 2 ends. With `k = n` there is exactly 1 block, the whole list, and `n - n + 1 = 1`. With `k = 1` every day is its own block, and there are `n` of them, `n - 1 + 1 = n`. With `k = 1` the output is simply the input readings again, which is a nice self-check.

The output has a fixed shape: **1 line, numbers separated by single spaces, in order of the start day.** No count in front, no extra line per number.

The shape of the solution, before we know it:

```
read d -> for every start s: total of days s..s+k-1 -> append it to the line -> print the line once
```

> **Note:** Unlike most problems so far, the output here is large. With `n = 2 · 10^5` and `k = 1` you print 2 · 10^5 numbers. How you print matters as much as how you compute.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How long is a block? **From 1 to `n`.** `k = n` is allowed, and gives exactly 1 number.
- How big is a reading? **From 0 to 10^9 millilitres.** 0 is allowed: a day when the milk was thrown away.
- How big can a total be? **Up to `k · 10^9 = 2 · 10^14`.** That needs 64 bits: `long long` in C++, `long` in Java. Even 3 days of 10^9 make 3 · 10^9, more than an `int` can hold.

### Questions about the output

- Is the line ever empty? **No.** Since `k ≤ n`, there is always at least 1 block.
- Can 2 blocks have the same total? **Yes.** Both are printed; nothing is merged or skipped.
- Is the order fixed? **Yes,** by the start day. So there is exactly 1 correct line.

Each of these answers is a line of code: the 64-bit type, the number of totals, and how the line is built.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few cases by hand first.

**Example 1:** `n = 7, k = 3`, milk `40 35 50 45 30 55 60` → `125 130 125 130 145`.

**Why this example?** It has 5 blocks, enough to see how a total changes from 1 block to the next. 2 totals repeat (125 and 130), which shows that equal totals are both printed.

**Example 2:** `n = 4, k = 4`, milk `10 0 7 3` → `20`.

**Why this example?** `k = n`, so there is exactly 1 block. A loop with a wrong bound prints nothing at all here. It also has a 0 day, which is a normal value, not a special case.

**Example 3:** `n = 4, k = 3`, milk `1000000000 1000000000 1000000000 5` → `3000000000 2000000005`.

**Why this example?** The first total is 3 · 10^9, more than the 2147483647 an `int` can hold. A 32-bit total prints a negative number here.

Let's start from index 0 on Example 1 and add each block by hand. In code the days sit at indices 0 to 6, so the block of days 1 to 3 is indices 0 to 2.

- Days 1 to 3: `40 + 35 + 50 = 125`.
- Days 2 to 4: `35 + 50 + 45 = 130`.
- Days 3 to 5: `50 + 45 + 30 = 125`.
- Days 4 to 6: `45 + 30 + 55 = 130`.
- Days 5 to 7: `30 + 55 + 60 = 145`.

That is the brute force in words: for every block, add its `k` days.

Now look at 2 neighbouring blocks side by side:

```
days 1..3:  40  35  50
days 2..4:      35  50  45
```

They share 35 and 50. The second total is the first one, minus the day that left (40), plus the day that came in (45): `125 - 40 + 45 = 130`. That is the whole idea of this chapter in 1 line.

Observations:

- **There are `n - k + 1` totals,** and all of them must be printed, so we cannot do better than about `n` steps of work.
- **2 neighbouring blocks share `k - 1` days.** Only 1 day enters and 1 day leaves.
- **The totals can be huge,** so the running total must be 64-bit.
- **The output is long,** so it should be built once and printed once.

### Brute force

The plain way adds every block from scratch.

```
for s = 1 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + d[j]
    print total (with a space before it, except the first)
```

It is obviously correct, and it is our `brute.py`. How slow is it? `n - k + 1` blocks of `k` additions, so `(n - k + 1) · k` additions. That is small for `k = 1` and for `k = n`, and largest near `k = n / 2`, where it is about `n^2 / 4`. For `n = 2 · 10^5` that is **10^10 additions**, around 10 seconds in C++ against a limit of 1 second. Our large tests use `k = 10^5` with `n = 2 · 10^5`, so the brute force really times out.

> **Note:** A test with `k = 1` or `k = n` cannot catch an O(n · k) solution, because there the product is only `n`. The slow case is in the middle. When you make your own tests for a window problem, always add `k = n / 2`.

### Optimal

Keep 1 number, `total`, the sum of the current block. Moving the block 1 day to the right changes exactly 2 days:

- the new right day comes in: add it;
- the old left day leaves: subtract it.

The `k - 1` days in the middle are already inside `total`, so we leave them alone.

Now the indices, 0-based. The block that **ends** at index `i` is indices `i - k + 1` to `i`. The first block ends at `i = k - 1`. Moving from the block ending at `i - 1` to the block ending at `i`, the day `d[i]` comes in and the day `d[i - k]` leaves, because `i - k` is just left of the new first index `i - k + 1`. The last block ends at `i = n - 1`.

```
total = d[0] + d[1] + ... + d[k - 1]     // the first block
print total
for i = k to n - 1:
    total = total + d[i] - d[i - k]      // d[i] comes in, d[i - k] leaves
    print " " + total
```

How many numbers does this print? 1 before the loop, and 1 for each `i` from `k` to `n - 1`, which is `n - k` more. Together `n - k + 1`. That matches the count from the start, so no block is lost and none is printed twice.

Let's walk Example 1:

- First block, indices 0 to 2: `40 + 35 + 50 = 125`. Print 125.
- `i = 3`: in `d[3] = 45`, out `d[0] = 40`. `125 + 45 - 40 = 130`.
- `i = 4`: in `30`, out `d[1] = 35`. `130 + 30 - 35 = 125`.
- `i = 5`: in `55`, out `d[2] = 50`. `125 + 55 - 50 = 130`.
- `i = 6`: in `60`, out `d[3] = 45`. `130 + 60 - 45 = 145`.

The line is `125 130 125 130 145`, the same as by hand.

There is a second way to see the same update. Write `pre[i]` for the total of indices 0 to `i - 1`. The block ending at `i` totals `pre[i + 1] - pre[i - k + 1]`, and the block ending at `i - 1` totals `pre[i] - pre[i - k]`. Subtract the 2 and almost everything cancels: what is left is `d[i] - d[i - k]`. So the sliding window is the prefix sum idea from the last chapter, with the array of prefix sums thrown away because we only ever need the newest difference. That is also why both ways give exactly the same numbers on every test.

**Why is it correct?** Before the loop, `total` is the sum of indices 0 to `k - 1`, the first block. If before step `i` it is the sum of indices `i - k` to `i - 1`, then adding `d[i]` and taking away `d[i - k]` leaves exactly indices `i - k + 1` to `i`, the block that ends at `i`. So every printed number is the right total, in the order of the start day, and there are `n - k + 1` of them.

Now the tempting wrong turns.

The first is **forgetting to subtract**. You write `total += d[i]` and print. On Example 1 the first number is right, 125, but the next is `125 + 45 = 170`, then 200, then 255. The "block" keeps growing from day 1. **But this gives the wrong answer!** A window has 2 ends, and both must move. A quick self-check catches this bug: with `k = 1`, the output must be the input itself. A growing total prints the running sums instead.

The second wrong turn is the loop bound. If you write "print the current block, then slide" with `for (s = 0; s < n - k; s++)`, you print `n - k` numbers. The block that ends on the last day is never printed. On Example 2, `k = n`, the loop does not run at all, and the line is empty. Always test `k = n`: there must be exactly 1 number.

The third wrong turn is the type. `int total` prints `-1294967296` for Example 3, because 3 · 10^9 wraps around in 32 bits. Java does not warn you; the number just wraps. Use `long long` or `long` for `total`. It is also safer to store the readings as 64-bit, so that `d[i] - d[i - k]` is computed in 64 bits too.

The fourth wrong turn is about speed of printing, not of computing. In C++, `cout << total << endl;` for each number flushes the output every time, which can take seconds for 2 · 10^5 numbers. In Java, `System.out.print(total + " ")` for each number is also slow. Build the line in a `string` or a `StringBuilder` and print it once. The computation is O(n); do not let the printing be the slow part.

> **Note:** Avoid a trailing space if you can, by putting the space **before** every number except the first. Many judges ignore it, but an exact checker may not, and the habit costs nothing.

**C++: a running total in `long long`, 1 output string.**

```cpp
long long total = 0;
for (int i = 0; i < k; i++) {
    total += d[i];
}
string out = to_string(total);
for (int i = k; i < n; i++) {
    total += d[i] - d[i - k];
    out += ' ';
    out += to_string(total);
}
cout << out << "\n";
```

`d` is a `vector<long long>`, so `d[i] - d[i - k]` is a 64-bit difference, and `to_string` turns each total into text.

**Java: the same with `long` and a `StringBuilder`.**

```java
long total = 0;
for (int i = 0; i < k; i++) {
    total += d[i];
}
StringBuilder out = new StringBuilder().append(total);
for (int i = k; i < n; i++) {
    total += d[i] - d[i - k];
    out.append(' ').append(total);
}
System.out.println(out);
```

`append(long)` writes the number directly, without building a separate `String` for each total first.

## Writing The Solution

The idea is short. The details are where the bugs live. Sanity checks:

- Is `total` 64-bit, and are the readings 64-bit or at least added in 64 bits?
- Is the first block the sum of indices 0 to `k - 1`, printed before the loop?
- Does the loop go from `i = k` to `i = n - 1`, adding `d[i]` and subtracting `d[i - k]`?
- Does the line have `n - k + 1` numbers? Check `k = n` (1 number) and `k = 1` (`n` numbers, the input itself).
- Is the output built once and printed once, with single spaces between numbers?

[[code-tabs]]

All 5 programs build the first block, then slide 1 day at a time with 1 addition and 1 subtraction, appending each total to 1 line. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals up to 2 · 10^14 are safe. Python and JavaScript join a list of totals with spaces; C prints each total with `printf`, which is buffered and fast enough.

## Testing / Reflection

Let's run the code on Example 1 and watch the block move.

[[visual:milk-window-dry-run]]

The first 3 days build the total 125. After that every step is 1 addition and 1 subtraction, and the list of totals grows by 1: 130, 125, 130, 145.

**Time complexity:** O(n). The first block takes `k` additions and each of the `n - k` moves takes 2 operations. Turning the totals into text is also O(n) characters. For `n = 2 · 10^5` that is under a million steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) for the readings and the output line. The window itself is 1 number.

Interesting observations:

- **Neighbouring windows differ by 2 values,** 1 in and 1 out. That is why a window can move in O(1).
- **`k = 1` makes the output equal to the input.** It is a free test for the subtract step.
- **`k = n` makes the output exactly 1 number.** It is a free test for the loop bound.
- **When the output is big, printing is part of the algorithm.** Build once, print once.

How we tested it:

- The brute force, adding every block, checked every small test.
- A spike test (1 big day among small ones) shows the totals rising and then falling back; a solution that never subtracts keeps them high.
- Tests with `k = n` and with the only different block at the end catch a loop that stops 1 early.
- Tests with readings of 10^9 catch a 32-bit total.
- Tests with `n = 2 · 10^5` and `k` about `n / 2` make the brute force do about 10^10 additions.
- To keep every test under the 900 KB limit, the longest tests use readings from 0 to 9, and the tests with readings up to 10^9 have at most 6 · 10^4 days.

Common mistakes:

- Printing `n - k` totals instead of `n - k + 1`.
- Forgetting to subtract the day that leaves.
- Keeping the total in an `int`.
- Flushing the output after every number (`endl` in a loop).
- Re-adding every block from scratch.

Related problems in this chapter: `k-hour-rain-average` uses the same running total but only counts the windows that pass a test, `vowel-rich-window` slides a count of vowels instead of a sum, and `first-negative-each-window` also prints 1 answer per window, but the answer is not a sum, so it needs a different kind of memory.

Interview follow-ups:

- **What if you must print the average of each block instead?** Print `total / k` as a decimal, or, if an exact answer is needed, print the fraction or the total and let `k` stay implicit. The sliding part does not change.
- **What if the readings arrive as a stream and you cannot store them all?** Keep only the last `k` readings in a queue: push the new day, pop the oldest, and update the total. Memory becomes O(k).
- **What if there are many different `k` values?** Build prefix sums once; then any block total is `pre[s + k - 1] - pre[s - 1]` in O(1).
- **What if you need the product of each block instead of the sum?** A product cannot be "un-multiplied" safely when a value is 0, so the simple slide breaks. You would count zeros separately, or use 2 stacks. Sliding works best when the operation can be undone.
- **What if blocks may wrap around from the last day to the first?** Treat index `i` as `i % n` and run the loop for `n` blocks.

**Revision card:** `n - k + 1` totals; first total over indices 0 to `k - 1`; slide with `total += d[i] - d[i - k]` for `i = k` to `n - 1`; 64-bit; build 1 line and print it once; O(n).

**A window has 2 ends: add at one, subtract at the other, and check the count with `k = 1` and `k = n` before you trust it.**
