The ideas are the same in both languages. The differences are in names, types and a few traps.

| task | C++ | Java |
|---|---|---|
| the number of masks | `1 << n` (an `int`, n ≤ 30) | `1 << n` (an `int`, n ≤ 30) |
| a mask past 31 bits | `long long`, `1LL << i` | `long`, `1L << i` |
| index of the lowest set bit | `__builtin_ctz(m)`, `__builtin_ctzll(m)` | `Integer.numberOfTrailingZeros(m)`, `Long.numberOfTrailingZeros(m)` |
| popcount | `__builtin_popcount(m)`, `__builtin_popcountll(m)` | `Integer.bitCount(m)`, `Long.bitCount(m)` |
| the highest set bit as a value | `1 << (31 - __builtin_clz(m))` | `Integer.highestOneBit(m)` |
| a table of 2^20 sums | `vector<long long> sum(1 << n)` | `long[] sum = new long[1 << n]` |
| a map for prefix values | `map<int, int>` (safe) or `unordered_map` | `HashMap<Integer, Integer>` |

**Masks past 31 bits.** With n ≤ 20 an `int` mask is fine in both languages. Some problems keep a set of up to 60 things in 1 number, such as the Gray code for 60 bits. Then the mask is `long long` in C++ and `long` in Java, and every shift must start from a 64-bit 1: `1LL << i` or `1L << i`. In Java, `1 << 40` silently means `1 << 8`. In C++ it is undefined.

**Never call the C++ builtins on 0.** `__builtin_ctz(0)` and `__builtin_clz(0)` are undefined. The subset-sum loop starts at m = 1 for this reason. Java returns 32 for `Integer.numberOfTrailingZeros(0)`, which is defined, but it is not a bit index. And `Integer.highestOneBit(0)` is 0.

**Boxing in Java.** A `HashMap<Integer, Integer>` stores objects, not plain `int`s. That is fine for 2 · 10^5 prefix values, but slow inside a loop over 2^20 masks. For a table indexed by mask, always use a plain array: `int[]` or `long[]`.

**Memory.** 2^20 entries of `long long` or `long` take 8 MB. 2 such tables take 16 MB. Both are fine under a 256 MB limit. A table of 2^25 entries is 128 MB for 64-bit values: check the limit first.

**Output.** A loop over submasks can print a lot. In C++ build a `string` or use `'\n'` instead of `endl`. In Java collect the output in a `StringBuilder` and print it once at the end. Every program in this chapter does that.

**`-m` for the lowest bit.** `m & -m` works on `int` and `long` in both languages, since both use two's complement. In C++, an `unsigned` m also works: `-m` on an unsigned value wraps around in a well-defined way.
