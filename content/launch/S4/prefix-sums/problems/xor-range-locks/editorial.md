## Problem

**Given `n` lock codes `a[1..n]` and `q` questions `(l, r)`, print the bitwise XOR `a[l] ^ a[l + 1] ^ ... ^ a[r]` for each question.**

```
Input:
5 3
5 3 6 2 7
1 3
2 4
3 5

Output:
0
7
3
```

Lockers 1 to 3 give `5 ^ 3 ^ 6`. First `5 ^ 3 = 6`, then `6 ^ 6 = 0`, so the key is 0. Lockers 2 to 4 give `3 ^ 6 ^ 2 = 7`, and lockers 3 to 5 give `6 ^ 2 ^ 7 = 3`.

## Understand The Problem

Let's not jump to code. This problem looks like the range sum of the lesson, with one change: the operation is XOR, not `+`. Before we copy the range-sum formula, we must check that it still works for XOR. That check is the whole problem.

First, what XOR does. It works on each bit on its own. For 1 bit:

```
0 ^ 0 = 0
0 ^ 1 = 1
1 ^ 0 = 1
1 ^ 1 = 0
```

So a bit of `x ^ y` is 1 exactly when the 2 bits **differ**. For whole numbers, line up the bits and apply this rule to each column. For example, `5 = 101` and `3 = 011` in binary. Column by column: `1 ^ 0 = 1`, `0 ^ 1 = 1`, `1 ^ 1 = 0`. So `5 ^ 3 = 110 = 6`.

The facts we will need:

- **`x ^ 0 = x`.** XOR with 0 changes nothing, like adding 0.
- **`x ^ x = 0`.** A number XOR itself is 0, because every bit meets an equal bit.
- **Order does not matter.** `x ^ y = y ^ x`, and `(x ^ y) ^ z = x ^ (y ^ z)`, so a XOR of many codes can be done in any order.
- **For one column of bits, the XOR of many numbers is 1 exactly when an odd number of them have a 1 there.** Each pair of 1s cancels to 0.

The details of the task:

- **The block includes both ends.** Lockers 2 to 4 means lockers 2, 3 and 4.
- **The lockers are numbered from 1.** In code, the array is 0-based, so locker `i` is `a[i - 1]`.
- **A block of 1 locker has the key `a[l]`.** XOR of 1 number is that number.
- **Many questions, one row of lockers that never changes.**

The shape of the solution:

```
read n, q and a -> prepare something once -> for each question (l, r): print a[l] ^ ... ^ a[r]
```

> **Note:** XOR is everywhere in coding rounds: finding the 1 number without a pair, swapping without a temporary, checksums, and parity. Learn its 4 facts above by heart, and test them on small numbers like `5 ^ 3` before you trust them.

### Questions about the input

- How many lockers? **From 1 to 4 · 10^4.**
- How big is a code? **From 0 to 2^30 − 1 = 1073741823.** Every code fits in 30 bits.
- Can a code be 0? **Yes.** A code 0 changes nothing in a XOR.
- Can codes repeat? **Yes,** and equal codes cancel each other.
- How many questions? **From 1 to 3 · 10^4,** always with `1 ≤ l ≤ r ≤ n`.

### Questions about the output

- How many lines? **Exactly `q`,** in the order of the questions.
- How big can a key be? **Below 2^30.** XOR never makes a bit that none of the codes has, so if every code fits in 30 bits, so does every key. An `int` (up to 2^31 − 1) is enough; we never need 64 bits here, unlike a range sum of the same codes.
- Can a key be 0? **Yes,** for example when the same code appears 2 times in the block.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's open a few blocks by hand.

**Example 1:** codes `5 3 6 2 7`, questions `(1, 3)`, `(2, 4)`, `(3, 5)` → `0`, `7`, `3`.

**Why this example?** The codes are small, so we can check each XOR in binary. The first key is 0 although no code is 0: `5 ^ 3 = 6` cancels with the 6 that follows. And the 3 blocks overlap, so we can see how much work repeats.

**Example 2:** codes `12 10 12 7`, questions `(1, 1)`, `(1, 3)`, `(2, 4)` → `12`, `10`, `1`.

**Why this example?** A block of 1 locker, and a block that starts at locker 1. In block `(1, 3)` the 2 codes 12 cancel, which shows `x ^ x = 0` at work.

