## Problem

**Given `n` and a chart of `n - 2` different seat numbers, each between 1 and `n`, print the 2 seat numbers from 1 to `n` that are not on the chart, the smaller one first.**

```
Input:
6
6 1 4 2

Output:
3 5
```

The coach has seats 1 to 6. The chart lists 1, 2, 4 and 6, so seats 3 and 5 are the lost ones. Print them in increasing order: `3 5`.

## Understand The Problem

Let's not rush. Finding 1 missing number is an old friend: add up 1 to `n`, subtract the sum of the list, and the difference is the missing number. Here **2 numbers** are missing, and that changes everything. One sum gives us `x + y`, 1 equation with 2 unknowns. We need a second, independent piece of information, and the way we get it is the real lesson of this problem.

As in the rest of this chapter, there is an easy version and an interview version. The easy version uses an extra array of `n + 1` flags and passes every test here. The interview version says: "**O(1) extra memory, and don't change the chart**". Our judge cannot check memory, but the editorial teaches the O(1) idea, because that is what you will be asked.

The shape of the input and output:

```
read n -> read n - 2 seat numbers -> print 2 numbers x < y: the seats not on the chart
```

Here is Sample 1 as a table: every seat from 1 to 6, and whether it is on the chart.

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| on the chart? | yes | yes | no | yes | no | yes |

Seats 3 and 5 are the 2 "no" columns. The chart gave them in the order `6 1 4 2`, but that order means nothing: only which seats are present matters.

### Questions about the input

- How big is `n`? **From 2 to 1.4 · 10^5.**
- How many seats are on the chart? **Exactly `n - 2`.** When `n = 2` the chart is empty and the second line has nothing on it. Read the numbers in a loop that runs `n - 2` times, and it simply runs 0 times.
- Are the seat numbers on the chart different? **Yes.** No seat is listed twice.
- Are they in order? **No.** They can come in any order, increasing, decreasing or shuffled.
- Can a chart seat be 0 or more than `n`? **No.** Every one is between 1 and `n`.

### Questions about the output

- How many numbers? **Exactly 2**, on 1 line, separated by a space.
- In which order? **The smaller seat first.** `3 5` is right, `5 3` is wrong.
- Can the 2 lost seats be equal? **No.** They are 2 different seats.
- How large are they? Up to `n`, so up to 140000. The answers themselves are small. Some of the sums we might build on the way are not, and we will be careful with them.

> **Note:** In an interview, before choosing a method, ask: "May I use extra memory? May I sort or change the list? Could the numbers be large enough to overflow?" A list of up to `10^5` numbers suggests that sums of squares will pass `2^31 - 1`, and that is exactly the trap in one of the methods below.

## Coming Up With The Solution

Let's work through a few examples by hand.

**Example 1:** `n = 6`, chart `6 1 4 2` → `3 5`.

**Why this example?** The 2 lost seats, 3 and 5, are both odd. A tempting shortcut, "split the seats into odd and even and find 1 lost seat in each half", fails right here, because both lost seats land in the odd half.

**Example 2:** `n = 5`, chart `5 4 1` → `2 3`.

**Why this example?** The lost seats are neighbours, and the method we will build tends to find 3 before 2. It checks that we print the smaller seat first, whatever order we found them in.

**Example 3:** `n = 8`, chart `2 7 4 3 6 5` → `1 8`.

**Why this example?** The lost seats are the very first and the very last. Loops that start at 0 instead of 1, or stop at `n - 1` instead of `n`, lose one of them.

**Example 4:** `n = 2`, empty chart → `1 2`.

**Why this example?** The smallest input: nothing is listed and both seats are lost. Every method must cope with an empty second line.

**A wrong turn first.** The 1-missing trick says: `missing = (1 + 2 + ... + n) - sum(chart)`. Let's try it on Example 1. `1 + 2 + ... + 6 = 21` and `6 + 1 + 4 + 2 = 13`, so the difference is `8`. **But this gives the wrong answer!** Not because the arithmetic is wrong: 8 is exactly `3 + 5`. It is that 1 number cannot tell us 2 seats. `8` could be `3 + 5`, `2 + 6`, or `1 + 7`. **Lesson: 1 equation can only pin down 1 unknown. With 2 lost numbers we need 2 independent facts about them.**

