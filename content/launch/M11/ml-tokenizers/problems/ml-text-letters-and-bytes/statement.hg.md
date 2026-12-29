Text ke har character ko uske UTF-8 **bytes** (0 se 255 ke whole numbers) me badlo, jo language model dekhta hai.

Har character ka ek **code point** hai (`A` 65, Hindi letter `ka` 2325), aur UTF-8 rule us number ko 1 se 4 bytes me badalta hai. $c$ code point ho.

- $c \le 127$: ek byte, khud $c$.
- $128 \le c \le 2047$: do bytes.
- $2048 \le c \le 65535$: teen bytes.
- $c \ge 65536$: chaar bytes.

Ek se zyada bytes hon to $c$ ko binary me likho aur **daayein se** 6 bits ke groups me kaato. Aakhri har byte $128$ plus uska group hai. Pehle byte me bache bits hain, plus do bytes ho to $192$, teen ho to $224$, chaar ho to $240$. Pehla byte answer me pehle aata hai.

**`letter_bytes(codes)` likho.** `codes` `(n,)` shape ka 1-D `int64` array hai, har character ka ek code point, text order me. **Do 1-D integer arrays return karo:** `(n,)` shape ka `sizes`, har character ke bytes ki ginti, aur `ids`, text ke saare bytes ek ke baad ek. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
