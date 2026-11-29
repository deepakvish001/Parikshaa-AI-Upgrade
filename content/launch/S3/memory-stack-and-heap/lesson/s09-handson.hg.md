**Kaam: kya array fit hoga?** 1 line padho: integer n, type `int` ya `long`, aur MB me limit L. Array ko `int` ke liye n · 4 bytes aur `long` ke liye n · 8 bytes chahiye. **1 MB = 2^20 = 1048576 bytes, upar round karke** se MB = ⌈bytes / 1048576⌉. MB print karo, ek space, aur agar MB ≤ L to `YES`, warna `NO`.

| Input | Bytes | Output |
|---|---|---|
| `1000000 int 256` | 4000000 | `4 YES` |
| `100000000 long 256` | 800000000 | `763 NO` |
| `262145 int 1` | 1048580 | `2 NO` |

Limits: 1 ≤ n ≤ 10^12 aur 1 ≤ L ≤ 10^7.

2 jaal. n · 8 ki value 8 · 10^12 tak ja sakti hai, `int` se bahut aage, to `long long` / `long` lo. Aur integers se upar round karo, (bytes + 1048575) / 1048576, `double` aur `ceil` se nahi. 10^6 se bhaag dena galat jawab deta hai. C++ ya Java me karo (ya dono me); tests same hain.
