**Kaam: kya array fit hoga?** 1 line padho: integer n, type `int` ya `long`, aur MB me limit L. Array ko `int` ke liye n · 4 bytes aur `long` ke liye n · 8 bytes chahiye. **1 MB = 10^6 bytes, upar round karke** se MB = ⌈bytes / 10^6⌉. MB print karo, ek space, aur agar MB ≤ L to `YES`, warna `NO`.

| Input | Bytes | Output |
|---|---|---|
| `1000000 int 256` | 4000000 | `4 YES` |
| `100000000 long 256` | 800000000 | `800 NO` |
| `250001 int 1` | 1000004 | `2 NO` |

Limits: 1 ≤ n ≤ 10^12 aur 1 ≤ L ≤ 10^7.

2 jaal. n · 8 ki value 8 · 10^12 tak ja sakti hai, `int` se bahut aage, to `long long` / `long` lo. Aur integers se upar round karo, (bytes + 999999) / 1000000, `double` aur `ceil` se nahi. C++ ya Java me karo (ya dono me); tests same hain.
