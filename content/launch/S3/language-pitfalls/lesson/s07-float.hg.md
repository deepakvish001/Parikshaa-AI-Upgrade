`double` numbers ko binary me rakhta hai. 0.1, 0.2 aur 0.3 ka koi exact binary roop nahi, to har ek thoda hat kar rakha jaata hai, aur dono bhashaon me `0.1 + 0.2` 0.30000000000000004 hai. To `0.1 + 0.2 == 0.3` false hai.

3 aadatein:

1. **Tolerance se milao.** C++ me `fabs(a - b) < EPS`, Java me `Math.abs(a - b) < EPS`, `EPS` jaise 1e-9. Ye jawab ki zaroori precision se bahut chhota hona chahiye.
2. **Integers ko tarjeeh do.** Paisa paise me rakho, rupees me nahi. Distance ka square, square root nahi. Fractions 2 integers ki tarah: `p * q2 == p2 * q`, `p / q` nahi.
3. **Fixed precision se chhapo.** Real jawab ko fixed decimals ke saath chhapo, jaisa statement kehta hai.

Rounding 2 bhashaon me alag ho sakti hai. C++ `printf` exact binary value ko round karta hai; Java `String.format` us decimal ko round karta hai jo wo dikhata hai. Theek tie par baithi values ke liye hamari machine ne chhapa:

```text
C++ printf("%.2f %.2f %.2f", 0.125, 2.675, 1.005):  0.12 2.67 1.00
Java String.format, same values:                     0.13 2.68 1.01
```

Judges real jawab me chhoti galti maan lete hain, to ye kam hi maayne rakhta hai. Paisa round karo to integers me karo.
