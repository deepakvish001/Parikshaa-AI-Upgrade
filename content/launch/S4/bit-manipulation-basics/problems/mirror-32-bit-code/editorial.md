## Problem

**Each code `x` has exactly 32 bits, leading zeros included. Reverse their order, so bit `i` goes to bit `31 - i`, and print the new number.**

```
Input:
2
1
13

Output:
2147483648
2952790016
```

The code 1 is 31 zeros followed by a single 1 at bit 0. Reversed, that 1 sits at bit 31, so the answer is `2^31 = 2147483648`. The code 13 is `1101` at the low end. Reversed, `1011` sits at the top, bits 31 to 28, and 28 zeros follow: `2^31 + 2^29 + 2^28 = 2952790016`.

## Understand The Problem

Let's not jump to code. The word "reverse" sounds simple, and that is exactly why it is easy to get wrong. Let's pin down what is reversed.

Bits are **numbered from 0** (the lowest, worth 1) **to 31** (the highest, worth `2^31`). The strip on the tiffin always has **all 32 marks**, even the blank ones at the front. Reversing the strip sends:

- bit 0 to bit 31,
- bit 1 to bit 30,
- ...,
- bit `i` to bit `31 - i`,
- ...,
- bit 31 to bit 0.

The most important detail, in bold: **the leading zeros take part.** The code 13 is not just `1101`. It is `00000000 00000000 00000000 00001101`, and its reverse is `10110000 00000000 00000000 00000000`. If you reverse only `1101` into `1011` you get 11, which is wrong.

Other details that decide the output:

- **The answer is a 32-bit unsigned number,** from 0 to 4294967295. Every odd code has bit 0 set, so its answer has bit 31 set, which is above `2^31 - 1`.
- **Reversing twice gives the code back.** That is a handy self-check for your program.
- **Some codes do not change:** 0, all ones, and any code that reads the same from both ends.

The shape of the solution, before we know it:

```
for each code x:
    y = 0
    for each position i from 0 to 31:
        put bit i of x at position 31 - i of y
    print y
```

We do not know the best code yet, but we know exactly what each bit must do.

> **Note:** In an interview, ask "how many bits wide is the value?" for any reverse problem. Reversing 8 bits, 32 bits and "only the used bits" give 3 different answers for the same number.

### Questions about the input

- How many codes? **From 1 to 5 · 10^4.**
- How big is a code? **From 0 to 2^32 - 1 = 4294967295.**
- Does it fit in an `int`? **No.** A signed 32-bit `int` stops at 2147483647. Use `uint32_t` in C++. In Java, read a `long`; you can then keep the 32 bits in an `int` if you shift with `>>>` and print it as unsigned.
- Can a code be 0? **Yes.** Its reverse is 0.

### Questions about the output

- Can the answer be much bigger than the code? **Yes.** 1 becomes 2147483648.
- Can it be smaller? **Yes.** 2147483648 becomes 1.
- Is it unique? **Yes.**

Short questions, but 2 of them shape the code: count all 32 bits, and keep everything unsigned.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `1, 13` → `2147483648, 2952790016`.

**Why this example?** 1 is the smallest code with a mark, and the answer shows at once whether the leading zeros were counted: it must be `2^31`, not 1. 13 has several bits, so we can see the order inside them flip, `1101` into `1011`.

**Example 2:** `0, 4294967295, 2147483648` → `0, 4294967295, 1`.

**Why this example?** 0 and all ones are their own reverse. `2147483648` has only bit 31, which must land at bit 0. A loop that runs 31 times instead of 32 never reads bit 31 and prints 0 here.

**Example 3:** `6, 65535, 2863311530` → `1610612736, 4294901760, 1431655765`.

**Why this example?** 65535 is the low 16 bits, and its reverse is the high 16 bits. `2863311530` is `1010...10`, every odd bit; since `31 - i` is even when `i` is odd, its reverse is every even bit, `0101...01 = 1431655765`. These patterns check that every bit, not only the low ones, moves to the right place.

Let's start from bit 0 on the code 13 and build the answer by hand. The idea: read the bits of `x` from bit 0 upward, and push each one into `y` from the right, shifting `y` left each time. The first bit we push in gets shifted the most, 31 times, so it ends at bit 31.

