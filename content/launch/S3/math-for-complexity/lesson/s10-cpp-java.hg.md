Maths dono bhashaon me same hai. Jaal same nahi.

| Zaroorat | C++ | Java |
|---|---|---|
| 2^k, 0 ≤ k ≤ 62 | `1LL << k` | `1L << k` |
| 64-bit integer | `long long` (lagbhag 9.2 · 10^18 tak) | `long` (wahi range) |
| n ≥ 1 ke liye integer ⌊log₂ n⌋ | `__lg(n)`, ya `long long` ke liye `63 - __builtin_clzll(n)` | `int` ke liye `31 - Integer.numberOfLeadingZeros(n)`, `long` ke liye `63 - Long.numberOfLeadingZeros(n)` |
| Real-valued log | `log2(x)`, `log(x)`, `log10(x)` `double` dete hain | `Math.log(x)`, `Math.log10(x)`; log₂ hai `Math.log(x) / Math.log(2)` |
| int overflow kya karta hai | Undefined behaviour: kuch bhi ho sakta hai | Chupchaap wrap ho jaata hai (2147483647 + 1 = −2147483648) |

2 aadatein dono bhashaon me bachati hain:

- **Logs aur powers ke liye integer maths lo.** `double` me sirf 53 bit precision hai, isliye `log2(2^50 − 1)` theek 50.0 aata hai, aur `log10` se digit ginna 10^15 aur upar ke paas toot jaata hai. Loops aur bit tricks exact hain.
- **Pehla operand 64-bit banao.** `int n` ke saath `n * (n + 1) / 2` me product store hone se pehle hi overflow ho jaata hai. `long long n` (ya `long n`) declare karo, ya `1LL * n * (n + 1) / 2` likho.
