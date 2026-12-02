## Problem

**Each mask `x` has 32 bits. Swap bit 0 with bit 1, bit 2 with bit 3, and so on up to bit 30 with bit 31, and print the new mask.**

```
Input:
4
6
1
10
2147483648

Output:
9
2
5
1073741824
```

`6` is `0110` in binary. Bits 1 and 0 are `1 0`; swapped they are `0 1`. Bits 3 and 2 are `0 1`; swapped they are `1 0`. So the answer is `1001`, which is 9. The last mask has only bit 31 set, and the swap moves it to bit 30: `2^30 = 1073741824`.

## Understand The Problem

Let's not jump to code. First let's be sure which bits move where, because a bit problem is all about positions.

Bits are **numbered from 0**, the lowest bit, up to 31, the highest. They form **16 pairs**: `(0, 1)`, `(2, 3)`, ..., `(30, 31)`. In the story, each pair is 1 row of the bus. Inside every pair, the 2 bits trade places. No bit ever leaves its pair.

Let's name the 2 kinds of bits:

- **Even bits:** 0, 2, 4, ..., 30. Each one is the lower bit of its pair, so it **moves 1 place up**.
- **Odd bits:** 1, 3, 5, ..., 31. Each one is the higher bit of its pair, so it **moves 1 place down**.

Now the details that decide the output:

- **A pair with 2 equal bits does not change.** `00` swapped is `00`, `11` swapped is `11`. Only a pair `01` or `10` changes.
- **The answer is a 32-bit unsigned number.** It can be as large as 4294967295. It is never negative.
- **The width is fixed at 32.** Even if `x = 1`, it still has 32 bits, 31 of them zero. Bit 0 moves to bit 1, and the answer is 2.

The shape of the solution, before we know it:

```
for each mask x:
    y = x with every even bit moved up 1 and every odd bit moved down 1
    print y
```

We do not know the code yet, but we know what goes in and what comes out.

> **Note:** In an interview, ask "is the value signed or unsigned, and how many bits wide?" before touching a bit problem. Here it is unsigned and exactly 32 bits. That 1 answer decides the type and the shift operator.

### Questions about the input

- How many masks? **From 1 to 5 · 10^4.**
- How big is a mask? **From 0 to 2^32 - 1 = 4294967295.**
- Does it fit in an `int`? **No.** A signed 32-bit `int` stops at 2147483647. Use `unsigned int` (or `uint32_t`) in C++. In Java, read it as a `long`; you may then keep its 32 bits in an `int`, as long as you shift with `>>>`.
- Are there special cases like 0? **Yes:** 0 stays 0, and 4294967295 (every bit set) stays the same.

### Questions about the output

- Can the answer be bigger than the input? **Yes.** 1 becomes 2, and 1431655765 becomes 2863311530.
- Can the answer pass 32 bits? **No.** Bit 31 moves down; nothing moves above bit 31.
- Is the answer unique? **Yes.**

Short questions, but 2 of them change the code: the type must be unsigned 32-bit, and the printing must be unsigned.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `6, 1, 10, 2147483648` → `9, 2, 5, 1073741824`.

**Why this example?** It has a mask where both kinds of bits move (6), the smallest mask with a booking (1), a mask with only odd bits (10 = `1010`), and a mask with only bit 31. The last one is where signed shifts go wrong, and the small ones are easy to check in your head.

**Example 2:** `0, 4294967295, 3` → `0, 4294967295, 3`.

**Why this example?** These are the masks that do not change: no bits, all bits, and 1 full pair. If a program changes any of them, it moves bits that should stay.

**Example 3:** `2863311530, 1431655765, 3221225472` → `1431655765, 2863311530, 3221225472`.

**Why this example?** `2863311530` is `1010...10`, every odd bit, and `1431655765` is `0101...01`, every even bit. They turn into each other. These 2 numbers are exactly the masks we will use in the optimal solution. The last one has bits 31 and 30, a full pair at the top, and stays.

Let's start from bit 0 on the first mask, `x = 6 = 0110`, and walk the pairs by hand:

- pair `(0, 1)`: bit 0 is `6 & 1 = 0`, bit 1 is `(6 >> 1) & 1 = 1`. Swapped: bit 0 gets 1, bit 1 gets 0. That adds `2^0 = 1`.
- pair `(2, 3)`: bit 2 is `(6 >> 2) & 1 = 1`, bit 3 is `(6 >> 3) & 1 = 0`. Swapped: bit 2 gets 0, bit 3 gets 1. That adds `2^3 = 8`.
- pairs `(4, 5)` to `(30, 31)`: all bits are 0, nothing is added.

The answer is `1 + 8 = 9`. That is the brute force, in words.

Observations:

- **Every bit moves by exactly 1 place.** Even bits up, odd bits down. Nothing else happens.
- **The 2 groups never collide.** An even bit `2k` moves to `2k + 1`, an odd place. An odd bit `2k + 1` moves to `2k`, an even place. So after the move, the old odd bits sit on even places and the old even bits on odd places. No 2 bits land on the same place.
- **Moving a group of bits by 1 place is 1 shift,** if we can first cut out that group alone.
- **Cutting out a group is an AND with a mask** that has 1s exactly at the bits we want.

### Brute force

The plain way handles the 16 pairs 1 by 1.

```
for each mask x:
    y = 0
    for k = 0 to 15:
        low  = (x >> (2k)) & 1
        high = (x >> (2k + 1)) & 1
        y = y + high * 2^(2k) + low * 2^(2k + 1)
    print y
```

It is clearly correct: it reads both bits of every pair and writes them back the other way round.

Is it too slow? It does 16 steps per mask, so `16 · 5 · 10^4 = 8 · 10^5` steps in total. That is fast. Here the brute force is not too slow at all; it is just a loop where an index slip (`2k` against `2k + 1`) is easy to make. We keep it as our checker, `brute.py`, and look for a shorter and safer way.

> **Note:** For a fixed width like 32, a loop over the bits is O(1) per value in theory. The reason to learn the mask trick is not speed here: it is a pattern you will reuse for reversing bits, counting bits in parallel, and more.

### Optimal

The observations say: cut out the even bits, cut out the odd bits, move each group 1 place, and put them together. Let's build the 2 masks.

**The odd-bit mask.** We want 1s at bits 1, 3, 5, ..., 31. In binary, 4 bits at a time from the top: `1010 1010 ... 1010`. The hex digit for `1010` is `A`, so the mask is `0xAAAAAAAA`, 8 `A`s for 32 bits. In decimal it is 2863311530, our Example 3.

**The even-bit mask.** 1s at bits 0, 2, 4, ..., 30: `0101 0101 ... 0101`. The hex digit for `0101` is `5`, so the mask is `0x55555555`. In decimal it is 1431655765.

Then:

```
odd_part  = x & 0xAAAAAAAA      // keeps only the odd bits
even_part = x & 0x55555555      // keeps only the even bits
y = (odd_part >> 1) | (even_part << 1)
```

`>> 1` moves every odd bit 1 place down. `<< 1` moves every even bit 1 place up. The `|` (OR) puts the 2 groups together; since they never land on the same place, OR is the same as adding them.

Let's walk Example 1:

- `x = 6 = 0110`: `odd_part = 0010 = 2`, `even_part = 0100 = 4`. `2 >> 1 = 1`, `4 << 1 = 8`, `1 | 8 = 9`.
- `x = 1`: `odd_part = 0`, `even_part = 1`. `0 | 2 = 2`.
- `x = 10 = 1010`: `odd_part = 10`, `even_part = 0`. `10 >> 1 = 5`.
- `x = 2147483648`: only bit 31, an odd bit. `odd_part = 2147483648`, `even_part = 0`. `2147483648 >> 1 = 1073741824`.

The same 4 answers as the expected output.

Let's also check the 2 masks from Example 3, because they sit at the edges. For `x = 1431655765`, every even bit is set and no odd bit, so `odd_part = 0` and `even_part = x`. Shifting it 1 place up moves bit 30 to bit 31 and bit 0 to bit 1, and gives 2863311530. That answer is above `2^31 - 1`: in a signed 32-bit `int` it would read as a negative number, which is 1 more reason to keep the value unsigned. For `x = 2863311530` it is the other way round: `even_part = 0`, and `odd_part >> 1` moves bit 31 to bit 30 and bit 1 to bit 0, giving 1431655765. Both edges of the 32 bits are used, and nothing falls off.