- `i = 0`: bit 0 of 13 is 1. `y = (0 << 1) | 1 = 1`.
- `i = 1`: bit 1 is 0. `y = (1 << 1) | 0 = 2` (binary `10`).
- `i = 2`: bit 2 is 1. `y = (2 << 1) | 1 = 5` (`101`).
- `i = 3`: bit 3 is 1. `y = (5 << 1) | 1 = 11` (`1011`).
- `i = 4` to `31`: all bits are 0. Each round only shifts `y` left: 28 more shifts.

After `i = 3` we have `1011`, which is 13's 4 bits in reverse. The 28 extra shifts are the leading zeros of the code, now at the end. `11 · 2^28 = 2952790016`. That is the answer.

Observations:

- **The loop must run exactly 32 times.** Each round places 1 bit. Stopping early, for example when `x` becomes 0, drops the leading zeros.
- **Every round is 1 shift and 1 OR.** That is cheap: 32 rounds per code.
- **Reversing is a fixed rearrangement of positions.** Bit `i` always goes to `31 - i`, whatever the value. So we can move many bits at once with masks, the way we swapped neighbouring bits.
- **Reversing twice gives back `x`.** We can use that to test.

### Brute force

The plainest way uses a string.

```
for each code x:
    s = x written in binary with exactly 32 digits (leading zeros added)
    reverse s
    y = s read back as a binary number
    print y
```

It is clearly correct, as long as the string really has 32 digits. Many languages print binary without leading zeros (`bin(13)` in Python is `0b1101`), so the padding is the 1 step you must not forget.

Is it too slow? Building, reversing and parsing a 32-character string is about 100 steps per code, so about `5 · 10^6` steps for `5 · 10^4` codes. That is fine. Here the brute force is not too slow, just roundabout: it leaves the world of bits, makes a string, and comes back. It is our checker, `brute.py`.

> **Note:** Converting to a string is a good first answer when you are stuck, because it is easy to check. Then improve it. An interviewer usually asks next: "can you do it with bit operations only?"

### Optimal

**Way 1: the 32-step loop.** We already ran it by hand.

```
y = 0
for i = 0 to 31:
    y = (y << 1) | ((x >> i) & 1)
```

`(x >> i) & 1` reads bit `i` of `x`. `y << 1` makes room at the bottom, and `| bit` puts the bit there. After 32 rounds, the bit read first, bit 0, has moved up 31 places to bit 31, and the bit read last, bit 31, sits at bit 0. That is exactly `i → 31 - i`. It is O(32) per code, simple, and fast enough for this problem.

**Way 2: 5 rounds of swaps.** Here is a neat idea that needs no loop. Look at 8 bits `abcdefgh` first:

- Swap neighbouring bits: `ab cd ef gh` → `ba dc fe hg`.
- Swap neighbouring pairs: `badc fehg` → `dcba hgfe`.
- Swap the 2 halves of 4: `dcbahgfe` → `hgfedcba`.

3 rounds, and the 8 bits are reversed. For 32 bits we need 5 rounds: swap blocks of 1, 2, 4, 8 and 16 bits. Each round uses 1 mask that picks the lower block of every pair of blocks:

```
y = ((y >> 1)  & 0x55555555) | ((y & 0x55555555) << 1)    // blocks of 1 bit
y = ((y >> 2)  & 0x33333333) | ((y & 0x33333333) << 2)    // blocks of 2 bits
y = ((y >> 4)  & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4)    // blocks of 4 bits
y = ((y >> 8)  & 0x00FF00FF) | ((y & 0x00FF00FF) << 8)    // blocks of 8 bits
y = (y >> 16) | ((y & 0x0000FFFF) << 16)                   // the 2 halves
```

The masks are easy to read in hex. `5` is `0101`: every other bit. `3` is `0011`: every other pair. `0F` is `00001111`: every other group of 4. `00FF` is every other byte, and `0000FFFF` is the low half. In each line, the right part takes the lower blocks and moves them up; the left part moves everything down and keeps only what lands in the lower blocks. The first line is exactly the neighbour swap from `swap-neighbour-bits`.

Let's run the code 1 through the 5 rounds. Its only bit starts at bit 0:

