## Problem

**Given `n` readings `a[1..n]` and `q` questions `l r`, print for each question 2 numbers: the XOR of the readings `l` to `r`, and the XOR of all the other readings. The XOR of no readings is 0.**

```
Input:
6
5 3 6 1 7 2
4
2 4
1 6
3 3
5 6

Output:
4 0
4 0
6 2
5 1
```

For `2 4` the block is `3 ^ 6 ^ 1 = 4`, and the rest is readings 1, 5 and 6: `5 ^ 7 ^ 2 = 0`. For `1 6` the block is the whole log, which also XORs to 4, and the rest is empty, so it is 0. For `3 3` the block is the single reading 6, and the rest is `5 ^ 3 ^ 1 ^ 7 ^ 2 = 2`. For `5 6` the block is `7 ^ 2 = 5`, and the rest is `5 ^ 3 ^ 6 ^ 1 = 1`.

## Understand The Problem

Let's first be sure what XOR does, because the whole solution rests on 2 of its properties.

The XOR of 2 numbers works bit by bit. Bits are numbered from 0 at the right (bit 0 is the 1s digit). **Bit `b` of `x ^ y` is 1 exactly when bit `b` of `x` and bit `b` of `y` differ.** So `5 ^ 3`: 5 is `101`, 3 is `011`; bit 0 is 1 and 1, same, so 0; bit 1 is 0 and 1, different, so 1; bit 2 is 1 and 0, different, so 1. The result is `110`, which is 6.

The XOR of many numbers is the same thing applied again and again, and the order does not matter. A neat way to see a long XOR: **bit `b` of the result is 1 exactly when an odd number of the inputs have bit `b` set.** Each 1 flips the bit, and an even number of flips cancel out.

The 2 properties we will lean on:

- **`x ^ x = 0`.** Every bit is the same as itself, so nothing differs. A value XORed with itself vanishes.
- **`x ^ 0 = x`.** XOR with 0 changes nothing. That is why the XOR of no readings is 0: 0 is the "do nothing" value of XOR, the way 0 is for addition.

Put them together and you get the key fact: **XOR is its own undo.** If `c = x ^ y`, then `c ^ y = x ^ y ^ y = x ^ 0 = x`. You remove `y` from a XOR by XORing `y` again. For a sum you would subtract; for a XOR you XOR.

Now the task. For each question we need 2 things:

- **The block:** `a[l] ^ a[l + 1] ^ ... ^ a[r]`. Note that both ends are included, and that `l = r` is a block of 1 reading.
- **The rest:** the XOR of readings `1 .. l - 1` and `r + 1 .. n`. When the block is the whole log, the rest has no readings, and its XOR is 0.

You may have met the plain block XOR before, in the prefix sums chapter. This problem adds the second number, and the second number is where the "XOR is its own undo" fact really shines.

The shape of the solution:

```
read a -> build px[0..n] once -> for each question: block from 2 prefix values -> rest from the total and the block
```

> **Note:** XOR has no "minus". To take a part out of a XOR, XOR the part again. Any habit from sums, like `total - part`, must be translated to `total ^ part`.

### Questions about the input

- How many readings? **From 1 to 10^5.**
- How big is a reading? **From 0 to `2^30 - 1`.** A XOR of such values never has a bit at position 30 or above, so it stays below `2^30` and fits in a 32-bit `int`. No overflow is possible, ever, because XOR never carries.
- How many questions? **From 1 to 10^5.**
- Are the positions 1-based? **Yes,** readings are numbered from 1 to `n`, and `1 ≤ l ≤ r ≤ n`.

### Questions about the output

- How many lines? **Exactly `q`,** each with 2 numbers separated by a space.
- Can the block or the rest be 0? **Yes.** The rest is 0 when the block is the whole log. But either number can also be 0 when it is not empty: `3 ^ 3 = 0`, and the rest in the first question above is 0 too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** readings `5 3 6 1 7 2`, questions `2 4`, `1 6`, `3 3`, `5 6` → `4 0`, `4 0`, `6 2`, `5 1`.

**Why this example?** It has a block in the middle whose rest is 0 even though the rest is not empty, the whole log (an empty rest), a block of 1 reading, and a block at the right end. It has questions that start at 1 and ones that do not.