Where can a second fact come from? There are 2 classic answers.

- **Sum of squares.** `(1^2 + ... + n^2) - (squares of the chart) = x^2 + y^2`. Now we know `s = x + y` and `t = x^2 + y^2`. From them, `(y - x)^2 = 2t - s^2`, so `y - x` is its square root, and then `x = (s - (y - x)) / 2`, `y = (s + (y - x)) / 2`. On Example 1: `s = 8`, `t = 91 - 57 = 34`, `2 · 34 - 64 = 4`, so `y - x = 2`, `x = 3`, `y = 5`. It works, with one big warning about sizes, which we will come back to.
- **XOR.** The XOR of everything gives `x ^ y`, and 1 bit of it tells us how to separate `x` from `y`. This uses no multiplication at all, so it cannot overflow. It is the method we will build as the main solution.

### Brute force

The direct method: for each seat `k` from 1 to `n`, look through the chart to see whether `k` is there. The 2 seats that are never found are the answer, and since we try `k` in increasing order, they come out in increasing order for free.

```
lost = []
for k = 1 .. n:
    found = false
    for each seat v on the chart:
        if v == k: found = true, stop scanning
    if not found: add k to lost
print lost[0], lost[1]
```

It is clearly correct, it uses O(1) extra memory (2 slots for the answer), and it never changes the chart.

How slow is it? For each of the `n` seats it scans the chart, which has `n - 2` numbers. When the seat is listed, the scan stops on average halfway, so the total is about `n · n / 2`. For `n = 1.4 · 10^5` that is about `9.8 · 10^9` comparisons. Our C++ version takes more than 3 seconds on our largest tests, against a 1 second limit.

Where is the waste? Every scan of the chart answers 1 yes/no question and then forgets everything it read. We read the chart `n` times. The fast methods read it once and keep a small summary that is enough to recover both lost seats.

### Better

Keep a flag per seat. Make `onChart` of size `n + 1`, all false; for each chart seat `v` set `onChart[v] = true`; then walk `k = 1..n` and print the 2 seats whose flag is still false. That is O(n) time and **it passes every test of this problem**. Sorting the chart and looking for the gaps also works, in O(n log n).

Both use O(n) extra memory (the flags, or a sorted copy). If you are allowed to change the chart, the "index as hash" ideas from the lesson of this chapter can do it in place: place each seat `v` at position `v - 1`, then read the 2 positions that hold the wrong seat. But the interview question here says O(1) memory **and** don't change the chart. For that we need a summary of the chart in a few numbers.

### Optimal

**XOR is a sum that forgets pairs.** For whole numbers, `a ^ a = 0`, `a ^ 0 = a`, and the order of XORs does not matter. So if we XOR a list in which every number appears twice except a few, the pairs vanish and only the few are left.

**Step 1: XOR everything.** XOR all seats `1, 2, ..., n` and all seats on the chart. Every listed seat appears twice, once from `1..n` and once from the chart, and cancels. The 2 lost seats appear once each. So the result is `both = x ^ y`.

On Example 1: `1 ^ 2 ^ 3 ^ 4 ^ 5 ^ 6 = 7`, and the chart gives `6 ^ 1 ^ 4 ^ 2 = 1`. `7 ^ 1 = 6`, and indeed `3 ^ 5 = 6` (in binary `011 ^ 101 = 110`).

`both` alone does not tell us `x` and `y`. But it is a strong hint: **a bit of `both` is 1 exactly where `x` and `y` differ.** And since `x != y`, `both != 0`, so it has at least 1 bit that is 1.

**Step 2: pick a bit where they differ.** Any 1 bit of `both` would do. The easiest to get is the lowest one: `low = both & -both`. Why does that work? In two's complement, `-both` is `~both + 1`: flip every bit, then add 1. The flip turns the trailing 0s of `both` into 1s, and adding 1 carries through them and stops at the first position where `both` has a 1. So `both` and `-both` share that 1 bit and differ in every bit above it. The `&` keeps only that bit. For `both = 6 = 110`, `-6` ends in `...010`, and `6 & -6 = 010 = 2`.