**Why is it correct?** Bit `2k` of `x` survives the even mask and lands at `2k + 1` after `<< 1`. Bit `2k + 1` survives the odd mask and lands at `2k` after `>> 1`. No other bit lands at those 2 places, so after the OR bit `2k` of `y` is old bit `2k + 1`, and bit `2k + 1` of `y` is old bit `2k`. That is the swap, for all 16 pairs at once. And the edges are safe: `<< 1` moves bit 30 to bit 31, never past it, because bit 31 is odd and was cut out; `>> 1` moves bit 1 to bit 0, and bit 0 was cut out, so nothing falls off the end.

Now the tempting wrong turns.

**Wrong turn 1: the signed shift in Java.** Java has no unsigned `int`, so many people keep the mask in an `int`. That works for AND, OR and `<<`. **But this gives the wrong answer!** When bit 31 is set, the `int` is negative, and `>>` is an **arithmetic** shift: it fills the new top bit with a copy of the sign bit. So `(x & 0xAAAAAAAA) >> 1` with bit 31 set keeps bit 31 and adds bit 30. On `2147483648` it prints 3221225472 instead of 1073741824. The lesson: in Java, use `>>>`, the **logical** shift, which always fills with 0. In C++, use an unsigned type, where `>>` already fills with 0.

**Wrong turn 2: the masks with the wrong shifts.** `((x & 0x55555555) >> 1) | ((x & 0xAAAAAAAA) << 1)` looks the same at a glance. But it moves the even bits down, so bit 0 falls off, and the odd bits up, so bit 31 goes to bit 32. On `x = 1` it prints 0. A quick check with `x = 1` (the answer must be 2) catches it. The lesson: say in words which group goes which way, then write the code.

**Wrong turn 3: masks that are too short.** `0xAAAA` and `0x5555` have only 4 hex digits, 16 bits. Every booking in seats 16 to 31 is lost. Count the digits: a 32-bit mask needs 8 hex digits.

**C++: unsigned 32-bit, so `>>` fills with 0.**

```cpp
const uint32_t ODD = 0xAAAAAAAAu;
const uint32_t EVEN = 0x55555555u;
unsigned long long in;
cin >> in;
uint32_t x = (uint32_t)in;
uint32_t odd_part = x & ODD;
uint32_t even_part = x & EVEN;
uint32_t y = (odd_part >> 1) | (even_part << 1);
cout << y << '\n';
```

The `u` at the end of the literals makes them unsigned on purpose. With `uint32_t`, `even_part << 1` cannot overflow into undefined behaviour: unsigned arithmetic wraps, and bit 31 of `even_part` is 0 anyway.

**Java: an `int` holding 32 bits, shifted with `>>>`.**

```java
final int ODD = 0xAAAAAAAA;
final int EVEN = 0x55555555;
int x = (int) in.nextLong();
int odd_part = x & ODD;
int even_part = x & EVEN;
int y = (odd_part >>> 1) | (even_part << 1);
out.append(Integer.toUnsignedString(y)).append('\n');
```

3 details matter here. `in.nextLong()`, because `Integer.parseInt("4294967295")` throws. The cast `(int)` keeps exactly the low 32 bits. And `Integer.toUnsignedString(y)`, because `y` itself may be negative as an `int`, while the answer must be printed as unsigned. `0xAAAAAAAA` as a Java `int` literal is negative, and that is fine: it has the right 32 bits.

## Writing The Solution

If the masks are clear, this part is short. Sanity checks first:

- Is the value kept in an unsigned 32-bit type (C++), or shifted with `>>>` (Java)?
- Does the odd mask `0xAAAAAAAA` go with `>> 1`, and the even mask `0x55555555` with `<< 1`?
- Do both masks have 8 hex digits?
- Is the answer printed as unsigned?
- Does `x = 1` give 2 and `x = 2` give 1?

[[code-tabs]]