**Example 2:** 1 reading `9`, the question `1 1` → `9 0`.

**Why this example?** The smallest log. The block is the whole log and the rest is empty. A program that looks at position `l - 1 = 0` wrongly, or that reads 1 box past the end, shows itself here.

**Example 3:** readings `8 8 8 8`, questions `1 2`, `2 4`, `1 4` → `0 0`, `8 8`, `0 0`.

**Why this example?** Equal readings cancel in pairs. A block of 2 eights is 0, a block of 3 is 8. The total is 0, so the rest is always equal to the block. And a program that computes the rest as `total - block` prints `-8` for `2 4`, a number no XOR can ever be.

Let's start from index 0 on Example 1, for the question `2 4`, and do it by hand in binary.

```
a[2] = 3 = 011
a[3] = 6 = 110
a[4] = 1 = 001
```

Bit 0: readings 3 and 1 have it, 2 of them, even, so 0. Bit 1: readings 3 and 6 have it, even, so 0. Bit 2: only 6 has it, odd, so 1. The block is `100`, which is 4. The rest is `5 ^ 7 ^ 2`: `101`, `111`, `010`. Bit 0: 5 and 7, even, 0. Bit 1: 7 and 2, even, 0. Bit 2: 5 and 7, even, 0. The rest is 0. That is the first line, `4 0`.

Observations:

- **Every question needs a XOR over a range,** and the ranges overlap a lot from question to question.
- **The whole log XOR, the total, is the same for every question.** And the block and the rest together are the whole log.
- **So `block ^ rest = total`,** and by the undo rule, **`rest = total ^ block`**. Once we have the block, the rest costs 1 more XOR.
- **The values never grow,** so there is nothing to worry about with overflow.

### Brute force

The plain way does exactly what the question says: walk over the whole log, XOR every reading inside the block into 1 variable and every reading outside it into another.

```
for each question (l, r):
    inside = 0, rest = 0
    for i = 1 to n:
        if l <= i <= r: inside = inside ^ a[i]
        else:           rest = rest ^ a[i]
    print inside, rest
```

This is clearly correct: every reading lands in exactly 1 of the 2 groups.

How slow is it? Each question walks all `n` readings, so it costs `n · q` steps. At the limits that is `10^5 · 10^5 = 10^10` XORs. Even at 10^9 simple steps per second in C++ that is about 10 seconds, against a limit of 1 second. And it is pure repetition: question after question, we XOR the same readings again. This is the brute force we use to check the small tests, `brute.py`.

### Optimal

The repetition is the same one you met with sums, and the cure is the same: a **prefix array**, but with XOR in place of plus. Let

```
px[0] = 0
px[i] = px[i - 1] ^ a[i]      // px[i] = a[1] ^ a[2] ^ ... ^ a[i]
```

`px[i]` is the XOR of the first `i` readings, and `px[0]`, the XOR of no readings, is 0.

Now look at `px[r] ^ px[l - 1]`. The first holds readings `1 .. r`, the second holds readings `1 .. l - 1`. Readings `1 .. l - 1` appear in **both**, so each of them appears twice in the XOR, and `x ^ x = 0` removes them. Readings `l .. r` appear only in `px[r]`, once, so they stay. So:

```
block = px[r] ^ px[l - 1]
rest  = px[n] ^ block
```

The second line is the undo rule again: `px[n]` is the whole log, and XORing the block a second time cancels the block's readings, leaving exactly the rest. For the whole log, `block = px[n]`, and `rest = px[n] ^ px[n] = 0`, the empty XOR, as the statement wants. No special case is needed.

It looks almost the same as the sum version, `pre[r] - pre[l - 1]`. The difference is only the operator, and the reason is the same: "both ends minus the common prefix". For a sum, the common prefix is removed by subtracting. For a XOR, it is removed by XORing, because XORing twice is the same as not at all.

Let's walk Example 1. The readings are `5 3 6 1 7 2`.

```
i:      0   1   2   3   4   5   6
a[i]:   -   5   3   6   1   7   2
px[i]:  0   5   6   0   1   6   4
```

