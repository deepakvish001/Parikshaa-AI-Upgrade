## Problem

**The hostel switchboard reports its state as one number `x`. Switch `i` is ON exactly when bit `i` of `x` is 1 (bits are numbered from 0, the lowest bit). For each of `q` switch numbers, print `ON` or `OFF`.**

```
Input:
37 6
0 1 2 5 6 62

Output:
ON
OFF
ON
ON
OFF
OFF
```

37 in binary is `100101`. Reading from the right, bit 0 is 1, bit 1 is 0, bit 2 is 1, bits 3 and 4 are 0, and bit 5 is 1. Every bit above bit 5 is 0, so switches 6 and 62 are OFF.

## Understand The Problem

Let's not jump to code. First, let's be sure what "bit `i`" means.

Every whole number has a binary form: a row of 0s and 1s, where the place on the far right is worth 1, the next is worth 2, then 4, 8, 16 and so on. **We number these places from 0, starting at the right.** Place `i` is worth `2^i`. So 37 = 32 + 4 + 1 = `2^5 + 2^2 + 2^0`, and bits 5, 2 and 0 are 1.

- **Input:** the number `x`, then `q` switch numbers `i`.
- **Output:** `q` lines, each `ON` (bit `i` is 1) or `OFF` (bit `i` is 0).
- **The trap:** `x` can be as large as `2^63 - 1`, and `i` as large as 62. This does not fit in a 32-bit `int`.

> **Note:** "Bit `i`" always counts from the right, starting at 0. A string like `"100101"` is read from the left, so its character 0 is the **highest** bit, not bit 0. Mixing the two directions is the most common slip in bit problems.

### Questions about the input

- How big is `x`? **From 0 to `2^63 - 1` = 9223372036854775807.** It needs `long long` in C++ and `long` in Java.
- Which switches can be asked? **0 to 62.**
- How many questions? **From 1 to 10^5.** The same switch can be asked again.

### Questions about the output

- Is there always an answer? **Yes,** every bit is either 0 or 1.
- Exact words? **`ON` and `OFF`, in capitals, 1 per line.**

## Coming Up With The Solution

**Example 1:** `x = 37`, switches `0 1 2 5 6 62` → `ON OFF ON ON OFF OFF`.

**Why this example?** It is small enough to write in binary by hand, it has both answers, and it asks switches above the top 1 bit (6 and 62), which must be OFF.

**Example 2:** `x = 4611687117939015681` (that is `2^62 + 2^40 + 1`), switches `40 8 62 0 31` → `ON OFF ON ON OFF`.

**Why this example?** Bits 40 and 62 are ON, but bits 8 and 30 are OFF. A program that builds its mask with a 32-bit `1 << i` ends up looking at bit 8 instead of bit 40, and at bit 30 instead of bit 62, and prints `OFF` for both.

**Example 3:** `x = 9223372036854775807`, switches `0 31 62` → `ON ON ON`.

**Why this example?** It is the largest allowed `x`: all 63 bits are 1. It checks that `x` is read into a 64-bit type.

### Brute force

The direct way is to write `x` in binary by hand, the way we learnt in school: divide by 2, the remainder is the next bit from the right, and repeat with the quotient.

```
37 % 2 = 1   -> bit 0
18 % 2 = 0   -> bit 1
 9 % 2 = 1   -> bit 2
 4 % 2 = 0   -> bit 3
 2 % 2 = 0   -> bit 4
 1 % 2 = 1   -> bit 5
```

Store the remainders in a list `digits`; then `digits[i]` is bit `i`, and any `i` past the end of the list is 0. This is our `brute.py`. It is honest work: about 63 divisions once, then 1 lookup per question. It is not slow at all; it is just longer than it needs to be.

### Optimal

The shift operator does that whole loop in 1 step. `x >> i` moves every bit of `x` down by `i` places, so bit `i` lands in place 0. Then `& 1` keeps only place 0.

