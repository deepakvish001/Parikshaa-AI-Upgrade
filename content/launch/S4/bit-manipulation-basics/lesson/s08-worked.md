The 4 worked examples sit in the sections they teach. Here they are side by side, so you can pick 1 and run it again.

| example | section | what it does | what it shows |
|---|---|---|---|
| 1: two's complement | binary and two's complement | prints the 8-bit patterns of x, ~x, ~x + 1 and −x for 7 values | −x = ~x + 1, the sign bit, −(−128) = −128 in 8 bits, −1 is all 1s |
| 2: gym week | set, clear, toggle, check | keeps a 7-day timetable in 1 `int` and changes it 8 times | `\|=`, `&= ~`, `^=`, `(x >> i) & 1`, a slow bool array as a check |
| 3: XOR | the magic of XOR | the facts, an XOR swap, a toy cipher and a checksum | `a ^ a` = 0, `a ^ b ^ b` = a, order does not matter |
| 4: counting bits | `x & (x - 1)` and `x & -x` | popcount 3 ways, the lowest and highest set bit and the power-of-two test, for 9 values up to 2^63 − 1 | the builtins and the Java methods, `1LL` and `1L`, never ctz of 0 |

The shift program in section 7 is not a worked example, but use it the same way.

**How to use them.** Before you press Run, guess the output. In example 1, what is −x for x = 100 in 8 bits? Flip `01100100` to get `10011011`, add 1, and you get `10011100`. In example 2, which days are on after "flip Sun"? Mon, Wed, Fri and Sun, which is 1 + 4 + 16 + 64 = 85. In example 4, how many bits does 2^40 + 6 have? 3: bit 40, bit 2 and bit 1.

**Change them.** In example 2, add a step "flip Sat" at the end and predict the number: 65 + 32 = 97. In example 4, add `1LL << 62` and `(1LL << 62) - 1` to the list (`1L` in Java) and guess their popcounts, 1 and 62. In example 3, set the key to 0: the locked codes are just the message, since `a ^ 0` = a. Set it to 32 and look at the letters: 32 is bit 5, the bit that tells small and capital letters apart in ASCII, so `'M' ^ 32` is `'m'`.

Examples 1, 2 and 4 end with a line that compares the fast way with a slow, obvious way. If you change a program and that line says `no`, your change broke a bit trick. Find which one before you read on.
