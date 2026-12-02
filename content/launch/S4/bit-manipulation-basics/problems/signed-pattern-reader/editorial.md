## Problem

**Each reading is a raw pattern `u` of `w` bits (`w` is 8, 16 or 32). Print the signed value of `u` in two's complement, and the value of `~u` kept to `w` bits.**

```
Input:
4
8 200
8 127
16 65535
32 2147483648

Output:
-56 55
127 128
-1 0
-2147483648 2147483647
```

`200` in 8 bits is `11001000`. Bit 7, the highest bit, is 1, so the signed value is `200 - 256 = -56`. Flipping the 8 bits gives `00110111`, which is 55. The other 3 lines follow the same 2 rules.

## Understand The Problem

Let's not jump to code. A raw pattern looks like an ordinary number, and that is the trap: the same bits can mean 2 different values. Let's pin down both readings first.

A pattern has exactly `w` bits, **numbered from 0 (the lowest) to `w - 1` (the highest)**. Read as an **unsigned** number, bit `i` is worth `2^i`, so `11001000` is `128 + 64 + 8 = 200`. That is the number `u` we are given.

Read as a **signed** number in two's complement, every bit keeps its weight `2^i`, **except the highest bit, bit `w - 1`, which is worth `-2^(w - 1)`**. For 8 bits that top weight is `-128`. So `11001000` is `-128 + 64 + 8 = -56`.

Now compare the 2 readings. They differ only in the top bit. Unsigned, it adds `+2^(w - 1)`; signed, it adds `-2^(w - 1)`. The gap is `2 · 2^(w - 1) = 2^w`. So:

- **If bit `w - 1` is 0**, both readings are the same: the signed value is `u`.
- **If bit `w - 1` is 1**, the signed value is `u - 2^w`.

That is the whole first half of the task, and it is worth checking on 1 more case. `u = 255` with `w = 8` is all ones. Unsigned it is 255. Its top bit is 1, so signed it is `255 - 256 = -1`. That matches the rule we all learn: "all ones is -1".

The second half is `~u`, the **bitwise NOT**: every one of the `w` bits flips. `11001000` becomes `00110111`, which is 55. The important word is **`w` bits**. A computer register is wider than 8 bits, and `~` flips every bit it has. We must keep only the `w` bits of the pattern.

The key parts of the statement, in bold:

- **2 numbers per reading:** the signed value, then the flipped value as an unsigned `w`-bit number.
- **The width changes from line to line.** The same `u` can be negative at `w = 8` and positive at `w = 16`.
- **The flipped value is never negative.** It is read as unsigned.

The shape of the solution, before we know it:

```
for each reading (w, u):
    s = signed value of u in w bits
    v = u with its w bits flipped
    print s v
```

We do not know the code yet, but we know the input, the output and the 2 formulas we need.

> **Note:** In an interview, ask which bit is "bit 0" before you start. Here bit 0 is the lowest bit, worth 1. Some hardware sheets number from the top. One question saves a wrong answer.

### Questions about the input

- How many readings? **From 1 to 3 · 10^4.**
- Which widths? **Only 8, 16 and 32.**
- How big is `u`? **From 0 to `2^w - 1`,** so up to 4294967295 for `w = 32`.
- Does that fit in an `int`? **No.** 4294967295 is above `2^31 - 1 = 2147483647`. Read `u` into a 64-bit type: `long long` in C++, `long` in Java.

### Questions about the output

- Can the signed value be negative? **Yes,** whenever the sign bit is set. The smallest is `-2^31 = -2147483648`.
- Can the flipped value be negative? **No.** It is between 0 and `2^w - 1`.
- Is the output unique? **Yes.** Each pattern has exactly 1 value of each kind.

Short questions, but 1 answer changes the code: `u` does not fit in a 32-bit `int`, and neither does `2^32`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 4 readings above → `-56 55`, `127 128`, `-1 0`, `-2147483648 2147483647`.

**Why this example?** It has a negative 8-bit value, a positive 8-bit value right below the sign boundary, an all-ones 16-bit value, and the most negative 32-bit value. It touches every width and both sides of the sign bit, and each line is small enough to check by hand.

**Example 2:** `8 0`, `8 128`, `32 4294967295` → `0 255`, `-128 127`, `-1 0`.

**Why this example?** 128 has **only** the sign bit set. It is the most negative 8-bit number, `-128`. A sign test written as `u > 128` misses exactly this pattern. And `4294967295` is 32 ones: it breaks every solution that keeps `u` or `2^32` in a 32-bit `int`.

