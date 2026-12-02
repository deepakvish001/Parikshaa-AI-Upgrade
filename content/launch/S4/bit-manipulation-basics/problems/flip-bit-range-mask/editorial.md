## Problem

**For each query `x l r`, flip every bit of `x` from bit `l` to bit `r`, both included (bits are numbered from 0, the lowest bit), and print the new value. `x` is below `2^63` and `0 ≤ l ≤ r ≤ 62`.**

```
Input:
3
45 1 3
0 0 4
255 2 5

Output:
35
31
195
```

`45` is `101101` in binary. Bits 1, 2 and 3 are `110` (reading bit 3 down to bit 1); flipped they become `001`, so the number becomes `100011`, which is 35. `0` with bits 0 to 4 flipped is `11111 = 31`. `255 = 11111111` with bits 2 to 5 flipped is `11000011 = 195`.

## Understand The Problem

Let's not jump to code. Let's first pin down what "flip bits `l` to `r`" does, and how many bits that is.

The signal cabin's state `x` is a row of 63 levers, 1 lever per bit. Bit `i` is lever `i`, counted **from 0 at the right end** of the binary text. A **block reverse** throws every lever from `l` to `r`: each lever that was 1 becomes 0, and each that was 0 becomes 1. Levers outside the block do not move.

How many levers move? The block `l, l + 1, ..., r` has **`r - l + 1` levers**, not `r - l`. Check it on a tiny block: `l = r = 5` is 1 lever, and `5 - 5 + 1 = 1`. The whole cabin, `l = 0` and `r = 62`, is 63 levers. That count will be the size of our mask, so it must be right.

Now the details that decide the code:

- **Flip, not set.** A lever that is already 1 inside the block becomes 0. "Turn the block on" is a different question with a different operator.
- **`x` can be as large as `2^63 - 1`,** so it needs a 64-bit type.
- **The block can be up to 63 bits long,** from bit 0 to bit 62. A 32-bit mask cannot hold it.
- **The result is also below `2^63`,** because bit 63 is never touched: `r ≤ 62`.
- **One line per query,** and the queries are independent: each one starts from its own `x`.

The shape of the solution, before we know it:

```
read q -> for each x, l, r: build a mask with 1s on bits l..r -> x XOR mask -> print
```

> **Note:** For a range of positions from `l` to `r`, write down the count `r - l + 1` before you write any loop or mask, and test it on `l = r`. Most range bugs are this +1.

### Questions about the input

- How many queries? **From 1 to 2 · 10^4.**
- How large is `x`? **From 0 to `2^63 - 1`.**
- Can `l` equal `r`? **Yes.** Then exactly 1 bit flips.
- Can the block be the whole cabin? **Yes,** `l = 0` and `r = 62`: 63 bits.
- Does a query change `x` for the next query? **No.** Each line has its own `x`.

### Questions about the output

- How large can the answer be? **Up to `2^63 - 1`,** when `x = 0` and the whole cabin flips.
- Can it be 0? **Yes,** for example when `x = 1023` and bits 0 to 9 flip.
- Is the answer unique? **Yes.**

Short questions, but each one changes the code: the 64-bit type, the `+ 1` in the count, and XOR instead of OR.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `45 1 3`, `0 0 4`, `255 2 5` → `35`, `31`, `195`.

**Why this example?** The numbers are small enough to write in binary. In `45 1 3` the block has both 1s and 0s, so it shows that flipping is not the same as turning on. `0 0 4` starts from all levers down, so the answer is just the mask. `255 2 5` flips a block in the middle of a run of 1s, turning them off.

**Example 2:** `0 0 62`, `9223372036854775807 40 62`, `5 33 34` → `9223372036854775807`, `1099511627775`, `25769803781`.

**Why this example?** These are the queries that break small types. `0 0 62` needs a mask of 63 ones, which is `2^63 - 1`. `2^63 - 1` with bits 40 to 62 flipped clears the top 23 bits and leaves `2^40 - 1`. `5 33 34` turns on 2 levers far above bit 31, so the answer, `5 + 2^33 + 2^34`, needs 64-bit arithmetic.

