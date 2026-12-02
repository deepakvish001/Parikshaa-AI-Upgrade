## Problem

**Given `q` masks `m`, print for each mask how many submasks it has, then all of them in decreasing order, ending with 0. A submask of `m` is a number `s` whose set bits are all set in `m` too.**

```
Input:
2
5
6

Output:
4
5 4 1 0
4
6 4 2 0
```

5 is `101` in base 2, with bits 0 and 2 set. Its submasks keep some of those 2 bits: `101 = 5`, `100 = 4`, `001 = 1` and `000 = 0`. That is `2^2 = 4` submasks. 6 is `110`, with bits 1 and 2, and its submasks are 6, 4, 2 and 0.

## Understand The Problem

In `menu-mask-decoder` we saw that a mask is a set: bit `i` is 1 when item `i` is in. Bits are numbered from 0 at the right. A **submask** is then simply a **subset**: `s` is a submask of `m` when every item in `s` is also in `m`. In bit language, `s` has no bit that `m` does not have, which we can test in 1 step: **`(s & m) == s`**. The AND keeps the bits of `s` that are also in `m`; if nothing was lost, `s` was inside `m`.

In the story, `m` is a combo pack of items, and a submask is a smaller pack made by taking some items out. Taking out none gives `m` itself, and taking out all gives the empty pack 0. Both count.

How many submasks are there? If `m` has `k` set bits, each of those `k` bits can independently stay or go, and every other bit must stay 0. So there are **exactly `2^k`** submasks, where `k` is the **popcount** of `m`, the number of its set bits. For `m = 0`, `k = 0` and there is `2^0 = 1` submask, 0 itself.

The details the output depends on:

- **Both ends are included:** `m` itself (the first one printed) and 0 (the last one).
- **Decreasing order.** The largest submask is `m`, and the smallest is 0.
- **2 lines per mask:** the count `2^k` on the first, the list on the second.
- **The total output is bounded.** The sum of `2^k` over all masks is at most `8 · 10^4`, so the output fits in the limit. A single mask can still have up to `2^16 = 65536` submasks.

The shape of the solution:

```
for each mask m: print 2^popcount(m) -> walk s = m, then the next smaller submask, ... down to 0 -> print them
```

> **Note:** "Submask" means "subset written as a mask". The test `(s & m) == s` says "s has no bit outside m", and a mask with `k` set bits has exactly `2^k` submasks, from `m` down to 0.

### Questions about the input

- How many masks? **From 1 to 2 · 10^4.**
- How large is a mask? **Below `2^20`,** so it has at most 20 bits and fits in an `int`.
- Can a mask be 0? **Yes.** Its only submask is 0.
- Can a mask have many submasks? **Yes, up to `2^16`,** because the total over all masks is at most `8 · 10^4`.

### Questions about the output

- What comes first for each mask? **The count,** on its own line.
- In what order are the submasks? **Strictly decreasing,** starting with `m` and ending with 0.
- Can several outputs be right? **No.** The order is fixed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's list a few by hand first.

**Example 1:** the masks 5 and 6 → `4` / `5 4 1 0` and `4` / `6 4 2 0`.

**Why this example?** 2 masks with 2 set bits each, so 4 submasks each. 5 has bit 0 set and 6 does not, so the lists look different although they have the same size. A program that forgets 0 prints only 3 numbers per list.

**Example 2:** the masks 0 and 8 → `1` / `0` and `2` / `8 0`.

**Why this example?** The empty mask has exactly 1 submask, itself. A mask with 1 set bit has 2: itself and 0. These are the smallest cases, and a loop that stops at `s > 0` prints nothing at all for 0.

**Example 3:** the mask 13 → `8` / `13 12 9 8 5 4 1 0`.

**Why this example?** 13 is `1101`, with 3 set bits that are not next to each other (bit 1 is a gap). Its 8 submasks show how the walk jumps over the gap: from 12 (`1100`) the next one is 9 (`1001`), not 11 (`1011`), because bit 1 is not in the mask.

Let's start from index 0 on Example 3 and find the submasks of 13 by the simple test, trying every `s` from 13 down to 0:

```
s:     13   12   11   10    9    8    7    6    5    4    3    2    1    0
s&13:  13   12    9    8    9    8    5    4    5    4    1    0    1    0
keep:  yes  yes  no   no   yes  yes  no   no   yes  yes  no   no   yes  yes
```

The kept ones are 13, 12, 9, 8, 5, 4, 1, 0: 8 of them, as `2^3` predicted. Notice that half the tries were wasted: 11, 10, 7, 6, 3 and 2 all have bit 1, which 13 does not have.

Observations:

- **The answers are exactly the numbers with no bit outside `m`.** There are `2^popcount(m)` of them.
- **Trying every `s` below `m` wastes work** whenever `m` has gaps, and it wastes a lot when `m` is large with few bits: `m = 2^19` has only 2 submasks but `2^19 + 1` candidates.
- **We want a way to jump straight from 1 submask to the next smaller one,** so that the work equals the size of the answer.

### Brute force

The plain way is the table above, written as code:

