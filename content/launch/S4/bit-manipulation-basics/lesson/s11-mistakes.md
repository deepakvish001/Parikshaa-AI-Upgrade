These are the mistakes that cost the most marks in bit problems. Each comes with the fix.

1. **Missing brackets.** `if (x & 1 == 0)` reads as `x & (1 == 0)` in C++, which is always 0, so the body never runs. Write `if ((x & 1) == 0)`. The same for `x & mask != 0` and `a ^ b == c`.
2. **A 32-bit mask on a 64-bit value.** `x |= 1 << i` with `long long x` and i = 40 is undefined in C++ and sets bit 8 in Java. Write `1LL << i` in C++ and `1L << i` in Java. The type of `x` does not help: the shift happens before the `|=`.
3. **Checking a bit with `== 1`.** `(x & (1 << i)) == 1` is false for every i ≥ 1, since the value is 2^i. Use `!= 0`, or `((x >> i) & 1) == 1`.
4. **The 32-bit builtin on a 64-bit value.** `__builtin_popcount(x)` with a `long long` x throws away the top 32 bits. For 2^40 + 3 it says 2 instead of 3. Use `__builtin_popcountll`, `__builtin_ctzll` and `__builtin_clzll`.
5. **`ctz` or `clz` of 0.** Undefined in C++; check `x != 0` first. In Java you get 32 or 64, which then breaks the index you compute from it.
6. **`log2` for the highest bit.** For x = 2^49 − 1, `(int)log2(x)` is 49 in C++ and Java, not 48, because a `double` cannot hold that many bits. Use the leading-zero count.
7. **`>>` on a negative number in a loop.** `while (x != 0) x >>= 1;` never ends for x = −1. In Java use `>>>`; in C++ shift an unsigned copy.
8. **Signed `byte` in Java.** `b >> 4` keeps the sign, and `b == 0xF0` is false for `byte b = (byte) 0xF0`, since `b` is −16 and `0xF0` is 240. Mask with `& 0xFF` before you compare or shift.
9. **Forgetting x > 0 in the power-of-two test.** `(x & (x - 1)) == 0` is true for 0, and in Java also for `Integer.MIN_VALUE`, which has only the sign bit set. A power of two needs x > 0.
10. **Counting bits from 1, or from the left.** Bit 0 is the lowest bit. "The 3rd bit" in a story usually means bit 2. Read the statement and say the index rule out loud before you code.

**Misconceptions.**

- **"`~x` is −x."** No: `~x` is −x − 1. `~5` is −6, and `~0` is −1.
- **"XOR finds the odd one out in any pattern."** Only when every other value appears an even number of times. With 3 copies of each value, the XOR of all is not the answer.
- **"`>>` is the same as division by 2."** Only for x ≥ 0. −7 >> 1 is −4, but −7 / 2 is −3.
- **"`&` and `&&` are the same for true and false."** They give the same answer on 0 and 1, but `&` always evaluates both sides. `i < n & a[i] > 0` reads `a[n]` when i = n.
- **"A bit trick is always faster."** The compiler already turns `x % 8` into `x & 7` for unsigned x and `x * 4` into `x << 2`. Write what is clear; use the trick where it changes the idea, as with XOR or `x & -x`.