**Example 3:** `8 255`, `16 255`, `32 255` → `-1 0`, `255 65280`, `255 4294967040`.

**Why this example?** The same number 255 gives 3 different answers. In 8 bits it is all ones, -1. In 16 bits it is `0000000011111111`: the sign bit is 0, so it is 255, and flipping turns the 8 high zeros into ones, `65535 - 255 = 65280`. This is the case that shows why the width must be part of every formula.

Let's start from bit 0 on the first reading, `w = 8, u = 200`, and write the bits out by hand:

- bit 0: `200 % 2 = 0`, then `200 / 2 = 100`.
- bit 1: `100 % 2 = 0`, then 50.
- bit 2: `50 % 2 = 0`, then 25.
- bit 3: `25 % 2 = 1`, then 12.
- bit 4: `12 % 2 = 0`, then 6.
- bit 5: `6 % 2 = 0`, then 3.
- bit 6: `3 % 2 = 1`, then 1.
- bit 7: `1 % 2 = 1`, then 0.

So the bits from 7 down to 0 are `11001000`. The signed value adds the weights of the 1 bits, with bit 7 counted as `-128`: `-128 + 64 + 8 = -56`. The flipped pattern has ones where `u` had zeros, bits 0, 1, 2, 4 and 5: `1 + 2 + 4 + 16 + 32 = 55`. That is exactly the brute force, in words.

Observations:

- **Only 1 bit decides the sign:** bit `w - 1`. The other bits have the same weight in both readings.
- **A negative value is the unsigned value minus `2^w`.** The top bit swings from `+2^(w - 1)` to `-2^(w - 1)`, a change of `2^w`.
- **Flipping `w` bits is the same as `(2^w - 1) - u`.** The mask of `w` ones minus `u` turns every 1 into 0 and every 0 into 1, with no borrow, because each bit of the mask is 1.
- **Flipping is also `u XOR mask`,** where `mask = 2^w - 1`. XOR with 1 flips a bit, XOR with 0 keeps it, so XOR with `w` ones flips exactly the `w` bits and nothing above them.

### Brute force

The plain way follows the definitions bit by bit.

```
for each reading (w, u):
    bits = the w bits of u, bit 0 first (repeat: bit = u % 2, u = u / 2)
    s = 0
    for i = 0 to w - 1:
        weight = 2^i, but -2^i when i = w - 1
        s = s + bits[i] * weight
    v = 0
    for i = 0 to w - 1:
        v = v + (1 - bits[i]) * 2^i
    print s, v
```

This is clearly correct, because it is the definition of two's complement and of NOT, written as a loop.

Is it too slow? It does about `3w` steps per reading, at most 96 for `w = 32`, so about `3 · 10^4 · 96 ≈ 3 · 10^6` steps in total. That is fast enough in any language. So here the brute force is not slow; it is just long, and every extra line is a place for a bug. We keep it as our checker, `brute.py`, and look for 2 short formulas instead.

> **Note:** Not every brute force is too slow. Sometimes the direct loop over the bits is fine, and the gain from the better idea is shorter, safer code, not speed. Say that honestly in an interview: "this is O(w) per query, which is fine, but there is an O(1) formula."

### Optimal

We already found both formulas in the observations. Let's turn them into bit operations.

**The sign bit.** To check bit `i` of `u`, shift `u` right by `i` places and look at the lowest bit: `(u >> i) & 1`. For the sign bit, `i = w - 1`:

```
sign = (u >> (w - 1)) & 1
```

For `u = 200, w = 8`: `200 >> 7` is 1 (only bit 7 survives), and `1 & 1 = 1`. Set. For `u = 127`: `127 >> 7` is 0. Clear.

**The signed value.**

```
s = u - 2^w   if sign is 1
s = u         if sign is 0
```

**The flipped value.** Build the mask of `w` ones, `full = 2^w - 1`, and XOR:

```
full = (1 << w) - 1
v = u ^ full
```

For `w = 8`, `full = 255 = 11111111`, and `200 ^ 255 = 55`.

Let's walk Example 1 with the formulas:

- `8 200`: `full = 255`; `200 >> 7 = 1`, set; `s = 200 - 256 = -56`; `v = 200 ^ 255 = 55`.
- `8 127`: `127 >> 7 = 0`, clear; `s = 127`; `v = 127 ^ 255 = 128`.
- `16 65535`: `full = 65535`; `65535 >> 15 = 1`, set; `s = 65535 - 65536 = -1`; `v = 0`.
- `32 2147483648`: `full = 4294967295`; `2147483648 >> 31 = 1`, set; `s = 2147483648 - 4294967296 = -2147483648`; `v = 2147483647`.

