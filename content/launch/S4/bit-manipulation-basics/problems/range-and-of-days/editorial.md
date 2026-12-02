## Problem

**Given `q` stretches of days `[l, r]` with `0 ≤ l ≤ r ≤ 10^18`, print for each one the bitwise AND of every day number from `l` to `r`: `l & (l + 1) & ... & r`.**

```
Input:
3
5 7
10 13
9 9

Output:
4
8
9
```

5, 6 and 7 are `101`, `110` and `111` in binary. Only bit 2 is 1 in all 3 of them, so the AND is `100 = 4`. The days 10 to 13 share only bit 3, so the AND is 8. A stretch of 1 day, 9 to 9, gives 9 itself.

## Understand The Problem

Let's not jump to code. The statement is 1 line long, but the range can hold up to `10^18 + 1` numbers, and that changes everything. So let's read it slowly.

- **The input is many stretches, each a pair `l ≤ r`.** Each stretch is answered on its own.
- **The answer is an AND over every integer in the stretch,** not only over its 2 ends.
- **Bits are numbered from 0, the lowest bit.** Bit `b` of the answer is 1 only if bit `b` is 1 in every day number from `l` to `r`.
- **The numbers are huge.** `10^18` is about `2^59.8`, so day numbers need 60 bits. They fit in a `long long` (C++) or a `long` (Java), not in an `int`.

**What does AND over a range mean in words?** For each bit position, look down the column of all the day numbers. If any day has a 0 there, that bit of the answer is 0. Only the columns that are 1 from top to bottom survive.

> **Note:** In an interview, ask "is it the AND of the 2 ends, or of every number in between?" first. They are different, and the 2-end version is a 1-line answer that is wrong here. Also ask how large `r` can be: with `r` up to `10^18` you cannot touch every number.

The shape of the solution, before we know it:

```
read q -> for each stretch (l, r): find the AND without walking the range -> print q lines
```

### Questions about the input

- How many stretches? **From 1 to 2 · 10^4.**
- Can `l` be 0? **Yes.** Day 0 is the day the station opened.
- Can `l = r`? **Yes.** Then the stretch has 1 day and the answer is `l`.
- How large can `r` be? **Up to `10^18`.** So `r - l` can be about `10^18` too.
- Are the stretches related? **No.** Each one is a separate question.

### Questions about the output

- How many lines? **1 per stretch, `q` lines.**
- Can the answer be 0? **Yes,** often. Any stretch that contains 0, or crosses a power of two, gives 0.
- How large can it be? **At most `l`,** because an AND never turns a 0 bit of `l` into a 1. So it fits wherever `l` fits: 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at some stretches by hand.

**Example 1:** `[5, 7]` → `4`.

**Why this example?** It is tiny, so we can write every number in binary. It shows that the low bits change inside a range and get wiped out, while a high bit can survive.

**Example 2:** `[9, 11]` → `8`.

**Why this example?** Here the 2 ends alone give the wrong answer: `9 & 11 = 1001 & 1011 = 1001 = 9`. The number in between, `10 = 1010`, clears bit 0. Any idea that only looks at `l` and `r` with a plain AND fails on it.

**Example 3:** `[16, 31]` → `16`.

**Why this example?** It is a whole block that starts at a power of two. Every number has bit 4 set, and below bit 4 every pattern from `0000` to `1111` appears. The answer is exactly the shared high part.

**Example 4:** `[7, 8]` → `0`.

**Why this example?** It crosses a power of two: `0111` and `1000` share no bit. 2 neighbouring days can already give 0.

**Example 5:** `[2^59, 2^59 + 2^58]` → `2^59`.

**Why this example?** The range holds more than `2.8 · 10^17` numbers and the AND never becomes 0. Any solution that walks the range is hopeless here, even one that stops as soon as the AND hits 0.

Let's start with the plain way, from the first day of Example 2, and AND one number at a time.

- Start with `acc = 9 = 1001`.
- AND with `10 = 1010`: `1001 & 1010 = 1000 = 8`.
- AND with `11 = 1011`: `1000 & 1011 = 1000 = 8`.
- The stretch ends. **The answer is 8.**

And Example 1, `[5, 7]`:

- `acc = 5 = 101`.
- AND with `6 = 110`: `100 = 4`.
- AND with `7 = 111`: `100 = 4`. **The answer is 4.**

