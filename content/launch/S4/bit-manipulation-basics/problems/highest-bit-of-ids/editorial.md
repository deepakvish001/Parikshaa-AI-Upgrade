## Problem

**For each ID `x` (with `0 ≤ x < 2^63`), print the index of its highest set bit and the number of bits `x` needs (bits are numbered from 0, the lowest bit). For `x = 0` there is no set bit and it needs 0 bits, so print `-1 0`.**

```
Input:
4
13
1
0
64

Output:
3 4
0 1
-1 0
6 7
```

`13` is `1101` in binary. Its highest 1 is at bit 3, and writing it takes 4 bits. So we print `3 4`. `1` is `1`: top bit 0, 1 bit. `0` has no 1 at all: `-1 0`. `64` is `1000000`: top bit 6, 7 bits.

## Understand The Problem

Let's not jump to code. Let's first pin down the 2 numbers and how they relate, because the rule for 0 is where most programs slip.

The clerk stores each ID in a field of bits. The field must be wide enough to hold the ID, and no wider. The **width** `w` of `x` is the number of binary digits of `x`, without leading zeros. The **highest set bit** `h` is the position of the leftmost 1, counted **from 0 at the right end**.

For every `x ≥ 1` these are tied: the leftmost 1 is the last digit you write, so **`w = h + 1`**. `13 = 1101` has digits at bits 0, 1, 2 and 3; the top 1 is at 3, and there are 4 digits.

And `x = 0`? The statement defines it: there is **no set bit**, so `h = -1`, and the ID needs **0 bits**. Notice that `w = h + 1` still holds: `-1 + 1 = 0`. That is not luck; it is the reason the statement picked -1.

Another way to say it, which you will use often: `w` is the smallest number with **`x < 2^w`**. For `13`, `2^3 = 8 ≤ 13 < 16 = 2^4`, so `w = 4`. For `0`, `0 < 2^0 = 1`, so `w = 0`. For `64 = 2^6`, `64 < 2^7`, so `w = 7`, not 6. **A power of two needs 1 bit more than its exponent.** This is where floating-point tricks go wrong.

Now the details that decide the code:

- **`x` can be 0.** We must print `-1 0`, not `0 1`.
- **`x` can be as large as `2^63 - 1`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Its answer is `62 63`.
- **The width is at most 63,** and the index at most 62.
- **One line per ID,** in the input order.

The shape of the solution, before we know it:

```
read q -> for each x: find the leftmost 1 (or none) -> print its index h and the width h + 1
```

> **Note:** When a problem defines a special output for 0, check whether a general formula already gives it. Here `w = h + 1` with `h = -1` gives 0, so one formula covers every `x`, and the special case in your code can be tiny.

### Questions about the input

- How many IDs? **From 1 to 2 · 10^4.**
- How small can `x` be? **0.**
- How large? **`2^63 - 1`,** which is `9223372036854775807`.
- Is every ID a power of two? **No.** Any value in the range can come.

### Questions about the output

- What is printed for 0? **`-1 0`.**
- Is the second number always the first plus 1? **Yes,** for every `x`, 0 included.
- Is the answer unique? **Yes.**

Short questions, but each one changes the code: the 64-bit type, the 0 case, and the off-by-one at powers of two.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `13, 1, 0, 64` → `3 4`, `0 1`, `-1 0`, `6 7`.

**Why this example?** It has an ordinary number, the smallest non-zero ID, the special ID 0, and a power of two. Each one tests a different line of thought: the normal case, the bottom edge, the definition for 0, and the "1 bit more than the exponent" rule.

**Example 2:** `9223372036854775807, 4294967296, 4294967295` → `62 63`, `32 33`, `31 32`.

**Why this example?** These break 32-bit code. `2^63 - 1` is the largest ID, 63 ones. `2^32` is the first value with a 1 above bit 31, and `2^32 - 1` is the largest value that fits in 32 bits. They sit on either side of the 32-bit border.

**Example 3:** `1125899906842623, 1125899906842624, 1000` → `49 50`, `50 51`, `9 10`.