**Example 3:** `6 1 1`, `4 2 2`, `1023 0 9` → `4`, `0`, `0`.

**Why this example?** Blocks of length 1 and a block that turns everything off. `6 = 110` with bit 1 flipped is `100 = 4`. `4 = 100` with bit 2 flipped is 0. `1023` is 10 ones, bits 0 to 9; flipping them all gives 0. These catch a block that is 1 bit too short.

Let's start from bit 0 on `45 1 3` and go lever by lever. `45` in binary is `101101`.

```
bit:      5 4 3 2 1 0
x = 45:   1 0 1 1 0 1
block:          [ l..r ]  = bits 1, 2, 3
```

- Bit 0: outside the block. Stays 1.
- Bit 1: inside. It is 0, becomes 1.
- Bit 2: inside. It is 1, becomes 0.
- Bit 3: inside. It is 1, becomes 0.
- Bits 4 and 5: outside. Stay 0 and 1.

The new pattern is `100011`, which is `32 + 2 + 1 = 35`.

Observations:

- **Flipping 1 bit is XOR with 1.** `0 ^ 1 = 1` and `1 ^ 1 = 0`.
- **Leaving a bit alone is XOR with 0.** `0 ^ 0 = 0` and `1 ^ 0 = 1`.
- **So we want a number with 1s exactly on bits `l..r` and 0s elsewhere.** Then 1 XOR does the whole block at once. That number is the **mask**.
- **The mask has `r - l + 1` ones in a row, starting at bit `l`.**

### Brute force

The plain way flips the bits one at a time, a direct loop over the block.

```
for each query x, l, r:
    for i = l to r:
        x = x XOR (1 << i)      // flip bit i
    print x
```

This is clearly correct: each bit in the block is flipped exactly once, and no other bit is touched.

How slow is it? At most 63 flips per query, so at most `2 · 10^4 · 63`, about 1.3 · 10^6 operations. **That is fast enough here**, and it is our `brute.py` (in Python, where `1 << i` is a big integer and never overflows). So the brute force is not too slow; the reason to build a mask is that it is 1 step, and that masks are how real code talks about blocks of bits: permission groups, flags in a register, a row of a bitboard.

But look at `1 << i` in C++ or Java. **The literal `1` is a 32-bit `int`.** In C++, `1 << 40` is undefined behaviour, because the shift count is at least the width of the type. In Java, the shift count of an `int` is taken modulo 32, so `1 << 40` is quietly `1 << 8 = 256`, and `1 << 31` is the negative number `-2147483648`. Either way, the brute force breaks as soon as the block goes above bit 30. **Write `1LL << i` in C++ and `1L << i` in Java.** Then the shift is done in 64 bits, and it is safe for every `i` from 0 to 62.

> **Note:** The type of a shift is the type of its left side. `x` being 64-bit does not make `1 << i` 64-bit. Put the `LL` or `L` on the `1`, every time a shift can pass bit 30.

### Optimal

We build the mask in 2 steps.

**Step 1: `k = r - l + 1` ones at the bottom.** The number with `k` ones is `2^k - 1`. Why? `2^k` is a 1 followed by `k` zeros, and subtracting 1 borrows through all those zeros and turns them into ones: `10000 - 1 = 01111`. So `ones = (1 << k) - 1`.

**Step 2: move the ones up to start at bit `l`.** Shifting left by `l` puts `l` zeros below them: `mask = ones << l`.

Then **`answer = x ^ mask`**.

Let's check it on the examples.

- `45 1 3`: `k = 3`, `ones = 2^3 - 1 = 7 = 111`, `mask = 111 << 1 = 1110 = 14`. `45 ^ 14 = 101101 ^ 001110 = 100011 = 35`. Correct.
- `0 0 4`: `k = 5`, `ones = 31`, `mask = 31`. `0 ^ 31 = 31`. Correct.
- `255 2 5`: `k = 4`, `ones = 15 = 1111`, `mask = 111100 = 60`. `255 ^ 60 = 11111111 ^ 00111100 = 11000011 = 195`. Correct.
- `4 2 2`: `k = 1`, `ones = 1`, `mask = 100 = 4`. `4 ^ 4 = 0`. Correct.