**Step 3: split and XOR one group.** Put every number, from `1..n` and from the chart, into group A if it has bit `low`, else into group B. Then:

- `x` and `y` fall into different groups, because they differ in bit `low`. Say `x` is in group A.
- Every listed seat appears twice, and both copies are the same number, so both copies have the same bit and fall into the same group. Inside group A they cancel.
- So the XOR of group A is exactly `x`. Call it `g`.

The other lost seat is `both ^ g`, because `both ^ g = (x ^ y) ^ x = y`. We never need to XOR group B.

On Example 1 with `low = 2` (binary `010`):

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| binary | 001 | 010 | 011 | 100 | 101 | 110 |
| has bit 2? | no | yes | yes | no | no | yes |

Group A from `1..6` is seats 2, 3 and 6. The chart `6 1 4 2` adds 6 and 2. XOR: `2 ^ 3 ^ 6 ^ 6 ^ 2 = 3`. So `g = 3`, and the other seat is `6 ^ 3 = 5`. The answer is `3 5`.

**Step 4: order.** Group A's seat may be the larger one. On Example 2 (`n = 5`, chart `5 4 1`), `both = 1 ^ 2 ^ 3 ^ 4 ^ 5 ^ 5 ^ 4 ^ 1 = 2 ^ 3 = 1`, `low = 1`, group A is the odd numbers: `1 ^ 3 ^ 5` from the seats and `5 ^ 1` from the chart, so `g = 3` and the other is `1 ^ 3 = 2`. We found 3 first, but must print `2 3`. So print `min(g, other)` and then `max(g, other)`.

Let's check Example 4 too: `n = 2`, empty chart. `both = 1 ^ 2 = 3`, `low = 1`, group A is just seat 1, `g = 1`, the other is `3 ^ 1 = 2`. Print `1 2`. The empty chart needed no special case.

One more run, where the split bit is not 1. Take `n = 10` with the chart `1 2 3 5 6 7 9 10`, so seats 4 and 8 are lost. `4 = 0100` and `8 = 1000`, so `both = 1100 = 12` and `low = 12 & -12 = 4`. The seats from `1..10` with bit 4 are 4, 5, 6 and 7; the chart seats with bit 4 are 5, 6 and 7. They cancel in pairs and leave `g = 4`, and the other seat is `12 ^ 4 = 8`. Both lost seats are even here, so a parity split would put them in the same group again. The lowest set bit of `both` does not care about parity: it is simply the first place where the 2 seats differ.

**Another wrong turn: always splitting by odd and even.** Bit 1 is the parity bit, and some of us remember "split into odd and even" from a similar problem. On Example 1, the odd seats are 1, 3, 5 and the odd chart seat is 1, so the odd group gives `1 ^ 3 ^ 5 ^ 1 = 6`, and the other number is `6 ^ 6 = 0`. It prints `0 6`. **But this gives the wrong answer!** Both lost seats are odd, so they went into the same group and cancelled into `x ^ y`. The split only works on a bit where `x` and `y` really differ, and parity is not always such a bit. **Lesson: the split bit must come from `x ^ y`; any bit where `x ^ y` has a 0 puts both lost seats in 1 group.**

**The sum of squares method, done safely.** It is worth knowing, because interviewers often accept it, and because it is a lesson in sizes. `1^2 + ... + n^2 = n(n + 1)(2n + 1)/6`, which for `n = 1.4 · 10^5` is about `9.1 · 10^14`. That is far above `2^31 - 1 = 2,147,483,647`, so the sums need `long long` (C++) or `long` (Java). The subtle trap is the square itself: in Java, if `k` is an `int`, then `k * k` is computed as an `int` **before** it is added to a `long`. For `k` above 46340, `k * k` is above `2^31 - 1` and wraps around to a wrong (often negative) number. The wrapped squares of the listed seats cancel out, because the same wrong value is added and subtracted, but if a lost seat is above 46340, its wrong square stays in `t`, and the answer is garbage. A concrete case: if the lost seats are 50000 and 60000, then `50000 * 50000` as an `int` is not `2,500,000,000` but `-1,794,967,296` (that is `2,500,000,000 - 2^32`), and the formula falls apart. Write `(long) k * k` in Java or `1LL * k * k` in C++. With bigger limits, say `n` around `10^7`, even 64 bits are not enough for the sum of squares (it would be about `3.3 · 10^20`), and you would need 128-bit integers or a different method. XOR has none of these worries: its result is never larger than the largest number in the input.