All 5 programs do the same 2 ANDs, 2 shifts and 1 OR. C uses `unsigned int` with `%u`. Python's integers have no fixed width, but the answer still fits in 32 bits because bit 31 only moves down. JavaScript's bit operators work on 32-bit signed numbers, which is exactly our width, so it uses `>>>` and a final `>>> 0` to turn the result into an unsigned number. Java and C++ build all the output lines in 1 buffer.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 groups move.

[[visual:pair-swap-dry-run]]

For 6, the odd part 2 moves down to 1 and the even part 4 moves up to 8, so the answer is 9. For 2147483648, the only bit is odd and moves down to bit 30. Every mask needs the same 5 operations, whatever its bits are.

**Time complexity:** O(q). Each mask takes a fixed 5 operations. The brute force is O(16 · q), also fine, but longer.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A mask lets you work on many bits at once.** 1 AND picks 16 bits, 1 shift moves all 16. This is the idea behind many fast bit tricks.
- **`0xA` is `1010` and `0x5` is `0101`.** Knowing a few hex digits by heart makes masks easy to write and check.
- **Groups that never collide can be joined with OR.** Here the even and odd bits trade places, so their shifted copies never overlap.
- **Signed shifts copy the sign bit.** Java's `>>` and C++ `>>` on a negative signed number fill with 1s. For bit patterns, use `>>>` in Java and unsigned types in C++.
- **Test with `x = 1` and `x = 2^31`.** The lowest and highest bits catch most slips.

How we tested it:

- The brute force, swapping pair by pair, checked every small test.
- Tests with bit 31 set and bit 30 clear catch the signed `>>` in Java.
- Tests with `x = 1`, and masks with bit 0 and bit 31 set, catch swapped masks.
- Tests with bookings only in seats 16 to 31 catch 16-bit masks.
- Tests where every pair is `00` or `11` check that nothing moves when it should not.
- The answers above 2^31 - 1 check unsigned printing.

Common mistakes:

- Using `>>` on a Java `int` with bit 31 set.
- Swapping which mask goes with which shift.
- Writing a mask with too few hex digits.
- Reading 4294967295 with `Integer.parseInt` or into a C++ `int`.
- Printing a Java `int` as signed.
- In JavaScript, forgetting `>>> 0`, which leaves a negative number.

Related problems in this chapter: `signed-pattern-reader` (signed and unsigned readings of the same bits), `mirror-32-bit-code` (reverse all 32 bits, which can be built from swaps like this one), `lamp-row-toggle` (set, clear and flip 1 bit), and `flip-bit-range-mask` (build a mask for a range of bits).

Interview follow-ups:

- **How do you do the same for 64 bits?** Use 16 hex digits and a 64-bit unsigned type: `0xAAAAAAAAAAAAAAAAULL` and `0x5555555555555555ULL` in C++ with `unsigned long long`; in Java, `0xAAAAAAAAAAAAAAAAL` and `0x5555555555555555L` with `>>>`. In Java the `L` is required: without it the literal is an `int` and does not compile. In C++ the `ULL` states the unsigned 64-bit type on purpose, so nobody has to guess what type the compiler picked.
- **How do you swap neighbouring pairs of bits, 2 at a time?** The same idea with masks `0xCCCCCCCC` (`1100` repeated) and `0x33333333`, and shifts of 2.
- **How do you swap 2 single bits `i` and `j`?** If they differ, flip both: `x ^= (1u << i) | (1u << j)`. If they are equal, nothing changes.
- **How does this help to reverse all 32 bits?** Swap neighbours, then pairs, then groups of 4, 8 and 16. After 5 such steps the bits are reversed. That is a fast way to solve `mirror-32-bit-code`.
- **Can you do it without masks?** Yes, with the brute-force loop, but the mask version has no loop and no index to get wrong.

**Revision card:** `y = ((x & 0xAAAAAAAA) >> 1) | ((x & 0x55555555) << 1)`; odd bits down, even bits up; unsigned 32-bit in C++, `>>>` and `Integer.toUnsignedString` in Java; O(1) per mask.

**A mask turns 16 small moves into 1 shift: pick the group, move it, and join the groups with OR, and always ask whether your shift copies the sign bit.**