**Example 3:** codes `1073741823 536870912 1`, questions `(1, 3)`, `(2, 2)` → `536870910`, `536870912`.

**Why this example?** The first code has all 30 bits set, the largest code there is. XOR clears bit 29 and bit 0, but an OR of the same codes would keep all 30 bits and print 1073741823. It separates XOR from OR.

Let's start from index 0 and do the question `(2, 4)` of Example 1 slowly. Locker 2 is `a[1] = 3`, locker 3 is `a[2] = 6`, locker 4 is `a[3] = 2`:

- key = 0.
- key = `0 ^ 3 = 3` (binary `011`).
- key = `3 ^ 6`: `011 ^ 110 = 101 = 5`.
- key = `5 ^ 2`: `101 ^ 010 = 111 = 7`.

The key is 7. Starting the key at 0 is right, because `0 ^ x = x`. This is the same as starting a sum at 0.

Observations:

- **One question is easy.** Start at 0 and XOR the codes of the block.
- **The questions share work.** Blocks `(2, 4)` and `(3, 5)` both XOR lockers 3 and 4.
- **The worst case is large.** 3 · 10^4 questions, each covering 4 · 10^4 lockers.
- **XOR behaves like `+` in the ways that matter.** It has a "nothing" value (0, like 0 for `+`), any order works, and every value can be undone. For `+` the undo is subtraction. For XOR the undo is XOR itself, because `(x ^ y) ^ y = x ^ (y ^ y) = x ^ 0 = x`.

That last observation tells us the prefix idea of the lesson should carry over. Let's first count the plain way.

### Brute force

```
for each question (l, r):
    key = 0
    for j from l to r:
        key = key ^ a[j]
    print key
```

It is correct: it XORs exactly the codes of the block, in order, starting from 0.

The cost is the total length of all blocks. A block can have 4 · 10^4 lockers, and there are 3 · 10^4 questions, so up to 4 · 10^4 · 3 · 10^4 = 1.2 · 10^9 XOR steps. That is too slow for Python by far, and risky for every language within 1 or 2 seconds. Our `brute.py` uses this idea to check the small tests.

**Complexity boxes.** The brute force is O(n · q). The better box is O(n + q): one pass to build a table, then O(1) per question. For range sums, that table is the prefix sum. Let's build the same thing with XOR.

### Optimal

Define `px[i]` as the XOR of the **first `i` codes**, with `px[0] = 0` for "no codes yet":

```
px[0] = 0
px[i] = px[i - 1] ^ a[i]
```

For Example 1:

```
i:      0  1  2  3  4  5
a[i]:      5  3  6  2  7
px[i]:  0  5  6  0  2  5
```

Check one: `px[3] = px[2] ^ a[3] = 6 ^ 6 = 0`.

Now the key step. For a range sum, `pre[r] - pre[l - 1]` works because `pre[r]` is "lockers 1..`l - 1`" plus "lockers `l..r`", and subtraction removes the first part. For XOR:

```
px[r]     = (a[1] ^ ... ^ a[l - 1]) ^ (a[l] ^ ... ^ a[r])
px[l - 1] = (a[1] ^ ... ^ a[l - 1])
```

XOR the 2 together. The part `a[1] ^ ... ^ a[l - 1]` appears 2 times, and `x ^ x = 0` removes it. What is left is exactly the block:

```
a[l] ^ ... ^ a[r] = px[r] ^ px[l - 1]
```

Let's check Example 1:

- `(1, 3)`: `px[3] ^ px[0] = 0 ^ 0 = 0`. Correct.
- `(2, 4)`: `px[4] ^ px[1] = 2 ^ 5 = 010 ^ 101 = 111 = 7`. Correct.
- `(3, 5)`: `px[5] ^ px[2] = 5 ^ 6 = 101 ^ 110 = 011 = 3`. Correct.

And Example 2, codes `12 10 12 7`: `px = 0 12 6 10 13`. Question `(1, 1)` is `px[1] ^ px[0] = 12 ^ 0 = 12`. Question `(1, 3)` is `px[3] ^ px[0] = 10`. Question `(2, 4)` is `px[4] ^ px[1] = 13 ^ 12 = 1`. All 3 match.