Notice how fast the low bits die. Once a bit is 0 in `acc` it can never come back, because AND can only turn 1s into 0s. And the lowest bit flips on every single step, so if the stretch has at least 2 days, bit 0 of the answer is surely 0.

### Brute force

Walk the stretch and AND every number. Stop early if the AND becomes 0, because it will stay 0.

```
acc = l
for x = l + 1 .. r:
    if acc == 0: stop
    acc = acc & x
print acc
```

It is clearly correct: it computes exactly the definition. The early stop makes it fast on many stretches, because the AND often hits 0 within a few steps.

How slow is it? In the worst case it does `r - l` steps for 1 stretch. Example 5 has `r - l = 2^58`, about `2.9 · 10^17` steps, and the AND stays `2^59` the whole way, so the early stop never fires. At about `10^9` simple steps per second that is about 9 years, for 1 stretch. We have up to `2 · 10^4` stretches. Even ranges of "only" `2^30` numbers, about `10^9`, cost a second each. Our C++ version runs out of time on every large test.

So we cannot walk. We need to know the answer from `l` and `r` alone.

**A wrong turn first.** The answer only seems to depend on the ends, so the hand moves by itself: print `l & r`. Example 1: `5 & 7 = 101 & 111 = 101 = 5`. **But this gives the wrong answer!** The answer is 4: the number 6 in between clears bit 0. Example 2 fails the same way: `9 & 11 = 9`, but `10` clears bit 0. `l & r` is right only when the numbers between the ends add nothing new, as in `[6, 7]` or `[7, 8]`. **Lesson: a range AND is not the AND of its ends. Every number in between can clear bits, and we must know which ones they clear.**

So which bits do the numbers in between clear? Let's write `l` and `r` one under the other, from the top bit down, and look for the first place where they differ.

Example 2: `l = 9`, `r = 11`.

```
l =  9 : 1 0 0 1
r = 11 : 1 0 1 1
              ^ first difference at bit 1
```

Example 3: `l = 16`, `r = 31`.

```
l = 16 : 1 0 0 0 0
r = 31 : 1 1 1 1 1
           ^ first difference at bit 3
```

Example 4: `l = 7`, `r = 8`.

```
l = 7 : 0 1 1 1
r = 8 : 1 0 0 0
        ^ first difference at bit 3
```

Now compare with the answers: `8 = 1000`, `16 = 10000` and `0 = 0000`. In each case the answer is **the bits above the first difference, copied from `l` (or `r`, they agree there), followed by zeros.** In Example 2 that is `10` from bits 3 and 2, then `00`, so `1000 = 8`. In Example 3 it is `1`, then `0000`, so 16. In Example 4 there is nothing above the first difference, so 0.

**Why is that always true?** Let `k` be the highest bit where `l` and `r` differ. Because `l < r`, `l` has a 0 at bit `k` and `r` has a 1 there. Call the bits above `k` the **common prefix**.

- **The bits above `k` are the same on every day.** Every number from `l` to `r` lies between 2 numbers that share those bits, so it shares them too. (In numbers: all of `l..r` sit inside one block of `2^(k + 1)` numbers that start with that prefix.) So those bits of the answer are exactly the prefix.
- **Every bit at or below `k` is 0 on some day.** Let `m` be `r` with every bit below `k` cleared: the prefix, then a 1 at bit `k`, then zeros. Then `l < m ≤ r`, so both `m - 1` and `m` are in the stretch. `m - 1` is the prefix, a 0 at bit `k`, and then all 1s. `m` is the prefix, a 1 at bit `k`, and then all 0s. Between them, bit `k` is 0 once (in `m - 1`) and every bit below `k` is 0 once (in `m`). So all of them are 0 in the answer.

Look at Example 2 again: `k = 1`, `m = 1010 = 10`, `m - 1 = 1001 = 9`. Day 9 has bit 1 clear, day 10 has bit 0 clear. The answer keeps only `10` in bits 3 and 2: `1000`. That is exactly the "carry" moment when counting from `...0111` to `...1000`: every bit from `k` down flips at least once.

Observations:

- **The answer is the common binary prefix of `l` and `r`, followed by zeros.** Nothing in between needs to be looked at.
- **If `l = r`, the whole number is the prefix,** and the answer is `l`.
- **If `l` and `r` have different bit lengths,** the first difference is the top bit of `r`, the prefix is empty, and the answer is 0. Example 4 and every stretch that starts at 0 are like that.
- **The answer has at most 60 bits** here, and finding the prefix takes at most about 60 steps.

### Optimal

There are 3 short ways to get "the common prefix followed by zeros". All 3 are worth knowing.

**Way 1: shift both until they are equal.** Shift `l` and `r` right by 1 together, and count the shifts. Each shift drops the lowest bit of both. When they become equal, all the bits below the first difference are gone, and what is left is the prefix. Shift it back left by the count to put the zeros back.

```
shift = 0
while l != r:
    l = l >> 1
    r = r >> 1
    shift = shift + 1
answer = l << shift
```

Run it on Example 2: `(9, 11) = (1001, 1011)` → `(100, 101) = (4, 5)` → `(10, 10) = (2, 2)`. Equal after 2 shifts. Answer `2 << 2 = 8`. Run it on Example 1: `(5, 7)` → `(2, 3)` → `(1, 1)`, 2 shifts, answer `1 << 2 = 4`. And `[9, 9]`: equal at once, 0 shifts, answer 9.

**Way 2: clear the lowest set bit of `r` while `r > l`.** The chapter's trick `r & (r - 1)` clears the lowest set bit of `r`. Each time we do it, `r` gets smaller but keeps its high bits. While `r > l`, the cleared bit is below the first difference or at it, so it is not part of the answer. When `r ≤ l`, all that is left of `r` is the common prefix with zeros.

```
while r > l:
    r = r & (r - 1)
answer = r
```

Example 2: `r = 1011` → `1010` (still `> 9`) → `1000 = 8` (now `≤ 9`). Answer 8. Example 1: `r = 111` → `110 = 6 > 5` → `100 = 4 ≤ 5`. Answer 4. This version does at most as many steps as `r` has set bits. Our C reference uses it.

**Way 3: find bit `k` directly and build a mask.** `l ^ r` has its highest set bit exactly at the first difference `k`. The number of bits to clear is `k + 1`, which is the bit length of `l ^ r`. Clear them with a mask:

```
d = l ^ r
c = bit length of d            // k + 1, or 0 when l = r
answer = l & ~((1 << c) - 1)   // careful with the literal 1, see below
```

In C++, the bit length of a nonzero 64-bit `d` is `64 - __builtin_clzll(d)`; in Java it is `64 - Long.numberOfLeadingZeros(d)`. Note that `__builtin_clzll(0)` is undefined, so `l = r` needs its own `if` in C++. This version has no loop at all, but it hides 2 traps.

**Trap 1: the shift literal.** `c` can be up to 60. In C++ `1 << c` shifts the `int` 1, and shifting an `int` by 32 or more is undefined behaviour. In Java it is defined but wrong: an `int` shift uses only `c % 32`, so `1 << 40` is `1 << 8 = 256`, and the mask keeps bits that must be cleared. We must write `(1LL << c) - 1` in C++ and `(1L << c) - 1` in Java. Even `1LL << 64` would be undefined, but here `c ≤ 60`, so it is safe. Our Java wrong solution has exactly this bug, and it passes every small test, because small stretches never reach bit 32.

**Trap 2: off by one bit.** If you clear only the bits **below** `k`, you keep bit `k` itself. That is fine if you take the result from `l` (whose bit `k` is 0), and wrong if you take it from `r` (whose bit `k` is 1). It is safer to think "clear `k + 1` bits" and use the bit length, as above. Our Python wrong solution keeps bit `k` from `r`, and it fails on the very first sample.

**Another way to see it: 1 bit at a time.** There is also a direct test for each bit `b`. If `l` has bit `b` clear, that bit of the answer is 0 at once. If `l` has bit `b` set, the bit stays 1 while we count up, until the count passes the end of the current run of numbers with bit `b` set. That run ends just before `((l >> (b + 1)) + 1) << (b + 1)`, the next multiple of `2^(b + 1)` above `l`. So bit `b` survives exactly when `l` has it and that next multiple is larger than `r`. This gives a 60-step loop over the bits too, and it explains Example 5: from `l = 2^59`, the run of bit 59 lasts until `2^60`, far beyond `r = 2^59 + 2^58`, so bit 59 survives; every lower bit is 0 in `l`, so it dies at once.