```
37      = 100101
37 >> 2 =   1001     (bit 2 is now the last bit)
1001 & 1 = 1         -> switch 2 is ON
```

There is a second way that you will see often: build a mask with only bit `i` set and test `x & mask`. The mask is `1` shifted left by `i`. **Here is the wrong turn.** In C++ and Java the literal `1` is an `int`, which has 32 bits. `1 << 40` does not make `2^40`:

- In **C++**, shifting an `int` by 32 or more is **undefined behaviour**. On most machines it acts like `1 << (i % 32)`, but the compiler may do anything.
- In **Java**, the rule is defined: an `int` shift uses only the low 5 bits of the count, so `1 << 40` is `1 << 8` = 256.

Either way, on Example 2 switch 40 is checked at bit 8 and printed `OFF`. **The lesson: a mask for a 64-bit value needs a 64-bit 1:** `1LL << i` in C++, `1L << i` in Java. Or shift `x` itself, which is already 64-bit, as in `(x >> i) & 1`.

> **Note:** `x >> i` is safe here because `x` is never negative (`x < 2^63`). For a negative `long`, `>>` copies the sign bit in from the top; Java's `>>>` fills with 0. For the lowest bit, `& 1` gives the same answer either way, but keep the rule in mind.

**C++:**

```cpp
long long x;
int q;
cin >> x >> q;
for (int t = 0; t < q; t++) {
    int i;
    cin >> i;
    long long bit = (x >> i) & 1;        // or: (x & (1LL << i)) != 0
    cout << (bit == 1 ? "ON" : "OFF") << "\n";
}
```

**Java:**

```java
long x = in.nextLong();
int q = in.nextInt();
for (int t = 0; t < q; t++) {
    int i = in.nextInt();
    long bit = (x >> i) & 1;             // or: (x & (1L << i)) != 0
    out.append(bit == 1 ? "ON\n" : "OFF\n");
}
```

## Writing The Solution

This is a blank-file problem: you write the whole program yourself. Sanity checks first:

- Is `x` read into `long long` (C++) or `long` (Java)? `int` cannot hold `2^63 - 1`.
- Do you shift `x`, or use `1LL` / `1L` for the mask, never a plain `1`?
- Is bit 0 the lowest bit (the right end)?
- Is the output built in 1 buffer, so 10^5 lines print fast?

[[code-tabs]]

The 5 programs read `x` as a 64-bit value and answer each question with `(x >> i) & 1`. Python integers have no size limit. JavaScript numbers are exact only up to `2^53`, so the JavaScript program reads `x` as a `BigInt`.

## Testing / Reflection

Let's run the code on Example 1 and watch each switch shift down to place 0.

[[visual:switch-check-dry-run]]

`37 >> 0 = 37` ends in 1, `37 >> 1 = 18` ends in 0, `37 >> 2 = 9` ends in 1, `37 >> 5 = 1` ends in 1, and `37 >> 6 = 0`, `37 >> 62 = 0` end in 0.

**Time complexity:** O(1) per question, O(q) in all. **Space complexity:** O(1) besides the output.

How we tested it:

- Tests with only high bits set, and a test where bit `i` is always the opposite of bit `i - 32`, catch the 32-bit mask.
- `x = 2^63 - 1` and `x = 0` check the extremes: all ON and all OFF.
- A string read from the left fails almost every random test.

Common mistakes:

- `1 << i` instead of `1LL << i` or `1L << i`.
- Reading `x` into an `int`.
- Reading a binary string from the left.

Interview follow-ups:

- **How do you turn switch `i` ON, OFF, or flip it?** `x | (1LL << i)`, `x & ~(1LL << i)`, `x ^ (1LL << i)`. That is the next problem, `lamp-row-toggle`.
- **How many switches are ON?** That is the popcount: `__builtin_popcountll(x)` in C++, `Long.bitCount(x)` in Java.

**A bit is a place value: shift it down to place 0 and look, and every mask for a 64-bit number starts with a 64-bit 1.**
