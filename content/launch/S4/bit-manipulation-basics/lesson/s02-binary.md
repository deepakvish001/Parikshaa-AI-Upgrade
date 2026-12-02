**Binary.** In base 10, the number 182 means 1 × 100 + 8 × 10 + 2 × 1. In base 2 each place is worth twice the place on its right: 1, 2, 4, 8, 16 and so on. So 182 = 128 + 32 + 16 + 4 + 2, and its bits from bit 7 down to bit 0 are `10110110`. We write the highest bit on the left, as with decimal digits, but we count the places from the right, starting at 0.

| bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| worth | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 182 | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |

To read bit i of x, move x right by i places and keep the last bit: `(x >> i) & 1`. A row of k bits holds the numbers 0 to 2^k − 1. 8 bits hold 0 to 255, and 32 bits hold up to 4294967295.

**Negative numbers: two's complement.** An `int` in C++ and in Java has 32 bits and is signed. Its highest bit, bit 31, is the **sign bit**, and it is worth −2^31 instead of +2^31. Every other bit keeps its usual value. In 8 bits it is easier to see: bit 7 is worth −128. So `11111011` is −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5, and `10000000` is −128, the smallest 8-bit number. 8 signed bits hold −128 to 127. 32 signed bits hold −2147483648 to 2147483647.

**How to negate.** In two's complement, −x is `~x + 1`: flip every bit, then add 1. For 5 = `00000101`, flipping gives `11111010`, and adding 1 gives `11111011`, which is −5. Why does it work? x + ~x has every bit set, and a row of all 1s is −1. So ~x = −1 − x, and ~x + 1 = −x.

3 facts follow from this, and the rest of the chapter uses them:

- **−1 is all 1s**, in every width. So `~0` is −1, and `~x` is always −x − 1.
- **The smallest number has no positive partner.** In 8 bits, −(−128) is −128 again. In 32 bits, `-INT_MIN` does not fit: in C++ it is undefined behaviour, and in Java it gives `Integer.MIN_VALUE` back.
- **x and −x share their lowest set bit**, and every bit above it is opposite. That is why `x & -x` keeps only the lowest set bit (section 6).

**Why do machines use two's complement?** Adding works the same way for signed and unsigned numbers, so the chip needs only 1 adder. And there is only 1 zero, not a +0 and a −0.

Worked example 1 prints the 8-bit patterns of x, ~x, ~x + 1 and −x for 7 values, and checks that the last 2 always match. Look at the row for 127: −127 is `10000001`. Look at the row for −128: its negative is itself. Then look at −1 and at the smallest and largest `int` in 32 bits.