**Why is it correct?** `ones << l` has a 1 at bit `i` exactly when `l ≤ i ≤ l + k - 1 = r`. XOR with that mask flips exactly those bits and keeps every other bit, by the 2 facts above.

Now the 64-bit details, which are the real lesson of this problem.

The block can be 63 bits long, so `k` can be 63, and then Step 1 needs `1 << 63`. In C++, even `1LL << 63` is a problem: the result, `2^63`, does not fit in a signed `long long`, whose largest value is `2^63 - 1`. In C++17 that is undefined behaviour. **The safe choice in C++ is the unsigned literal `1ULL`**: `1ULL << 63` is exactly `2^63` as an `unsigned long long`, and `(1ULL << 63) - 1` is 63 ones. Since bit 63 is never part of the answer, the result also prints correctly as unsigned.

In Java there is no unsigned `long`, but overflow is defined: it wraps. `1L << 63` is `Long.MIN_VALUE`, which is `-2^63`, and `Long.MIN_VALUE - 1` wraps to `Long.MAX_VALUE`, which is exactly 63 ones. So `(1L << k) - 1` is right for every `k` from 1 to 63 in Java. **Do not use `1 << k` with an `int` 1**: for `k = 63` it is `1 << 31`, a negative `int`, and `(1 << 31) - 1` is `2147483647`, only 31 ones.

There are 2 other common ways to build the same mask, and it is good to recognise them:

- `((1ULL << (r + 1)) - 1) ^ ((1ULL << l) - 1)`: all ones up to `r`, minus all ones below `l`.
- `(~0ULL >> (64 - k)) << l`: start from 64 ones and shift out the ones you do not want.

All 3 give the same mask. Pick one and test it on `l = 0, r = 62` and on `l = r`.

Now the tempting wrong turns.

The first is the **32-bit mask**: `int mask = ((1 << (r - l + 1)) - 1) << l;` It passes Example 1, where every block is below bit 6. **But this gives the wrong answer!** On `0 0 62` the `int` shift by 63 becomes a shift by 31, and the mask is `2147483647`. On `5 33 34` the mask is shifted by 33, which Java treats as 1, so the wrong levers move. The fix is the 64-bit literal, `1L` in Java and `1ULL` (or at least `1LL` for blocks under 63 bits) in C++.

The second is **OR instead of XOR**: `x | mask`. OR turns every lever in the block **on**. On `45 1 3` it gives `101101 | 001110 = 101111 = 47` instead of 35, because bits 2 and 3 were already 1 and should have turned off. The 3 basic mask operations are worth saying together:

- `x | mask` **sets** the block (all 1s),
- `x & ~mask` **clears** the block (all 0s),
- `x ^ mask` **flips** the block.

The third is the **missing +1**: `ones = (1 << (r - l)) - 1`. That has `r - l` ones, so bit `r` never flips. On `6 1 1` the mask is 0 and nothing changes: it prints 6 instead of 4. On `1023 0 9` it flips only bits 0 to 8 and prints 512. Test `l = r` and this bug shows at once.

**C++: an unsigned mask, because the block can be 63 bits.**

```cpp
unsigned long long x;
int l, r;
cin >> x >> l >> r;
// 1ULL, not 1 or 1LL: r - l + 1 can be 63, and 2^63 does not fit in a signed long long.
unsigned long long ones = (1ULL << (r - l + 1)) - 1;   // r - l + 1 ones
unsigned long long mask = ones << l;                    // moved up to bits l..r
cout << (x ^ mask) << "\n";                             // XOR flips the block
```

**Java: `1L`, and the wrap at 63 bits is defined.**

```java
long x = in.nextLong();
int l = in.nextInt(), r = in.nextInt();
// 1L, not 1: for 63 bits, (1L << 63) - 1 wraps to Long.MAX_VALUE, which is 63 ones.
long ones = (1L << (r - l + 1)) - 1;
long mask = ones << l;
out.append(x ^ mask).append('\n');
```

## Writing The Solution

If the mask picture is clear, this part is short. Sanity checks first:

- Is the count `r - l + 1`, with the `+ 1`?
- Is the shifted `1` a 64-bit value (`1ULL` in C++, `1L` in Java)?
- Is the mask shifted left by `l`, not by `r`?
- Is the operator `^`, not `|`?
- Is `x` read and printed as a 64-bit value?

[[code-tabs]]

All 5 programs build the mask in 2 shifts and 1 subtraction, then print `x ^ mask`. C++ and C use `unsigned long long` and the literal `1ULL`, because a 63-bit block needs `1ULL << 63`. Java uses `long` and `1L`, relying on its defined wrap. JavaScript numbers are exact only up to 2^53, so the JavaScript program uses BigInt for `x` and the mask. Python integers have no size limit.

## Testing / Reflection

Let's run the code on Example 1 and watch the mask take shape.

[[visual:flip-range-dry-run]]

For `45 1 3` the 3 ones become `1110 = 14`, and `45 ^ 14 = 35`. For `0 0 4` the mask is `11111 = 31`, and the answer is the mask itself. For `255 2 5` the 4 ones become `111100 = 60`, and `255 ^ 60 = 195`.

**Time complexity:** O(1) per query, O(q) in all: 2 shifts, 1 subtraction and 1 XOR. The brute force is O(r - l + 1) per query, at most 63 steps, also fine at these limits.

**Space complexity:** O(1) besides the output text.

Interesting observations:

- **`(1 << k) - 1` is `k` ones.** Subtracting 1 borrows through the zeros of `2^k`.
- **`ones << l` moves the block up.** The mask covers bits `l` to `l + k - 1`.
- **Set, clear, flip:** `|`, `& ~`, `^` with the same mask.
- **A shift has the type of its left side,** so the `1` needs `LL`, `ULL` or `L`.
- **63 ones is the edge of signed 64-bit.** C++ needs `1ULL << 63`; Java's `(1L << 63) - 1` wraps to the right answer.

How we tested it:

- The brute force, flipping 1 bit at a time, checked every small test.
- Blocks of 32 bits or more, and blocks above bit 31, catch an `int` mask in Java.
- Blocks of 1 bit (`l = r`) catch the missing `+ 1`.
- Inputs whose block already holds 1s catch OR in place of XOR.
- The whole cabin, `l = 0` and `r = 62`, checks the 63-ones mask and the largest answer, `2^63 - 1`.
- Blocks that touch bit 0 or bit 62, and random blocks of every length, on full 63-bit values.

Common mistakes:

- `1 << k` with a 32-bit `1`.
- `1LL << 63` in C++, which overflows a signed `long long`.
- `r - l` ones instead of `r - l + 1`.
- `x | mask` when the task says flip.
- Shifting the ones by `r` instead of `l`.

Related problems in this chapter: `lamp-row-toggle` (set, clear and flip 1 bit at a time), `flip-count-between-codes` (XOR to find where 2 codes differ), and `swap-neighbour-bits` (fixed masks like `0xAAAAAAAA` that pick every other bit).

Interview follow-ups:

- **How do you set bits `l..r` to a given value `v` (with `v < 2^(r - l + 1)`)?** Clear the block, then OR in the shifted value: `(x & ~mask) | (v << l)`.
- **How do you read bits `l..r` as a number?** `(x >> l) & ones`. This is how fields are unpacked from a packed record.
- **How do you count the 1s inside the block?** `popcount(x & mask)`, with the 64-bit builtin.
- **What if there are 10^5 flip queries on a bit string of length 10^6, and you must answer "how many 1s in a range" in between?** A single mask no longer fits; that needs a segment tree with lazy flips, a later topic.
- **Can you build the mask without any subtraction?** `(~0ULL >> (64 - k)) << l` in C++, or `(-1L >>> (64 - k)) << l` in Java, where `>>>` is the unsigned right shift.

**Revision card:** `k = r - l + 1`; `mask = ((1ULL << k) - 1) << l` (C++, `1ULL` because `k` can be 63) / `((1L << k) - 1) << l` (Java); flip `x ^ mask`, set `x | mask`, clear `x & ~mask`; O(1) per query.

**A block of bits is just `k` ones moved up by `l`: get the count right with the `+ 1`, make the shifted `1` wide enough for the longest block, and let 1 XOR do the flipping.**