**Why this example?** `2^50 - 1` and `2^50` are neighbours with different widths. A floating-point `log2` cannot tell them apart well, as we will see. `1000` is a plain number: `512 ≤ 1000 < 1024`, so its top bit is 9.

Let's start from bit 0 on `13` and find the width the slow way. We shift `x` right until it is 0 and count the shifts.

- `13 >> 0 = 13`, not 0. Width at least 1.
- `13 >> 1 = 6`, not 0. Width at least 2.
- `13 >> 2 = 3`, not 0. Width at least 3.
- `13 >> 3 = 1`, not 0. Width at least 4.
- `13 >> 4 = 0`. Stop. The width is 4, and the top bit is `4 - 1 = 3`.

For `x = 0` the very first test, `0 >> 0 = 0`, stops at once: width 0, top bit -1. The loop gets 0 right without any special case.

Observations:

- **The width is the number of right shifts that turn `x` into 0.**
- **The top bit is the width minus 1,** for every `x`, 0 included.
- **A power of two `2^k` has width `k + 1`.** Its 1 is at bit `k`.
- **`2^k - 1` has width `k`:** it is `k` ones.

### Brute force

The plain way is that shift loop.

```
for each x:
    w = 0
    while (x >> w) > 0:
        w = w + 1
    print w - 1, w
```

This is clearly correct: `(x >> w) > 0` means there is still a 1 at bit `w` or above. The loop stops at the first `w` where nothing is left, which is the width.

How slow is it? At most 63 rounds per ID, so at most `2 · 10^4 · 63`, about 1.3 · 10^6 steps. **That is fast enough here**, and it is our `brute.py`. In C++ and Java, use a 64-bit `x`; `x >> w` is then a 64-bit shift and safe for every `w` up to 62. (If you instead build `1 << w` and compare, it must be `1LL << w` in C++ and `1L << w` in Java, because `1 << w` is a 32-bit `int` shift, undefined in C++ from 32 on and taken modulo 32 in Java.)

Even so, there is a 1-step answer, and it is worth knowing, because "how many bits does this need" shows up everywhere: sizing a bitmask, the depth of a segment tree, the number of levels in binary lifting, the bit to start from in a greedy over bits.

> **Note:** "How many bits does `x` need" and "what is `floor(log2(x))`" are the same question for `x ≥ 1`. Whenever you are about to call a floating-point `log`, ask whether an integer bit operation answers it exactly.

### Optimal

Hardware can count the **leading zeros** of a 64-bit word in 1 instruction: the zeros above the top 1. If a 64-bit word has `z` leading zeros, then its top 1 is at bit `63 - z`, and its width is `64 - z`.

- C++: `__builtin_clzll(x)` for `x ≠ 0`. It is **undefined for 0**, so handle 0 first.
- Java: `Long.numberOfLeadingZeros(x)`. It is **defined for 0**: it returns 64, so `64 - 64 = 0`, the right width. No special case needed.
- Python: `x.bit_length()`, which is exactly the width, and 0 for `x = 0`.

Let's check it on the examples, thinking in 64-bit words.

- `13`: 60 zeros, then `1101`. `z = 60`, width `64 - 60 = 4`, top bit 3. Correct.
- `64`: 57 zeros, then `1000000`. `z = 57`, width 7, top bit 6. Correct.
- `2^63 - 1`: only bit 63 is 0. `z = 1`, width 63, top bit 62. Correct.
- `0`: Java gives `z = 64`, width 0, top bit -1. C++ would be undefined, so we print `-1 0` directly.

**Why is it correct?** In a 64-bit word, bits `63, 62, ..., 64 - z` are 0 and bit `63 - z` is 1. So `x < 2^(64 - z)` and `x ≥ 2^(63 - z)`. That is exactly the definition of width `64 - z`.

A small table is a good self-check before you trust any formula. Fill it in by hand for the values 0 to 9:

```
x   binary   w    h
0   0        0    -1
1   1        1     0
2   10       2     1
3   11       2     1
4   100      3     2
5   101      3     2
6   110      3     2
7   111      3     2
8   1000     4     3
9   1001     4     3
```