Check a few: `px[2] = 5 ^ 3 = 6`, `px[3] = 6 ^ 6 = 0` (readings 1 to 3 cancel completely), `px[6] = 6 ^ 2 = 4`. The total is `px[6] = 4`.

- `2 4`: block `px[4] ^ px[1] = 1 ^ 5 = 4`, rest `4 ^ 4 = 0`. Print `4 0`.
- `1 6`: block `px[6] ^ px[0] = 4 ^ 0 = 4`, rest `4 ^ 4 = 0`. Print `4 0`.
- `3 3`: block `px[3] ^ px[2] = 0 ^ 6 = 6`, rest `4 ^ 6 = 2`. Print `6 2`.
- `5 6`: block `px[6] ^ px[4] = 4 ^ 1 = 5`, rest `4 ^ 5 = 1`. Print `5 1`.

These are the 4 expected lines. Notice `px[3] = 0`: a prefix can be 0 without the readings being 0. That is normal for XOR and harmless for us.

**Why is it correct?** By induction, `px[i]` is the XOR of readings `1 .. i` for every `i` from 0 to `n`. In `px[r] ^ px[l - 1]`, each reading with index below `l` appears twice and cancels, each reading from `l` to `r` appears once, and no other reading appears. XOR does not care about the order, so the result is exactly the block. The block and the rest split the log into 2 groups, so `block ^ rest = px[n]`. XOR both sides with the block: `rest = px[n] ^ block`.

Now the tempting wrong turns, each of which a test catches.

**Wrong turn 1: `px[r] ^ px[l]`.** It looks symmetric and it is 1 character shorter. On the question `2 4` it gives `px[4] ^ px[2] = 1 ^ 6 = 7`, not 4. **But this gives the wrong answer!** `px[l]` already contains reading `l`, so XORing it cancels reading `l` out of the block: the program computes readings `l + 1 .. r`. The test from the sum chapter works here too: "is the first reading of the block inside?". `px[l - 1]` stops just before reading `l`, so reading `l` stays in.

**Wrong turn 2: a 0-based prefix with no "empty" box.** Some people build `P[i] = a[0] ^ ... ^ a[i]` in a 0-based list, with no box for "nothing", and answer `P[r - 1] ^ P[l - 2]`. For `l ≥ 2` that is correct. For `l = 1` it reads `P[-1]`. In C++ or Java that is out of bounds. In Python it is worse: it is *quietly allowed*, and `P[-1]` is the last box, the XOR of the whole log. So `1 6` gives `4 ^ 4 = 0` instead of 4. The lesson: give the prefix array a box 0 that holds the empty XOR, 0, and every question, including those that start at 1, uses the same formula.

**Wrong turn 3: `rest = total - block`.** After so many prefix-sum problems, the hand writes the minus by itself. On Example 1 it even works for the first 2 questions, since `4 - 4 = 0`. But for `3 3` it gives `4 - 6 = -2`, and on Example 3, `0 - 8 = -8`. A XOR of non-negative numbers is never negative, so any negative output is a clear sign of this bug. The lesson: XOR is not addition, and its undo is XOR, not minus.

> **Note:** Prefix XOR, `px[r] ^ px[l - 1]`, works for the same reason as prefix sums: the common prefix cancels. It works because XOR can be undone (by XOR). It would **not** work for AND or OR, which cannot be undone: once a bit is 1 in an OR, no later value can take it back.

**C++: the prefix array and 2 XORs per question.**

```cpp
vector<int> px(n + 1, 0);
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i];
}
int total = px[n];
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    int inside = px[r] ^ px[l - 1];
    int rest = total ^ inside;
    out += to_string(inside) + " " + to_string(rest) + "\n";
}
```

`int` is enough: the values are below `2^30`, and XOR never makes a number larger than its largest bit allows.

**Java: the same.**

```java
int[] px = new int[n + 1];
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i];
}
int total = px[n];
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    int inside = px[r] ^ px[l - 1];
    int rest = total ^ inside;
    out.append(inside).append(' ').append(rest).append('\n');
}
```

A new `int[]` in Java is filled with 0, so `px[0] = 0` comes for free.

## Writing The Solution

Sanity checks first:

