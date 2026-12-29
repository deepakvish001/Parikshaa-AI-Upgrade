Brackets ko palat kar row ko balanced banane ka sabse sasta tareeka nikaalo.

Row **balanced** hai agar har `(` baad wale `)` se, har `)` pehle wale `(` se match ho sake, aur pairs cross na karein: `(())()` balanced hai, `())(` nahi. Brackets sirf palat sakte ho, jod ya hata nahi:

- `(` ko `)` banane me `a` seconds;
- `)` ko `(` banane me `b` seconds.

`t` boards hain. **Har board ke brackets balanced karne ka sabse kam total time print karo**, ya ho na sake to `-1`. Balanced board ko `0`.

`minRedrawTime(s, a, b)` likho (Python aur C me: `min_redraw_time`), ek board ke liye.

Saari strings me kul `8 · 10^5` tak brackets hain, aur jawab `4 · 10^{14}` tak ja sakta hai: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`). `()` baar-baar mitana gehri nesting me bahut dheema hai.