The width jumps by 1 exactly at the powers of two, 1, 2, 4 and 8, and stays the same between them. So **all the values from `2^k` to `2^(k+1) - 1` share the width `k + 1`.** There are `2^k` of them. That is why the dangerous inputs are the 2 ends of each block: `2^k` (the first value with the new width) and `2^k - 1` (the last value with the old width). Every test plan for this problem should hit both ends of several blocks, and ours does.

Why does the statement stop at `2^63 - 1`? Because bit 63 of a signed 64-bit integer is the **sign bit**. A negative `long long` has bit 63 set, so its leading-zero count is 0 and the formula would say "width 64". That is true about the bit pattern, but it is not what a clerk means by the size of an ID. Keeping `x` below `2^63` keeps every input non-negative, and every 64-bit formula honest.

Now the tempting wrong turns.

The first is the **32-bit builtin**. `__builtin_clz` (without `ll`) takes an `unsigned int`. With a `long long`, C++ cuts `x` to its low 32 bits. A learner writes `32 - __builtin_clz(x)`, which is the right formula for 32-bit values. It passes Example 1. **But this gives the wrong answer!** For `x = 2^32` the low 32 bits are all 0, and `__builtin_clz(0)` is undefined behaviour. For `x = 2^33 + 5` it sees only `5` and prints `2 3`. Use **`__builtin_clzll`** and `64 - ...` for 64-bit values. The same goes for `ctz`/`ctzll` and `popcount`/`popcountll`.

The second is the **floating-point logarithm**. It looks like maths: the top bit of `x` is `floor(log2(x))`. So a learner writes `(int) (Math.log(x) / Math.log(2))` in Java, or `int(math.log2(x))` in Python. On small numbers it works. **But this gives the wrong answer!** A `double` has 53 bits of precision. For `x = 2^50 - 1`, the true `log2(x)` is `50 - 1.28 · 10^-15`, just below 50, and the nearest `double` to the ratio is exactly 50.0. The program prints `50 51` instead of `49 50`. For `x = 2^63 - 1`, it does not even fit in a `double`: it becomes `2^63`, and the answer comes out 1 too high. **The lesson: never use a floating-point `log` for an exact integer question about bits.** Integers have exact tools.

The third is the **0 case**. In Python, `len(bin(x)) - 2` is a popular way to get the width, because `bin(13)` is `"0b1101"`. But `bin(0)` is `"0b0"`, so it gives width 1 and prints `0 1` for the ID 0. In C, a `do { w++; } while (x >>= 1);` loop has the same bug: it runs once even for 0. The statement says `-1 0`; test 0 on its own before trusting any formula.

There is one more off-by-one to keep in mind: the width of `2^k` is `k + 1`, not `k`. If you ever write "the smallest `w` with `2^w ≥ x`", you get `k` for `x = 2^k`, which is a different question (how many bits to count from 0 to `x - 1`). Here the question is `x < 2^w`, strict.

**C++: the width from the leading-zero count in 64 bits.**

```cpp
long long x;
cin >> x;
// clzll(0) is undefined, so 0 needs its own branch: 0 bits, no top bit.
int w = x == 0 ? 0 : 64 - __builtin_clzll((unsigned long long)x);
int h = w - 1;
cout << h << " " << w << "\n";
// To build 2^h yourself, write 1LL << h, never 1 << h.
```

**Java: `Long.numberOfLeadingZeros` gives 64 for 0, so no branch.**

```java
long x = in.nextLong();
int w = 64 - Long.numberOfLeadingZeros(x);   // 0 for x = 0
int h = w - 1;                               // -1 for x = 0
out.append(h).append(' ').append(w).append('\n');
// To build 2^h yourself, write 1L << h, never 1 << h.
```

Java also has `Long.highestOneBit(x)`, which returns the value `2^h` itself (and 0 for 0). It is handy when you want the power, not the index.

## Writing The Solution

If the leading-zero picture is clear, this part is short. Sanity checks first:

- Is `x` read into a 64-bit type?
- Is the builtin the 64-bit one (`clzll`, `Long.numberOfLeadingZeros`)?
- Is the width `64 - z`, and the top bit `63 - z`?
- Does `x = 0` print `-1 0`, and in C++ is `clzll` never called on 0?
- Is there no `double` anywhere?