The same 4 lines as the expected output.

**Why is it correct?** Two's complement gives bit `w - 1` the weight `-2^(w - 1)` and every other bit `2^i`. Unsigned gives every bit `2^i`. So the 2 readings differ by `2^w` exactly when bit `w - 1` is 1, and are equal otherwise. That is our `s`. For `v`, XOR with 1 flips a bit and XOR with 0 keeps it; `full` has 1s in bits `0..w - 1` and 0s above, so `u ^ full` flips exactly the `w` bits of the pattern and keeps the zeros above them. That is `~u` in `w` bits.

Now the tempting wrong turns.

**Wrong turn 1: use `~u` directly.** It is the NOT operator, so it looks like the answer. **But this gives the wrong answer!** In C++ with `long long u = 200`, `~u` flips all 64 bits, and the result is `-201`. In Python, `~200` is also `-201`, because Python treats a number as if it had endless leading zeros, and `~` turns them all into ones. The lesson: `~` flips the whole machine word. When the pattern is narrower than the word, flip with a mask, `u ^ full`, or keep `~u & full`.

**Wrong turn 2: forget the sign.** Printing `u` as the signed value works on `8 127` and fails on `8 200`. It is the most natural slip, because the input "looks like" a number already.

**Wrong turn 3: the sign test `u > 2^(w - 1)`.** The negative patterns are `2^(w - 1)` to `2^w - 1`. The first of them, `2^(w - 1)` itself, has only the sign bit set and is the most negative value: 128 means -128 in 8 bits. With `>` instead of `>=`, it prints 128. Testing the bit with `(u >> (w - 1)) & 1` avoids the comparison and the off-by-one.

**Wrong turn 4: the int shift at `w = 32`.** This one hides well, because 8-bit and 16-bit readings pass. In C++, `1 << 32` with an `int` 1 is **undefined behaviour**: the shift count must be less than the width of the type, 32. On many machines it gives 1, because the CPU keeps only the low 5 bits of the count, but the compiler may assume it never happens and produce anything. In Java the rule is defined: an `int` shift uses only the low 5 bits of the count, so `1 << 32` is `1 << 0 = 1`, and `1 << 31` is `-2147483648`. Then `full = (1 << 32) - 1 = 0`, and the flip prints `u` unchanged. The fix is a 64-bit literal:

- C++: `1LL << w`, a `long long` 1, so the shift is done in 64 bits.
- Java: `1L << w`, a `long` 1, for the same reason. Java uses the low 6 bits of the count for a `long` shift, so counts up to 63 work.

**C++: 64-bit values, the sign bit, and a mask of `w` ones.**

```cpp
int w;
long long u;
cin >> w >> u;
long long full = (1LL << w) - 1;
long long s;
if ((u >> (w - 1)) & 1) {
    s = u - (1LL << w);
} else {
    s = u;
}
long long v = u ^ full;
cout << s << ' ' << v << '\n';
```

`u` is at most `2^32 - 1`, so `u >> 31` is 0 or 1, and `u - 2^32` is at least `-2^32`. Everything fits in `long long` with room to spare.

**Java: the same with `long` and `1L`.**

```java
int w = in.nextInt();
long u = in.nextLong();
long full = (1L << w) - 1;
long s;
if (((u >> (w - 1)) & 1) == 1) {
    s = u - (1L << w);
} else {
    s = u;
}
long v = u ^ full;
out.append(s).append(' ').append(v).append('\n');
```

Java needs `== 1` because an `if` takes a `boolean`, not a number. Since `u` is never negative here, `>>` and `>>>` give the same result; we use `>>`.

There is a second neat way in C++ and Java: **casts**. In C++, `(int8_t)u`, `(int16_t)u` and `(int32_t)u` reinterpret the low bits as a signed value (well defined since C++20, and done this way by every common compiler before). In Java, `(byte)`, `(short)` and `(int)` casts do the same. It is short, but it hides the idea, and it needs a different cast for each width. The formula `u - 2^w` works for any width, which is why we teach it first.

## Writing The Solution

If the formulas are clear, this part is short. Sanity checks first:

- Is `u` read into a 64-bit type, since it can be 4294967295?
- Is `2^w` built with `1LL << w` (C++) or `1L << w` (Java), never with an `int` 1?
- Is the sign bit `w - 1`, not `w`?
- Does the sign test include the pattern `2^(w - 1)` itself?
- Is the flip done with a mask of `w` ones, not with a bare `~u`?
- Are the 2 numbers printed in the right order, signed value first?