- round 1: bit 0 moves up 1 to bit 1, `y = 2`.
- round 2: bit 1 is in the lower pair, moves up 2 to bit 3, `y = 8`.
- round 3: bit 3 is in the lower group of 4, moves up 4 to bit 7, `y = 128`.
- round 4: bit 7 is in the lower byte, moves up 8 to bit 15, `y = 32768`.
- round 5: bit 15 is in the low half, moves up 16 to bit 31, `y = 2147483648`.

`1 + 2 + 4 + 8 + 16 = 31` places in total: from bit 0 to bit 31. Correct.

**Why is it correct?** Write the position `i` in 5 binary digits. Round 1 flips the lowest digit of every position (bit 0 ↔ 1, 2 ↔ 3, ...). Round 2 flips the second digit, round 3 the third, and so on. After all 5 rounds every digit of `i` is flipped, and flipping all 5 digits of a number from 0 to 31 gives `31 - i`. So bit `i` lands at `31 - i`.

Now the tempting wrong turns.

**Wrong turn 1: loop until `x` is 0.** `while (x > 0) { y = (y << 1) | (x & 1); x >>= 1; }` is a well-known way to reverse "the digits" of a number, and it looks right on paper. **But this gives the wrong answer!** For the code 13 it stops after 4 rounds and prints 11, because the 28 leading zeros never get their rounds. The lesson: when the width is fixed, the number of rounds is fixed too, 32, whatever the value.

**Wrong turn 2: 31 rounds.** Writing `i < 31` or `i <= 30` by habit loses 1 round. Every bit lands 1 place too low, at `30 - i`, and bit 31 of the code is never read. The code `2147483648` prints 0. Check the count: positions 0 to 31 are 32 positions.

**Wrong turn 3: printing a signed `int` in Java.** The bits are right, but when bit 31 of the answer is set (every odd code), Java prints the `int` as a negative number: the code 1 prints -2147483648. Use `Integer.toUnsignedString(y)`, or keep the answer in a `long`.

**Wrong turn 4: `>>` in the Java mask version.** With `y` negative, `y >> 1` copies bit 31 into bit 30, and the first round already goes wrong. The masks then hide part of the damage, which makes the bug hard to see. Use `>>>`.

**C++: unsigned 32-bit, 5 rounds.**

```cpp
unsigned long long in;
cin >> in;
uint32_t y = (uint32_t)in;
y = ((y >> 1) & 0x55555555u) | ((y & 0x55555555u) << 1);
y = ((y >> 2) & 0x33333333u) | ((y & 0x33333333u) << 2);
y = ((y >> 4) & 0x0F0F0F0Fu) | ((y & 0x0F0F0F0Fu) << 4);
y = ((y >> 8) & 0x00FF00FFu) | ((y & 0x00FF00FFu) << 8);
y = (y >> 16) | ((y & 0x0000FFFFu) << 16);
cout << y << '\n';
```

With `uint32_t`, `>>` fills with 0 and `<<` drops anything above bit 31, which is exactly the 32-bit world of the problem.

**Java: an `int` with `>>>`, printed as unsigned.**

```java
int y = (int) in.nextLong();
y = ((y >>> 1) & 0x55555555) | ((y & 0x55555555) << 1);
y = ((y >>> 2) & 0x33333333) | ((y & 0x33333333) << 2);
y = ((y >>> 4) & 0x0F0F0F0F) | ((y & 0x0F0F0F0F) << 4);
y = ((y >>> 8) & 0x00FF00FF) | ((y & 0x00FF00FF) << 8);
y = (y >>> 16) | ((y & 0x0000FFFF) << 16);
out.append(Integer.toUnsignedString(y)).append('\n');
```

Java also has a library call, `Integer.reverse(x)`, which does the same 32-bit reverse. It is good to know it exists, and good to know how it works inside: this is it.

## Writing The Solution

If the rounds are clear, this part is short. Sanity checks first:

- Does the method count all 32 bits, leading zeros included?
- If it is a loop, does it run exactly 32 times?
- Is the value unsigned 32-bit (C++), or shifted with `>>>` (Java)?
- Are the 5 masks and shifts paired right: 1 with `0x55555555`, 2 with `0x33333333`, 4 with `0x0F0F0F0F`, 8 with `0x00FF00FF`, 16 with `0x0000FFFF`?
- Is the answer printed as unsigned?
- Does the code 1 give 2147483648, and 2147483648 give 1?