**A second way to see it, bit by bit.** Take one column of bits, say bit 2. In the block, the key has a 1 there exactly when an odd number of codes in the block have a 1 there. `px[r]` knows whether lockers 1..`r` have an odd count, and `px[l - 1]` knows the same for lockers 1..`l - 1`. The block's count is the difference of the 2 counts. A difference is odd exactly when one count is odd and the other even, which is exactly when the 2 bits differ, which is exactly what `^` computes. So XOR of prefixes is a range sum of bits, counted only odd or even.

**Why is it correct?** `px[i]` is built one code at a time from `px[i - 1]`, so by its definition it is the XOR of `a[1..i]`. For a question, `px[r] ^ px[l - 1]` contains each of `a[1..l - 1]` 2 times, which cancel because XOR has any order and `x ^ x = 0`, and each of `a[l..r]` once. So it equals the key of the block.

Now the tempting wrong turns.

The first wrong turn is to copy the range-sum formula as it is: `px[r] - px[l - 1]`. **But this gives the wrong answer!** Subtraction undoes addition, not XOR. On Example 1, question `(2, 4)` gives `px[4] - px[1] = 2 - 5 = -3`, but the key is 7. A key can never be negative, so a negative output is a clear sign. Sometimes the subtraction happens to be right, when the bits of `px[l - 1]` are a part of the bits of `px[r]`, for example `px[3] - px[0] = 0 - 0 = 0`. That is why a few lucky tests can pass. The lesson: **the undo must match the operation**. `+` is undone by `-`, `^` is undone by `^`, and some operations, like `max` or OR, cannot be undone at all.

> **Note:** A prefix array answers a range in O(1) only when the operation can be undone. Sum and XOR can. Max, min and OR cannot: knowing the max of lockers 1..r and of lockers 1..l-1 does not tell you the max of lockers l..r.

The second wrong turn uses OR (`|`) instead of XOR. OR also works bit by bit, but `1 | 1 = 1`, so a bit that is set once stays set forever. A prefix OR can only gain bits, never lose them, so the lockers before `l` cannot be removed. Such a program prints the OR of lockers 1..`r`. On Example 3 it prints 1073741823 instead of 536870910.

The third wrong turn is the index. A program that stores `px[0] = a[0]`, the XOR of lockers 1..1, has no slot for "no codes". Then `px[i]` holds lockers 1..`i + 1`, and the formula needs `px[r - 1] ^ px[l - 2]`, which reads `px[-1]` when `l = 1`. A common "fix" writes `px[r - 1] ^ px[l - 1]`, which does not crash but also cancels locker `l`, so its code is lost. On Example 1, question `(2, 4)` then gives the XOR of lockers 3 and 4 only: `6 ^ 2 = 4`, not 7. The extra slot `px[0] = 0` avoids all of this, exactly as in the lesson.

**C++: the prefix XOR.**

```cpp
vector<int> px(n + 1, 0);
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i - 1];
}
// a question (l, r):
int ans = px[r] ^ px[l - 1];
```

`a` is read into a 0-based `vector<int>`, so locker `i` is `a[i - 1]`. `px` has `n + 1` slots and starts with all 0s, which gives `px[0] = 0`. `int` is safe: every code and every key is below 2^30. Be careful with the brackets in bigger expressions: in C++ and Java, `^` binds weaker than `==`, so `x ^ y == 0` means `x ^ (y == 0)`, which in Java does not even compile. Write `(x ^ y) == 0`.

**Java: the same steps.**

```java
int[] px = new int[n + 1];
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i - 1];
}
// a question (l, r):
int ans = px[r] ^ px[l - 1];
```

`new int[n + 1]` starts at 0, so `px[0] = 0` again comes for free. The codes are read with the fast `In` reader. 4 · 10^4 codes and 6 · 10^4 question numbers are 10^5 numbers in all, which is slow with `Scanner`.

**Python and JavaScript.** Python's `^` works on its integers the same way, and they never overflow. JavaScript's `^` turns both sides into 32-bit signed integers first. Codes below 2^30 stay positive and exact, so `^` is safe here. With codes up to 2^32, a JavaScript XOR could print negative numbers, and you would add `>>> 0` to read the result as unsigned.

## Writing The Solution

The formula is one line, so the risk is in the details. Sanity checks:

- Does `px` have `n + 1` slots, with `px[0] = 0`?
- Is it built with `^`, not `+` and not `|`?
- Is locker `i` read as `a[i - 1]` in a 0-based array?
- Is every answer `px[r] ^ px[l - 1]`, with `^`, not `-`?
- Are there brackets around any XOR that is compared or mixed with other operators?
- Are the numbers read fast and the answers printed in one go?

[[code-tabs]]

The C++ and Java code match line by line: read the codes, build `px` in one pass, then answer each question with one XOR. The C version builds `px` while it reads the codes, so it never stores `a` at all. The JavaScript version uses an `Int32Array` for `px`.

## Testing / Reflection

Let's run the code on Example 1, codes `5 3 6 2 7`. First `px` fills up locker by locker, then each question turns into a single XOR of 2 slots.

[[visual:prefix-xor-dry-run]]

`px` ends as `0 5 6 0 2 5`, and the 3 keys are `0 ^ 0 = 0`, `2 ^ 5 = 7` and `5 ^ 6 = 3`. The output is 0, 7, 3, the same as by hand.

**Time complexity:** O(n) to build `px`, then O(1) for each question, so O(n + q) in all. For n = 4 · 10^4 and q = 3 · 10^4, that is about 7 · 10^4 steps, against 1.2 · 10^9 for the brute force.

**Space complexity:** O(n) for `px`.

Interesting observations:

- **The prefix trick needs an operation that can be undone.** Sum is undone by subtraction. XOR is undone by XOR. That is why both have O(1) range answers.
- **XOR is a sum without carries.** Each column of bits is added modulo 2. So prefix XOR is 30 range sums of bits done at once, keeping only odd or even.
- **`px[r] ^ px[l - 1] = 0` means the block's codes cancel out.** This turns "find a block with XOR 0" into "find 2 equal prefix values", which is a hashing problem.
- **XOR cannot grow past the largest bit.** Codes below 2^30 give keys below 2^30, so no 64-bit type is needed, unlike a sum of the same codes.

How we tested it:

- The brute force, XORing every block one by one, checked every small test.
- Blocks where `px[r] < px[l - 1]` make the subtraction version print a negative number.
- Codes with all 30 bits set, and powers of 2, separate XOR from OR.
- Blocks that start at locker 1, and single-locker blocks at both ends, catch a missing `px[0]` slot.
- Codes that come in equal pairs give many keys equal to 0.
- 4 · 10^4 codes with 3 · 10^4 questions check the speed of the reading and the printing.

Common mistakes:

- Writing `px[r] - px[l - 1]` out of habit from range sums.
- Using `|` or `&` where `^` is meant.
- Making `px` only `n` long, with `px[0] = a[0]`.
- Writing `x ^ y == 0` without brackets in C++ or Java.
- Reading 10^5 numbers with `Scanner` in Java.

Related problems in this chapter: `rainfall-range-totals` (the same idea with `+` and `-`), `vowel-count-queries` (a prefix count of letters) and `even-readings-in-range` (a prefix count with a test on each value).

Interview follow-ups:

- **How many blocks have key 0?** A block `(l, r)` has key 0 exactly when `px[r] = px[l - 1]`. Count equal pairs among `px[0..n]` with a hash map of how often each value has appeared. That is O(n).
- **How many blocks have key `k`?** Same idea: for each `r`, count the earlier `px[j]` with `px[j] = px[r] ^ k`.
- **What if a lock code changes between questions?** A plain prefix array needs O(n) per change. A Fenwick tree works with XOR as well as with `+`, and gives O(log n) per change and per question.
- **What if the question asks for the OR of a block instead?** OR cannot be undone, so prefixes do not help. Keep 30 prefix counts, one per bit: a bit is in the OR exactly when its count in the block is at least 1.
- **Why can XOR swap 2 variables without a third?** `x ^= y; y ^= x; x ^= y;` uses only `x ^ x = 0` and `x ^ 0 = x`. Try it on `x = 5`, `y = 3`.

**Revision card:** `px[0] = 0`, `px[i] = px[i - 1] ^ a[i]`; answer `px[r] ^ px[l - 1]`; O(n + q); XOR undoes itself, subtraction does not undo XOR, and OR cannot be undone; keys stay below 2^30, so `int` is enough.

**A prefix array works for any operation you can undo: find the undo first, and the range formula follows from it.**