```
for s = m down to 0:
    if (s & m) == s: print s
```

It is correct: it tries every candidate and keeps exactly the submasks, and the loop goes downwards, so they come out in decreasing order.

How slow is it? A mask costs `m + 1` tries, whatever its number of submasks. A mask like `2^19 + 1` costs about `5 · 10^5` tries to find 4 submasks. With `2 · 10^4` such masks, that is about `10^10` tries, and with masks near `2^20` it is about `2 · 10^10`. That is many seconds even in C++. The waste is in the candidates that have a bit outside `m`. This is the brute force we use to check the small tests, `brute.py`.

### Optimal

Here is the trick of this lesson. Suppose `s` is a submask of `m`. **The next smaller submask is `(s - 1) & m`.**

Why? Look at what `s - 1` does in binary. Subtracting 1 finds the **lowest set bit** of `s`, turns it to 0, and turns **every bit below it** to 1. The bits above it do not change. For example, `12 - 1`: `1100` becomes `1011`.

Then `& m` throws away every bit that is not in `m`. The bits above the old lowest bit were a submask's bits, so they are in `m` and stay. The old lowest bit is now 0. And the bits below it, which were all set to 1, are cut down to exactly the bits of `m` in that range, which is the largest value those low bits can have while staying inside `m`.

So `(s - 1) & m` keeps the high part of `s`, drops its lowest bit, and fills everything below with the most it can. That is precisely **the largest submask of `m` that is smaller than `s`**. Repeat it, and you visit every submask in decreasing order, with no wasted step.

Let's walk Example 3, `m = 13 = 1101`.

- `s = 13 = 1101`. Print 13. `s - 1 = 1100`, `& 1101 = 1100 = 12`.
- `s = 12 = 1100`. Print 12. `s - 1 = 1011`, `& 1101 = 1001 = 9`. Bit 1 of `1011` was thrown away: this is the jump over the gap.
- `s = 9 = 1001`. Print 9. `s - 1 = 1000`, `& 1101 = 1000 = 8`.
- `s = 8 = 1000`. Print 8. `s - 1 = 0111`, `& 1101 = 0101 = 5`.
- `s = 5 = 0101`. Print 5. `s - 1 = 0100`, `& 1101 = 4`.
- `s = 4 = 0100`. Print 4. `s - 1 = 0011`, `& 1101 = 0001 = 1`.
- `s = 1`. Print 1. `s - 1 = 0`, `& 1101 = 0`.
- `s = 0`. Print 0, and **stop**.

That is `13 12 9 8 5 4 1 0`, exactly the list from the slow table, in 8 steps instead of 14.

Now the most important detail: **where to stop**. The usual way to write this loop is

```cpp
for (int s = m; s > 0; s = (s - 1) & m) { ... }
```

and it is the right loop when you want the **non-empty** submasks. But it stops *before* handling 0. Here 0 must be printed. And if we just let the loop run on past 0, `(0 - 1) & m = -1 & m = m`, so it would start again from the top, forever. The clean way is to print `s` first, and only then check whether it was 0:

```cpp
int s = m;
while (true) {
    print(s);
    if (s == 0) break;
    s = (s - 1) & m;
}
```

This handles `m = 0` too: it prints 0 once and stops. The count we print first is `1 << popcount(m)`.

**Why is it correct?** We showed that `(s - 1) & m` is the largest submask below `s`. Starting from `m`, the largest submask of all, each step moves to the next one down, so the walk visits every submask exactly once, in decreasing order, and reaches 0, the smallest. We print `s` before testing for 0, so 0 is printed too, and then we stop.

How fast is it? Each submask costs 1 step, so a mask with `k` set bits costs `2^k` steps. Over all masks that is at most the total bound, `8 · 10^4`. The work is exactly the size of the output.

Now the tempting wrong turns.

**Wrong turn 1: stopping at `s > 0`.** This is the famous form of the loop, and many people copy it without thinking about 0. On Example 1 it prints `5 4 1` and `6 4 2`, with counts 3 and 3. **But this gives the wrong answer!** And for the mask 0 it prints an empty list. The lesson: the `s > 0` loop lists the non-empty submasks. When the empty set counts, print first, then test for 0.

**Wrong turn 2: the right submasks in the wrong order.** Another correct way to make all subsets: put the positions of the set bits in a list, and for `t` from 0 to `2^k - 1`, spread the bits of `t` over those positions. For 13 the positions are 0, 2, 3, and `t = 0, 1, 2, ...` gives `0, 1, 4, 5, 8, 9, 12, 13`. Every submask is there, but in **increasing** order. The statement asks for decreasing. The lesson: when the order is part of the output, check it, not just the set. (Reversing the list would fix this method.)

**Wrong turn 3: scanning every number below `m`.** It is correct, so it passes the small tests. But a test with `2 · 10^4` masks like `2^19 + 1` makes it try about `10^10` numbers to print `8 · 10^4` submasks. The lesson: count the work in candidates tried, not in answers found.