[[code-tabs]]

The Python, C++, Java and JavaScript programs use the 5 rounds. The C program shows the other way, the loop of exactly 32 shifts, with `unsigned int`. Python has no fixed width, but every round keeps the value inside 32 bits, because each mask only lets bits move to places below 32. JavaScript's bit operators are 32-bit, so it uses `>>>` and ends with `>>> 0` to read the result as unsigned. Java and C++ collect all output lines in 1 buffer.

## Testing / Reflection

Let's run the code on Example 1 and watch the bits travel.

[[visual:mirror-dry-run]]

For the code 1, the single bit climbs 1, 2, 4, 8 and 16 places, 31 in total, from bit 0 to bit 31. For 13, the rounds go through 14, 11, 176 and 45056 before the last swap of halves puts `1011` at the top: 2952790016.

**Time complexity:** O(q). Each code takes 5 rounds of a few operations each, about 25 operations; the loop way takes 32 rounds of 3 operations. Both are constant per code. The string brute force is also O(q · 32), only with a larger constant.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A fixed width means a fixed number of rounds.** The value does not decide when to stop.
- **Reversing flips every binary digit of the position.** `31 - i` is `i` with its 5 digits flipped, which is why 5 rounds are enough.
- **Divide and conquer works on bits too.** Swap halves of halves of halves: 5 rounds for 32 bits, 6 for 64.
- **The first round is the neighbour swap.** Problems in this chapter build on each other.
- **Reversing twice is the identity.** Use it as a quick test of any reverse code.

How we tested it:

- The brute force, through a 32-digit string, checked every small test.
- Small codes with many leading zeros catch the "loop until 0" mistake.
- Codes with bit 31 set catch a 31-round loop.
- Odd codes, whose answers have bit 31, catch a signed print in Java.
- Codes with a single bit at a random place check that every position lands right.
- Codes that read the same both ways must come back unchanged.

Common mistakes:

- Reversing only the used bits.
- Running the loop 31 times.
- Printing a negative number in Java.
- Using `>>` instead of `>>>` in Java.
- Pairing a mask with the wrong shift, for example `0x33333333` with a shift of 4.
- Forgetting the padding when using a binary string.

Related problems in this chapter: `swap-neighbour-bits` (round 1 of this problem on its own), `signed-pattern-reader` (the same 32 bits read as signed and unsigned), `highest-bit-of-ids` (the top set bit, which is what reversing turns into the lowest set bit), and `flip-bit-range-mask` (masks for ranges of bits).

Interview follow-ups:

- **How do you reverse 64 bits?** Add a 6th round that swaps the 2 halves of 32 bits, and widen every mask to 16 hex digits, in a 64-bit unsigned type: in C++ `unsigned long long` with literals like `0x5555555555555555ULL`; in Java a `long` with `0x5555555555555555L` and `>>>`. In Java the `L` is required, or the literal does not compile. Java also has `Long.reverse(x)`.
- **What if you must reverse millions of codes and speed matters?** Build a table of the reverse of every byte (256 entries), then reverse the 4 bytes of the code and look each one up: 4 lookups per code.
- **How do you check if a code reads the same both ways?** Compare it with its reverse: `reverse(x) == x`.
- **What about reversing only the low `k` bits?** Reverse all 32 bits, then shift right by `32 - k`. Be careful with `k = 0`, where the shift would be 32, which is not allowed on a 32-bit type in C++.
- **Is there a link to the highest bit?** Yes. After reversing, the lowest set bit of the answer is at `31 - h`, where `h` is the highest set bit of `x`. So reverse plus `x & -x` finds the top bit, though there are more direct ways.

**Revision card:** loop exactly 32 times, `y = (y << 1) | ((x >> i) & 1)`; or 5 rounds with masks `0x55555555`, `0x33333333`, `0x0F0F0F0F`, `0x00FF00FF`, `0x0000FFFF` and shifts 1, 2, 4, 8, 16; unsigned 32-bit; Java `>>>` and `Integer.toUnsignedString`; O(1) per code.

**A reverse is only defined once you fix the width: count every leading zero, and let the width, not the value, decide how many rounds you run.**
