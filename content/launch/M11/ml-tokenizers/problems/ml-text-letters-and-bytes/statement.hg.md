Chitthiyan chhaantne wala ek office apna text language model ko deta hai. Model letters nahi dekhta. Wo **bytes** dekhta hai: 0 se 255 tak ke poore numbers. Har character ka apna ek number hota hai, uska **code point** (`A` ka 65, Hindi letter `ka` ka 2325), aur UTF-8 ka rule us number ko 1 se 4 bytes mein badalta hai.

Maan lo $c$ code point hai.

- $c \le 127$: ek byte, khud $c$.
- $128 \le c \le 2047$: do bytes.
- $2048 \le c \le 65535$: teen bytes.
- $c \ge 65536$: chaar bytes.

Ek se zyada bytes hon to $c$ ko binary mein likho aur **daayein se** 6 bits ke group kaato. Peeche wali har byte $128$ plus apna group hai. Pehli byte mein bache hue bits hote hain, plus $192$ agar do bytes hain, $224$ agar teen hain aur $240$ agar chaar hain. Jawab mein pehli byte sabse pehle aati hai.

**`letter_bytes(codes)` likho.** `codes` shape `(n,)` ka 1-D `int64` array hai, har character ka ek code point, text ke kram mein. Do 1-D integer arrays return karo: `sizes`, shape `(n,)`, yaani har character ki bytes ki ginti, aur `ids`, yaani poore text ki saari bytes ek ke baad ek. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