> **Note:** "Will this overflow?" has a quick test. Take the largest value an expression can reach at the limits and compare it with `2^31 - 1`, about `2.1 · 10^9`. A single seat number is at most `1.4 · 10^5`, fine. A square is up to `1.96 · 10^10`, not fine. A sum of squares is up to `9.1 · 10^14`, not fine for `int`, fine for 64 bits.

**Complexity boxes.** The scan is O(n^2). Flags are O(n) time and O(n) memory, sorting is O(n log n). We cannot beat O(n) time, since any chart seat we skip could hide a lost one. For O(1) memory we need a fixed number of running values that we can update as we read; XOR (2 values: `both` and `g`) and sums (2 values: `s` and `t`) both fit.

## Writing The Solution

Read `n` and the chart. Compute `both` with 2 loops, `low = both & -both`, then `g` with 2 more loops, and print the 2 seats in order.

**C++.**

```cpp
int both = 0;
for (int k = 1; k <= n; k++) both ^= k;
for (int v : b) both ^= v;
int low = both & -both;
int g = 0;
for (int k = 1; k <= n; k++) {
    if (k & low) g ^= k;
}
for (int v : b) {
    if (v & low) g ^= v;
}
int p = g, q = both ^ g;
if (p > q) swap(p, q);
cout << p << ' ' << q << '\n';
```

`int` is enough everywhere: XOR never makes a number bigger than `2^18`, since every seat is below `2^18 = 262144`. `both & -both` is fine for any positive `int`.

**Java.**

```java
int both = 0;
for (int k = 1; k <= n; k++) both ^= k;
for (int v : b) both ^= v;
int low = both & -both;
int g = 0;
for (int k = 1; k <= n; k++) {
    if ((k & low) != 0) g ^= k;
}
for (int v : b) {
    if ((v & low) != 0) g ^= v;
}
int p = g, q = both ^ g;
if (p > q) { int t = p; p = q; q = t; }
System.out.println(p + " " + q);
```

In Java the test must be `(k & low) != 0`: an `int` is not a boolean. Also mind the brackets: `k & low != 0` would be read as `k & (low != 0)` and does not compile, which is a good thing.

Our programs keep the chart in an array `b`, because they read it twice: once for `both` and once for `g`. That array is the input itself, the read-only list of the interview question, and we never write to it. The extra memory we add on top is a few `int`s. If the chart could be read only once, the second pass would be impossible, because `low` is known only after the first pass; the interview follow-ups below show a way around that.

Sanity checks before submitting:

- **Do the loops over seats run from 1 to `n`, both ends included?** Missing seat `n` breaks Example 3.
- **Do we loop over exactly `n - 2` chart numbers?** Reading `n` numbers would wait for input that never comes.
- **Is the split bit taken from `both`, not fixed to 1?** Example 1 catches a fixed parity bit.
- **Are the 2 answers printed smaller first?** Example 2 catches the other order.
- **If you used sums of squares: are the squares computed in 64 bits?** `(long) k * k`, not `k * k`.

[[code-tabs]]

The C++ and Java code match step by step. The Python version is the same 4 loops with Python's `^` and `&`; Python integers never overflow, so the sum of squares method would also be safe there. The C version uses `scanf` and the same bit tricks; the JavaScript version works because its bitwise operators use 32-bit integers, and every seat number fits.

## Testing / Reflection

Let's run the code on Sample 1, `n = 6`, chart `6 1 4 2`. Watch `both` become 6, the split bit become 2, and the group XOR `g` settle on 3.

[[visual:lost-seats-dry-run]]

The seats with bit 2 are 2, 3 and 6, and the chart seats with bit 2 are 6 and 2. They pair up and cancel except for 3. The other lost seat is `6 ^ 3 = 5`, and `3 5` is printed.