Let's also run Way 1 on Sample 3 to see big numbers at work: `l = 999999999999999998` and `r = 10^18`. In binary they agree on all the bits from bit 59 down to bit 19, and first differ at bit 18, where `l` has a 0 and `r` has a 1. So the loop shifts 19 times, the 2 numbers become equal, and the answer is the prefix shifted back by 19: `l` with its lowest 19 bits cleared, which is `999999999999737856`. In other words, `999999999999999998 - 262142 = 999999999999737856`, where `262142` is what `l` holds in its lowest 19 bits. No walk over the 3 days was needed, and a stretch of `10^17` days would still need at most about 60 steps.

Ways 1 and 2 avoid both traps, because they shift and subtract a 64-bit variable, never the literal 1. That is why our references use Way 1, the clearest of the 3.

> **Note:** In Way 1, `l << shift` is safe only because `l` is a 64-bit variable. If you wrote `1 << shift` anywhere, or kept `l` in an `int`, the same width trap would come back. The type of the left operand decides the width of a shift, not the type of the variable you store it in.

**C++.**

```cpp
long long l, r;   // up to 10^18: 64 bits
cin >> l >> r;
int shift = 0;
while (l != r) {
    l >>= 1;
    r >>= 1;
    shift++;
}
long long ans = l << shift;   // l is a long long: a 64-bit shift
```

**Java.**

```java
long l = in.nextLong(), r = in.nextLong();   // up to 10^18: 64 bits
int shift = 0;
while (l != r) {
    l >>= 1;
    r >>= 1;
    shift++;
}
long ans = l << shift;   // l is a long: a 64-bit shift
```

The numbers are never negative here, so `>>` and `>>>` in Java give the same result. The loop runs at most about 60 times, because after 60 shifts both numbers are 0.

**Why is it correct?** After `s` shifts, `l` and `r` hold their bits from `s` upward. They become equal exactly when `s` passes the first differing bit `k`, that is at `s = k + 1`, and what remains is the common prefix. Shifting it left by `k + 1` puts it back in its place with `k + 1` zeros below it. That is the common prefix followed by zeros, which we proved is the AND.

**Complexity boxes.** The brute force is `O(r - l)` per stretch, up to about `10^18`. A sort or a binary search has nothing to offer here: the numbers in the range are already in order, and we never need to look at them. What we need is `O(1)` or `O(log r)` per stretch, which is exactly a walk over the bits: at most about 60 steps, or a single mask with Way 3.

## Writing The Solution

If the "common prefix" picture is clear, the code is short. Sanity checks first:

- Are `l`, `r` and the answer 64-bit (`long long`, `long`)?
- Does the loop stop when `l == r`, and does it handle `l = r` from the start (0 shifts)?
- Is the final shift done on a 64-bit value, not on the literal 1?
- If you use the mask, is it `(1LL << c) - 1` or `(1L << c) - 1`, and is `l = r` handled before `__builtin_clzll`?
- Are all `q` answers collected and printed at the end?

**Test it against the brute force.** The walking brute force is a fine checker as long as the stretches are short or reach 0 quickly. A stress test with `l, r ≤ 1000` finds `l & r` and the off-by-one bit at once. But it never finds the `int` shift, because small numbers never need bit 32. For that you need stretches with big numbers whose first difference is at bit 32 or higher, and the walking brute force cannot check those. So test them against a second method instead: Way 1 and Way 2 must always agree, and they share no code.

**What the int shift looks like when it goes wrong.** Take `l = 2^40 + 2^35 + 5` and `r = 2^40 + 2^36`. They first differ at bit 36, so `c = 37`, and the right answer is `2^40 = 1099511627776`. The Java line `~((1 << c) - 1)` computes `1 << 37` as `1 << 5 = 32`, so the mask clears only 5 bits, and it prints `2^40 + 2^35 = 1133871366144`. Nothing crashes and nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read the stretch, shift both ends right until they are equal, then shift back. Python does the same with its unlimited integers. The C version uses Way 2, `r &= r - 1` while `r > l`, to show the other idea in code. JavaScript cannot hold `10^18` exactly in a `Number`, which is exact only up to `2^53`, so it reads both ends as `BigInt` and runs the same loop with `>>= 1n`.

