C++ and Java have the same 6 bit operators, with the same symbols. 4 of them work on each bit position by itself. The 2 shifts move the bits.

| operator | name | bit i of the result | with 12 = `1100` and 10 = `1010` |
|---|---|---|---|
| `a & b` | AND | 1 if both bits are 1 | `1100 & 1010` = `1000` = 8 |
| `a \| b` | OR | 1 if at least 1 of the bits is 1 | `1100 \| 1010` = `1110` = 14 |
| `a ^ b` | XOR | 1 if the 2 bits differ | `1100 ^ 1010` = `0110` = 6 |
| `~a` | NOT | the bit of a, flipped | `~12` = −13 |
| `a << k` | left shift | bit i − k of a (0 if i < k) | `12 << 2` = 48 |
| `a >> k` | right shift | bit i + k of a | `12 >> 2` = 3 |

A short way to remember what each one is for:

- **AND keeps.** `x & m` keeps the bits of x where m has a 1 and clears the rest. A number used like this is called a **mask**.
- **OR turns on.** `x | m` turns on every bit that is 1 in m.
- **XOR flips.** `x ^ m` flips the bits of x where m has a 1.
- **NOT flips everything.** `~x` = −x − 1, as the last section showed.
- **Left shift multiplies by 2^k**, as long as no 1 falls off the top: `5 << 3` = 40.
- **Right shift divides by 2^k and rounds down**: `45 >> 2` = 11. For a negative number it still rounds down, toward minus infinity: −21 >> 2 = −6, while −21 / 4 = −5 rounds toward 0. Section 7 has more on this.

**Precedence: the trap in both languages.** `&`, `^` and `|` bind weaker than `==` and `!=`. So in C++ `x & 1 == 0` means `x & (1 == 0)`, which is `x & 0`, which is always 0. Java refuses to compile it, because `1 == 0` is a `boolean`. Write `(x & 1) == 0`. The shifts bind weaker than `+` and `-`, so `1 << n - 1` means `1 << (n - 1)`. Sometimes that is what you want, sometimes not. When in doubt, add brackets: they cost nothing.

**Bitwise and logical are different.** `&&` and `||` work on true and false, and they stop early. `&` and `|` work on every bit, and they always evaluate both sides. In C++ `5 && 2` is true, but `5 & 2` is 0, because 5 = `101` and 2 = `010` share no bit. Mixing them up compiles in C++ and gives a wrong answer. In Java `&&` needs booleans, so `5 && 2` does not compile.

**Compound forms.** `x &= m`, `x |= m`, `x ^= m`, `x <<= k` and `x >>= k` exist in both languages, the same as `+=`. They are how you change 1 bit in place, in the next section.

**Even and odd.** Bit 0 is the units bit, so `(x & 1) == 1` means x is odd. For negative x in C++ and Java this still works, since −3 is `...11111101`. The test `x % 2 == 1` fails for negative odd numbers, because −3 % 2 is −1 in both languages.
