**Kaam: kya array fit hoga?** 1 line padho jisme integer n, type `int` ya `long`, aur MB me limit L ho. Us type ki n values ke array ko `int` ke liye n · 4 bytes aur `long` ke liye n · 8 bytes chahiye. Bytes ko **1 MB = 10^6 bytes, upar round karke** se MB me badlo: MB = ⌈bytes / 10^6⌉. MB print karo, ek space, aur agar MB ≤ L to `YES`, warna `NO`.

| Input | Bytes | Output |
|---|---|---|
| `1000000 int 256` | 4000000 | `4 YES` |
| `100000000 long 256` | 800000000 | `800 NO` |
| `250001 int 1` | 1000004 | `2 NO` |

Limits: 1 ≤ n ≤ 10^12 aur 1 ≤ L ≤ 10^7.

2 jaal. Pehla, n · 8 ki value 8 · 10^12 tak ja sakti hai, `int` se bahut aage, to n aur bytes ko `long long` / `long` me rakho. Doosra, integers se upar round karo: (bytes + 999999) / 1000000. `ceil` ke saath `double` ki zaroorat nahi, aur bade values par galat ho sakta hai. Kaam C++ ya Java me karo (ya dono me); tests same hain.