## Testing / Reflection

Let's run the code on Sample 1. We watch `l`, `r` and the shift count after each shift, and then the answer of each stretch.

[[visual:range-and-dry-run]]

Stretch `[5, 7]` becomes `(2, 3)` and then `(1, 1)` after 2 shifts, so the answer is `1 << 2 = 4`. Stretch `[10, 13]` becomes `(5, 6)`, `(2, 3)`, `(1, 1)` after 3 shifts, so the answer is `1 << 3 = 8`. Stretch `[9, 9]` needs no shift, and the answer is 9.

**Time complexity:** at most about 60 shifts per stretch, because `10^18 < 2^60`, so `O(q · log r)` in all. For `q = 2 · 10^4` that is about `1.2 · 10^6` simple steps, against up to `10^18` per stretch for the brute force.

**Space complexity:** `O(1)` per stretch, plus the output.

Interesting observations:

- **A range AND is decided by the 2 ends, but not by `l & r`.** It is the common binary prefix, which needs a different operation on the same 2 numbers.
- **Counting up always passes a carry.** Going from `...0111` to `...1000` flips every bit from the first difference down. That one moment kills all those bits.
- **The same idea gives the range OR.** The OR of `[l, r]` is the common prefix followed by all 1s, for the same reason: `m - 1` and `m` set every bit from `k` down.
- **`x & (x - 1)` is more than "is it a power of two".** Here it walks `r` down to the prefix 1 set bit at a time.
- **The answer is never larger than `l`.** A quick sanity check for any output.

How we tested it:

- The walking brute force checked every small test: stretches up to 1000, and big numbers with short stretches.
- Stretches of 1 day check that 0 shifts work.
- Stretches like `[9, 11]` and `[5, 7]` catch `l & r` alone.
- Every sample with 2 or more days catches keeping the first differing bit from `r`.
- Stretches whose ends first differ at bit 32 or higher catch the Java `int` shift in the mask.
- Long stretches with a nonzero AND, like `[2^59, 2^59 + 2^58]`, catch walking the range, even with the early stop at 0.
- Day numbers near `10^18` check the 64-bit types.

Common mistakes:

- Printing `l & r`.
- Walking from `l` to `r`, even with an early stop.
- Building the mask with `1 << c` on an `int`.
- Keeping bit `k` (clearing `k` bits instead of `k + 1`) and taking the result from `r`.
- Calling `__builtin_clzll(0)` when `l = r`.
- Keeping `l` and `r` in an `int`, which cannot hold `10^18`.

Related problems in this chapter: `highest-bit-of-ids` (the index of the highest set bit, the tool behind Way 3), `lowest-lit-bulb` (the lowest set bit, `x & -x`, the bit that `r & (r - 1)` clears) and `flip-bit-range-mask` (building a mask of bits `l..r` with 64-bit shifts).

Interview follow-ups:

- **What is the OR of every number in `[l, r]`?** The common prefix followed by all 1s: `l | ((1LL << c) - 1)` with `c` the bit length of `l ^ r`.
- **What is the XOR of every number in `[l, r]`?** A different pattern: the XOR of `0..n` repeats with period 4 (`n`, 1, `n + 1`, 0), and the XOR of `[l, r]` is the XOR of `0..r` with that of `0..l - 1`.
- **What if the stretch were an arbitrary list of numbers, not a range?** Then there is no shortcut: AND them all, `O(n)`. With many queries on subarrays, use a sparse table, because AND is idempotent.
- **How many numbers in `[l, r]` have bit `b` set?** Count the full blocks of `2^(b + 1)` and the remainder, a counting idea that the problem `set-bits-up-to-n` uses.
- **What if `r` could be up to `2^64 - 1`?** Use `unsigned long long` in C++; in Java use `>>>` and compare with `Long.compareUnsigned`, because a `long` would read the top bit as a sign.

**Revision card:** the AND of `[l, r]` is the common binary prefix of `l` and `r` followed by zeros; shift both right until equal and shift back, or `r &= r - 1` while `r > l`; 64-bit types; never `l & r` alone, never `1 << c` on an `int`.

**When a question is about every number in a huge range, look at where the ends first differ in binary: counting from one to the other passes a carry that settles every bit below it.**
