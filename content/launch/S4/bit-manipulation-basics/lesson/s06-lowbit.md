2 short expressions do most of the work in bit problems. Both rest on 1 fact: subtracting 1, or negating, changes only the lowest part of a number.

**`x - 1` flips the lowest set bit and every bit below it.** Take x = 40 = `101000`. The lowest set bit is bit 3. x − 1 = 39 = `100111`: bit 3 became 0, and bits 0 to 2 became 1. The bits above bit 3 did not change. So:

- **`x & (x - 1)` clears the lowest set bit.** `40 & 39` = `100000` = 32.
- **x is a power of two exactly when x > 0 and `(x & (x - 1)) == 0`.** A power of two has 1 set bit, and clearing it leaves 0. Test x > 0 as well: `0 & -1` is also 0, and 0 is not a power of two.
- **Counting set bits.** Repeat `x &= x - 1` until x is 0, and count the steps. It takes popcount(x) steps, not 64. The dry run in section 9 does exactly this.

**`-x` is `~x + 1`: it keeps the lowest set bit and flips every bit above it.** For 40 in 8 bits, `~40` is `11010111`, and adding 1 gives `11011000`. Bit 3, the lowest set bit, is 1 in both x and −x, the bits below it are 0 in both, and every bit above it is opposite. So:

- **`x & -x` is the lowest set bit, as a value.** `40 & -40` = 8. Fenwick trees use this as `i & -i`.
- `x ^ (x & -x)` is the same as `x & (x - 1)`: both remove the lowest set bit.

**Popcount, lowest index, highest index.** You can always loop over the bits, but both languages have fast built-in functions, often 1 machine instruction each.

| question | C++ (GCC and Clang), 32-bit and 64-bit | Java, `int` and `long` |
|---|---|---|
| how many bits are 1 | `__builtin_popcount(x)`, `__builtin_popcountll(x)` | `Integer.bitCount(x)`, `Long.bitCount(x)` |
| index of the lowest 1 (trailing zeros) | `__builtin_ctz(x)`, `__builtin_ctzll(x)` | `Integer.numberOfTrailingZeros(x)`, `Long.numberOfTrailingZeros(x)` |
| zeros above the highest 1 (leading zeros) | `__builtin_clz(x)`, `__builtin_clzll(x)` | `Integer.numberOfLeadingZeros(x)`, `Long.numberOfLeadingZeros(x)` |
| index of the highest 1 | `31 - __builtin_clz(x)`, `63 - __builtin_clzll(x)` | `31 - Integer.numberOfLeadingZeros(x)`, `63 - Long.numberOfLeadingZeros(x)` |
| the lowest 1 as a value | `x & -x` | `x & -x`, or `Long.lowestOneBit(x)` |

3 warnings go with the table.

1. **The C++ builtins `ctz` and `clz` are undefined for 0.** Test `x != 0` first. Java returns 32 or 64 for 0, which is defined, but it is still not a bit index.
2. **Match the width.** `__builtin_popcount` takes an `unsigned int`. A `long long` passed to it loses its top 32 bits, with no error. Use the `ll` forms for 64-bit values.
3. **C++20 has `std::popcount`, `std::countr_zero` and `std::bit_width`** in `<bit>`, but only for unsigned types. The builtins work in every contest compiler, so this course uses them.

**Do not use `log2` for the highest bit.** `(int)log2(x)` goes through a `double`, which keeps only 53 bits. For x = 2^49 − 1 = 562949953421311, both C++ and Java give 49 instead of 48, because the `double` rounds up to exactly 49.0. `63 - __builtin_clzll(x)` and `63 - Long.numberOfLeadingZeros(x)` are exact.

Worked example 4 counts the bits of 9 numbers in 3 ways: a loop over all 64 bits, the `x & (x - 1)` loop and the builtin. It prints `x & -x` with its index, the index of the highest set bit, and the power-of-two test. 0 gets its own line, because the builtins must not see it. Look at 10^18: it has 24 set bits, the lowest at bit 18 (since 10^18 = 2^18 × 5^18) and the highest at bit 59.
