The operators and the tricks are the same in both languages. The differences are in the types, the shifts and the names of the library functions.

| need | C++ | Java |
|---|---|---|
| a 64-bit integer | `long long`, or `unsigned long long` | `long` (Java has no unsigned types) |
| a 64-bit 1 to shift | `1LL`, or `1ULL` for unsigned | `1L` |
| a right shift that brings in 0s | cast to unsigned, then `>>` | `>>>` |
| a shift count of 32 or more on an `int` | undefined behaviour | taken mod 32 |
| count the 1s | `__builtin_popcount`, `__builtin_popcountll` | `Integer.bitCount`, `Long.bitCount` |
| trailing zeros | `__builtin_ctz`, `__builtin_ctzll`; undefined for 0 | `Integer.numberOfTrailingZeros`, `Long.numberOfTrailingZeros`; 32 or 64 for 0 |
| leading zeros | `__builtin_clz`, `__builtin_clzll`; undefined for 0 | `Integer.numberOfLeadingZeros`, `Long.numberOfLeadingZeros` |
| print in binary | `bitset<64>(x).to_string()`, with leading zeros | `Long.toBinaryString(x)`, without leading zeros |
| read binary text | `stoll(s, nullptr, 2)` | `Long.parseLong(s, 2)` |
| a fixed set of many bits | `bitset<N>`: `set(i)`, `reset(i)`, `test(i)`, `count()` | `java.util.BitSet`: `set(i)`, `clear(i)`, `get(i)`, `cardinality()` |

**C++: signed and unsigned.** Signed overflow is undefined behaviour in C++, but unsigned arithmetic is defined: it wraps around mod 2^32 or 2^64. So when you need all 64 bits, or a shift that brings in 0s, use `unsigned long long`. Print it with `cout` as usual. Mixing signed and unsigned in a comparison is a trap of its own: `-1 < 1u` is false, because −1 becomes 4294967295.

**C++: hex literals.** `0xFFFFFFFF` does not fit in an `int`, so C++ gives it the type `unsigned int`, 4294967295. `0xFFFFFFFFFFFFFFFFULL` is the 64-bit version.

**Java: no unsigned types, but unsigned helpers.** `0xFFFFFFFF` in Java is an `int` literal with every bit set, so it is −1. For the value 4294967295 write `0xFFFFFFFFL`, a `long`. To read an `int` as unsigned, Java has `Integer.toUnsignedLong(x)`, `Integer.toUnsignedString(x)` and `Integer.compareUnsigned(a, b)`.

**Java: more helpers.** `Integer.highestOneBit(x)` and `Long.highestOneBit(x)` give the highest set bit as a value. `Integer.reverse(x)` reverses all 32 bits, and `Integer.rotateLeft(x, k)` rotates. `Integer.toBinaryString(-1)` prints 32 ones, because it shows the two's complement bits.

**C++: more helpers.** `__builtin_parity(x)` is popcount mod 2. C++20's `<bit>` has `std::rotl`, `std::has_single_bit` (a power-of-two test) and `std::bit_floor`, all for unsigned types.

**Both: bit operators are fast, but not magic.** `x >> 1` and `x / 2` cost the same for x ≥ 0: compilers already turn division by a constant power of two into a shift. Use bit tricks where they make the idea clearer or the memory smaller, not to save 1 instruction.