[[code-tabs]]

All 5 programs find the width with 1 bit operation and print `width - 1` and `width`. C++ and C branch on 0 because `__builtin_clzll(0)` is undefined; Java needs no branch. Python uses `bit_length`. JavaScript numbers are exact only up to 2^53, so the JavaScript program uses BigInt and measures the length of the binary text, with 0 handled on its own because `"0"` has length 1.

## Testing / Reflection

Let's run the code on Example 1 and watch the width and the top bit for each ID.

[[visual:highest-bit-dry-run]]

`13 = 1101` needs 4 bits, top bit 3. `1` needs 1 bit, top bit 0. `0` needs 0 bits, and its top bit is -1. `64 = 1000000` needs 7 bits, top bit 6.

**Time complexity:** O(1) per ID, O(q) in all: 1 leading-zero instruction each. The brute-force shift loop is O(63) per ID, also fine here.

**Space complexity:** O(1) besides the output text.

Interesting observations:

- **Width `= 64 - clz`, top bit `= 63 - clz`,** in a 64-bit word.
- **The rule `w = h + 1` covers 0 too,** with `h = -1`.
- **A power of two `2^k` needs `k + 1` bits;** `2^k - 1` needs `k`.
- **Floating-point `log2` is not exact.** Near `2^k - 1` for large `k` it rounds up.
- **Builtins differ at 0.** `__builtin_clzll(0)` is undefined; `Long.numberOfLeadingZeros(0)` is 64.

How we tested it:

- The brute force, shifting until 0, checked every small test.
- IDs of `2^32` and above catch `__builtin_clz` on a 64-bit value.
- All-1s IDs `2^k - 1` with `k` from 48 to 63 catch a floating-point logarithm.
- The ID 0, alone and mixed with others, catches `len(bin(x)) - 2` and do-while loops.
- Powers of two and their neighbours `2^k ± 1, ± 2` check the off-by-one at the border.
- IDs with every width from 0 to 63 equally likely, since plain random IDs almost always have width 62 or 63.

Common mistakes:

- `__builtin_clz` instead of `__builtin_clzll`, or `32 - ...` instead of `64 - ...`.
- Calling `__builtin_clzll(0)`.
- `Math.log(x) / Math.log(2)` or `math.log2(x)` for an exact bit index.
- Printing `0 1` for `x = 0`.
- Giving `2^k` the width `k`.

Related problems in this chapter: `lowest-lit-bulb` (the other end: the lowest set bit and `x & -x`), `next-power-of-two-crates` (the smallest power of two above `x`, which is `2^w` when `x` is not a power of two), and `flip-count-between-codes` (popcount and the lowest differing bit).

Interview follow-ups:

- **How do you get `2^h`, the value of the top bit?** `1LL << h` in C++, `1L << h` or `Long.highestOneBit(x)` in Java. In Python, `1 << (x.bit_length() - 1)`.
- **How do you find the top bit without any builtin, in O(log 64) steps?** Binary search on the bits: if `x >> 32` is non-zero, add 32 and shift; then try 16, 8, 4, 2, 1. That is 6 steps for 64 bits.
- **What is `floor(log2(x))` for a huge `x` given as a decimal string?** Convert to binary with big integers, or estimate from the number of digits and then correct by checking `2^h ≤ x < 2^(h+1)` exactly.
- **How many levels does a segment tree on `n` leaves need?** The width of `n - 1`, plus 1. The same question in another form.
- **Is `x` a power of two?** `x > 0` and `x & (x - 1) == 0`; then `x` has exactly 1 bit, at `h`.

**Revision card:** width `w = 64 - __builtin_clzll(x)` (0 for `x = 0`, branch first) / `64 - Long.numberOfLeadingZeros(x)` / `x.bit_length()`; top bit `h = w - 1` (-1 for 0); `2^k` needs `k + 1` bits; no floating-point `log`; build `2^h` with `1LL << h` / `1L << h`.

**The width of a number is a count of bits, so count bits: a leading-zero instruction is exact for every 64-bit value, where a floating-point logarithm is exact only until the numbers get interesting.**
