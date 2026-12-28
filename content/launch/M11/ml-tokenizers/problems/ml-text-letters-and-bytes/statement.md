A letter sorting office feeds text to a language model. The model never sees letters. It sees **bytes**: whole numbers from 0 to 255. Every character has a number of its own, its **code point** (`A` is 65, the Hindi letter `ka` is 2325), and the UTF-8 rule turns that number into 1 to 4 bytes.

Let $c$ be the code point.

- $c \le 127$: one byte, $c$ itself.
- $128 \le c \le 2047$: two bytes.
- $2048 \le c \le 65535$: three bytes.
- $c \ge 65536$: four bytes.

With more than one byte, write $c$ in binary and cut it into groups of 6 bits **from the right**. Each of the last bytes is $128$ plus its group. The first byte holds the bits that are left, plus $192$ when there are two bytes, $224$ when there are three and $240$ when there are four. The first byte comes first in the answer.

**Write `letter_bytes(codes)`.** `codes` is a 1-D `int64` array of shape `(n,)`, one code point per character, in text order. Return two 1-D integer arrays: `sizes` of shape `(n,)`, the number of bytes of each character, and `ids`, all the bytes of the text one after another. Do not change the input.

The program around your function reads the cases and prints the results.