[[code-tabs]]

All 5 programs use the same 2 formulas. C++, Java and C work in 64 bits with a `1LL` or `1L` shift. Python has no fixed width, so `1 << 32` is fine there, but its `~` is the endless kind, which is why it also uses the XOR mask. JavaScript is the odd one: its bit operators work on 32-bit signed numbers, so `u >> 31` would treat 4294967295 as -1 and `1 << 32` gives 1. The JavaScript program uses plain arithmetic instead (`2 ** w`, `u >= half`, `size - 1 - u`), which is exact for numbers below 2^53. Java and C++ build the whole output in 1 buffer, because 3 · 10^4 separate prints would be slower.

## Testing / Reflection

Let's run the code on Example 1 and watch the sign bit decide each line.

[[visual:signed-dry-run]]

The first reading has its sign bit set and loses 256. The second has it clear and stays. The 16-bit all-ones pattern becomes -1, and the 32-bit pattern with only bit 31 set becomes the most negative 32-bit value. Each flip is 1 XOR with the mask.

**Time complexity:** O(q). Each reading takes a fixed number of operations: 1 shift and test, at most 1 subtraction, 1 XOR. The brute force is O(q · w), at most 32 times more work, which is also fine here.

**Space complexity:** O(1) besides the output buffer.

Interesting observations:

- **The bits do not change; only their meaning does.** Signed and unsigned are 2 readings of the same pattern, and they differ only in the weight of the top bit.
- **"Negative" means "unsigned minus `2^w`".** That 1 subtraction is the whole of two's complement.
- **`~` flips the whole word.** For a narrower pattern, XOR with a mask of `w` ones.
- **`1 << 32` is a trap in C++ and Java.** Use `1LL` or `1L` whenever the shift count can reach 31 or more.
- **`2^(w - 1)` is the boundary pattern.** It is the most negative value, and the first to break a `>` test.

How we tested it:

- The brute force, adding bit weights one by one, checked every small test.
- Tests with only the sign bit set (128, 32768, 2147483648) catch `u > half`.
- Tests with `w = 32`, many of them, catch every `int` shift.
- Tests where the same `u` comes with 3 widths catch code that ignores `w`.
- Tests full of negative patterns catch the forgotten sign.
- The longest output, 3 · 10^4 lines of `-2147483648 2147483647`, checks fast printing.

Common mistakes:

- Printing `u` as the signed value.
- Using `~u` without a mask, which prints a negative "flip".
- Writing `1 << w` with an `int` 1 when `w = 32`.
- Testing bit `w` instead of bit `w - 1`.
- Reading `u` into an `int`, which overflows above 2147483647.
- Using `>>` on a 32-bit signed value in JavaScript.

Related problems in this chapter: `lamp-row-toggle` (set, clear and flip single bits with masks), `highest-bit-of-ids` (find the top set bit of a 64-bit value), `swap-neighbour-bits` (masks and unsigned shifts on 32 bits), and `mirror-32-bit-code` (reverse all 32 bits of a pattern).

Interview follow-ups:

- **How do you go back from a signed value `s` to the pattern?** If `s < 0`, the pattern is `s + 2^w`; otherwise it is `s`. In C++ and Java, `s & full` does the same in 1 step, because the 64-bit form of a negative `s` already has the right low `w` bits.
- **What is `-u` in `w` bits?** In two's complement, `-u = ~u + 1`. So the flipped value plus 1 (and kept to `w` bits) is the pattern of `-s`. Try it: `55 + 1 = 56`, and `-(-56) = 56`.
- **What if `w` could be any number from 1 to 63?** The same formulas work, as long as `1LL << w` stays below `2^63`. For `w = 64` you need an unsigned 64-bit type, because `2^64` does not fit in `long long`.
- **How does sign extension work?** Copying an 8-bit signed value into 32 bits fills the new high bits with copies of the sign bit. That is exactly what `s & 0xFFFFFFFF` shows: -56 becomes 4294967240, a 32-bit pattern whose top 24 bits are all ones.
- **Why do computers use two's complement at all?** Because adding signed numbers is then the same circuit as adding unsigned ones; only the reading changes.

**Revision card:** sign bit `(u >> (w - 1)) & 1`; signed value `u - 2^w` if set, else `u`; flip `u ^ ((1 << w) - 1)`; build `2^w` with `1LL << w` / `1L << w`; O(1) per reading.

**Bits are just bits: the meaning lives in the weight of the top bit and in the width you keep, so always say both out loud before you write a shift.**
