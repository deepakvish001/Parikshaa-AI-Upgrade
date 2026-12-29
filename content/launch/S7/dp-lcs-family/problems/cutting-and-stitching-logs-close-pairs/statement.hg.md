Do logs ke same letters ki zyada se zyada non-crossing jodiyan banao, jab jodi ki positions paas honi chahiye.

Logs `a` aur `b` dono me `n` entries hain, har garment type ke liye ek letter. Tum dono logs ki entries ki jodiyan banate ho:

- jodi ki dono entries ka letter ek hi hota hai;
- har entry zyada se zyada ek jodi me aati hai;
- jodiyan cross nahi karti: `a` ki baad wali entry `b` ki baad wali entry se judti hai;
- `a` ki entry `i`, `b` ki entry `j` se tabhi jud sakti hai jab `|i - j| ≤ d`.

**Sabse zyada jodiyon ki ginti return karo.**

Function `closePairs(a, b, d)` likho (Python aur C me: `close_pairs`).