> **Note:** `(s - 1) & m` is the next smaller submask because `s - 1` clears the lowest set bit and fills the bits below it with 1s, and `& m` cuts those 1s down to the bits of `m`. Remember the stop rule: with `s > 0` you get the non-empty submasks; print before testing to include 0.

**C++: print first, then step.**

```cpp
out += to_string(1 << __builtin_popcount(m)) + "\n";
int s = m;
while (true) {
    out += to_string(s);
    if (s == 0) break;
    out += ' ';
    s = (s - 1) & m;
}
out += '\n';
```

`__builtin_popcount` counts the set bits of an `int`. The space is added only when another number follows, so the line has no trailing space.

**Java: the same.**

```java
out.append(1 << Integer.bitCount(m)).append('\n');
int s = m;
while (true) {
    out.append(s);
    if (s == 0) break;
    out.append(' ');
    s = (s - 1) & m;
}
out.append('\n');
```

`Integer.bitCount` is Java's popcount. The brackets in `(s - 1) & m` are not needed in C++ or Java, because `-` binds tighter than `&`, but they make the intent clear.

## Writing The Solution

Sanity checks first:

- Is the count `1 << popcount(m)`, so that `m = 0` gives 1?
- Does the walk start at `s = m`?
- Is the step `(s - 1) & m`?
- Is `s` printed **before** the test `s == 0`, so 0 is printed and the loop stops?
- Is there exactly 1 space between numbers, and none at the end?
- Is all the output collected in a buffer?

[[code-tabs]]

All 5 programs print the count, then walk `s = m`, print, stop after 0, and otherwise step to `(s - 1) & m`. Python counts the set bits with `bin(m).count("1")`. C and JavaScript count them with the loop `t &= t - 1`, which clears the lowest set bit each time, the same fact the walk is built on. JavaScript's `&` works on 32-bit integers, which is exact for masks below `2^20`.

## Testing / Reflection

Let's run the code on Example 1 and watch each step jump to the next submask.

[[visual:submask-walk-dry-run]]

For 5 the walk goes 5, 4, 1, 0, and for 6 it goes 6, 4, 2, 0. Each step is 1 subtraction and 1 AND, and the last step lands on 0, which is printed before the loop stops.

**Time complexity:** O(2^k) for a mask with `k` set bits, so O(total submasks + q) overall, at most about `9 · 10^4` steps here. The scan over every `s` below `m` costs `m + 1` per mask, up to `2 · 10^10` in total.

**Space complexity:** O(1) besides the output buffer.

Interesting observations:

- **`s - 1` clears the lowest set bit and sets every bit below it.** Combined with `& m`, that gives the next smaller submask.
- **The walk does exactly 1 step per answer.** No candidate is wasted.
- **A mask with `k` set bits has `2^k` submasks,** independent of where the bits are and how large `m` is.
- **The loop form decides whether 0 is included.** `s > 0` excludes it; print-then-test includes it.
- **Without a stop, the walk is a cycle:** after 0 it comes back to `m`, because `-1 & m = m`.

How we tested it:

- The brute force, which tries every `s` from `m` down, checked every small test.
- Masks of 0, single-bit masks and the samples catch a loop that stops before 0.
- Masks with many bits, such as a single mask with 16 bits, catch the increasing order.
- Tests with `2 · 10^4` masks that have a high bit but few set bits make the full scan do billions of steps.
- The largest output has 1 mask with `2^16` submasks.

Common mistakes:

- Using `for (s = m; s > 0; ...)` and losing 0.
- Letting the loop run on after 0, which never stops.
- Printing the count as `popcount(m)` instead of `2^popcount(m)`.
- Printing the submasks in increasing order.
- Scanning every number from `m` down to 0.

Related problems in this chapter: `menu-mask-decoder` (reading 1 mask as a set), `tiffin-pack-best-taste` (all `2^n` subsets of the items at once, with their sums), and `panel-switch-fewest-presses` (all subsets of switches, built from smaller ones with the lowest set bit).

Interview follow-ups:

- **What if you need the submasks in increasing order?** Walk with `s = (s - m) & m`, starting from 0, until you return to 0: it is the mirror image of the same trick. Or collect them and reverse.
- **What if you need only the submasks with exactly `j` set bits?** Walk all of them and filter by popcount; the cost is still `2^k`.
- **How much work is it to walk the submasks of every mask from 0 to `2^n - 1`?** Each of the `n` bits is either outside the mask, in the mask but not in the submask, or in both: 3 choices, so `3^n` pairs in total. For `n = 20` that is about `3.5 · 10^9`, which is why later chapters bring faster tools.
- **How do you list the supermasks of `m` inside `n` bits, the masks that contain `m`?** Walk `t = (t + 1) | m` from `m` up to `2^n - 1`, which adds 1 and then forces the bits of `m` back on.

**Revision card:** submask: `(s & m) == s`; a mask with `k` set bits has `2^k`; walk `s = m`, then `s = (s - 1) & m` (next smaller submask: clear the lowest bit, fill below, cut to `m`); print before testing `s == 0` to include 0; O(2^k).

**The work should match the answer: `(s - 1) & m` jumps straight to the next submask, and the loop's last test decides whether the empty set is in.**