- Does `px` have `n + 1` boxes, with `px[0] = 0`?
- Is the block `px[r] ^ px[l - 1]`, so that reading `l` is inside?
- Is the rest `px[n] ^ block`, with XOR and not minus?
- Does the whole log give a rest of 0 without any special case?
- Is the output collected in a buffer, so up to 10^5 lines are printed fast?

[[code-tabs]]

All 5 programs build the prefix XOR in 1 pass and answer each question with 2 XORs. Python reads all tokens at once with `sys.stdin.buffer.read().split()`, which is much faster than `input()` for 10^5 lines. JavaScript's `^` works on 32-bit integers, which is exact here because every value is below `2^30`; it stores `px` in an `Int32Array`. Java reads with the `In` class, because `Scanner` is too slow for 3 · 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the prefix XOR grow, then each question take 2 XORs.

[[visual:range-xor-dry-run]]

The prefix values are `0 5 6 0 1 6 4`. The 4 questions then read 2 boxes each, and the rest is the total, 4, XORed with the block.

**Time complexity:** O(n + q). Building `px` is `n` XORs, and each question is 2 XORs. At the limits, about `3 · 10^5` operations, against `10^10` for the brute force.

**Space complexity:** O(n) for the prefix array.

Interesting observations:

- **XOR is its own inverse.** `x ^ x = 0` and `x ^ 0 = x`, so XORing a value again removes it.
- **Prefix XOR is prefix sum with a different operator.** The formula `px[r] ^ px[l - 1]` has the same shape as `pre[r] - pre[l - 1]`.
- **The complement is free.** `rest = total ^ block`, because block and rest make up the whole.
- **XOR never overflows.** It works bit by bit with no carry, so the result never needs more bits than the inputs.
- **A prefix value of 0 is normal.** `px[3] = 0` in Example 1 without any reading being 0.

How we tested it:

- The brute force, which XORs both groups from scratch, checked every small test.
- Many questions with `l = 1` catch `px[r] ^ px[l]` and the Python `P[-1]` wrap.
- Questions with `l = r` check blocks of 1 reading.
- Logs where every reading is the same value, or where the second half repeats the first, make the total 0 and many blocks 0, and they make `total - block` negative.
- Logs of powers of two make every bit of the answer depend on 1 reading.
- The largest tests have 10^5 readings and many questions, for speed.

Common mistakes:

- Using `px[r] ^ px[l]` and losing reading `l`.
- Building a prefix with no box 0, then reading `P[l - 2]` for `l = 1`.
- Computing the rest with `total - block`.
- Using `px[r] - px[l - 1]` for the block, mixing the sum and XOR formulas.
- Reading 10^5 lines with a slow reader.

Related problems in this chapter: `xor-from-l-to-r` (a XOR of the numbers `l .. r` themselves, with no array, up to 10^18), `stretches-with-even-xor-bits` (count the blocks whose XOR has an even number of set bits, using prefix values of the parity), and `xor-of-every-stretch` (the XOR of the XORs of all blocks).

Interview follow-ups:

- **What if a reading can change between questions?** The prefix array would need `O(n)` updates per change. A Fenwick tree with XOR instead of plus handles both in `O(log n)`, because XOR can be undone just like addition.
- **What if you are asked for the AND of a block?** AND cannot be undone, so prefix arrays do not work. You would count, for each bit, how many readings in the block have it (a prefix count per bit): the bit is in the AND only if all of them do.
- **How do you find 2 blocks with the same XOR?** Same XOR for `l1..r1` and `l2..r2` means `px[r1] ^ px[l1 - 1] = px[r2] ^ px[l2 - 1]`, so you look for equal pairs of prefix values, often with a hash map.
- **Is there a block with XOR 0?** Exactly when 2 prefix values are equal, `px[i] = px[j]` for some `i < j`: then readings `i + 1 .. j` XOR to 0. Note that `px[0] = 0` takes part.

**Revision card:** `px[0] = 0`, `px[i] = px[i - 1] ^ a[i]`; block `l..r` = `px[r] ^ px[l - 1]`; rest = `px[n] ^ block` (XOR, never minus); empty XOR is 0; `int` is enough; O(n + q).

**XOR undoes itself: build the prefix once, cancel the common part with a second XOR, and get the complement for free from the total.**