**Time complexity:** O(n). 4 loops, 2 over the `n` seats and 2 over the `n - 2` chart numbers, each doing 1 XOR and maybe 1 bit test. For `n = 1.4 · 10^5` that is about `5.6 · 10^5` simple steps, against about `10^10` for the scan.

**Space complexity:** O(1) extra: `both`, `low`, `g`, `p` and `q`. The chart itself is stored in an array of `n - 2` numbers, which is the input.

Interesting observations:

- **XOR is addition without carries.** That is why it never overflows and why `a ^ a = 0`: each bit is added mod 2.
- **`x ^ y` marks the bits where `x` and `y` differ.** Any 1 bit of it separates them. The lowest is just the cheapest to compute.
- **Duplicates always fall on the same side of a split.** A number and its copy have the same bits, so a split by any bit keeps pairs together and lets them cancel.
- **2 unknowns need 2 independent facts.** Sum and sum of squares, or XOR and 1 bit of it. With 3 lost seats you need more: for example sums of first, second and third powers, or XOR with repeated splitting.
- **Order is part of the answer.** The group trick finds the 2 seats in an order that depends on bits, not on size. Sort them before printing.

How we tested it:

- The brute force (a set of chart seats and a scan of `1..n`) checked every small test.
- Lost seats of the same parity, including 2 even seats and 2 odd seats, catch the parity split.
- Lost seats like 4 and 8, or 8 and 16, whose lowest differing bit is high, check the general split bit.
- Neighbouring seats, the first 2 seats, the last 2 seats, seats 1 and `n`, and `n = 2` with an empty chart check the ends.
- Lost seats above 46340 catch an `int` square in the sum of squares method.
- Many tests where the group seat is the larger one catch printing in the wrong order.
- 1.4 · 10^5 seats make the per-seat scan of the chart run far over the time limit.

Common mistakes:

- Splitting on bit 1 (odd and even) instead of a 1 bit of `x ^ y`.
- Printing the group's seat first without comparing.
- Computing squares as `int` (`k * k`) before adding to a 64-bit sum.
- Loops over seats from 0 to `n - 1` instead of 1 to `n`.
- Writing `k & low != 0` in C++, where `!=` binds tighter than `&`, so it tests `k & 1` instead (and in Java it does not compile).
- Scanning the chart once per seat: correct but O(n^2).

Related problems in this chapter: `all-missing-badges` (every missing number, found with in-place marking), `cyclic-sort-roll-calls` (placing each value at its own index) and `duplicate-by-cycle-walk` (1 repeated value with O(1) memory and a read-only array, found with Floyd's walk). The S2 problem `missing-ticket` finds 1 missing number with a sum, the case this problem grows out of.

Interview follow-ups:

- **What if 1 seat is missing and 1 seat is listed twice?** XOR of everything is again `missing ^ repeated`, and the same split finds both; then 1 more pass over the chart tells you which of the 2 is the repeated one.
- **What if 3 seats are missing?** XOR gives `x ^ y ^ z`, which can be 0 even when they are different, so the simple split fails. Use sums of 1st, 2nd and 3rd powers with care for overflow, or flags if memory allows.
- **What if the chart arrives as a stream you can read only once?** Keep `both` and, for each of the 18 bits, a separate XOR of the numbers that have that bit. At the end choose `low` from `both` and use the matching group XOR. That is 19 numbers of memory, still O(1).
- **Every number appears twice except 2 that appear once; find them.** It is the same problem: the pairs cancel, the XOR is `x ^ y`, split by its lowest bit.
- **Why not sum and product?** `x · y` from the product of `1..n` divided by the product of the chart overflows almost at once: `20!` already passes `2^63 - 1`.

**Revision card:** XOR of `1..n` and the chart is `x ^ y`; `low = both & -both`; XOR only the numbers with bit `low` to get one lost seat `g`; the other is `both ^ g`; print the smaller first; O(n) time, O(1) memory; never split by parity, and compute squares in 64 bits if you use sums.

**When 1 summary number gives you a mix of 2 unknowns, look for a property that separates them, then summarize each side on its own.**
