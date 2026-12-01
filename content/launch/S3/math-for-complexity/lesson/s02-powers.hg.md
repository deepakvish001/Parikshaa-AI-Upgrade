Ek fact se shuru karo: **2^10 = 1024, jo lagbhag 10^3 hai**. Baaki har power of two isi se nikalti hai.

| k | 2^k (exact) | lagbhag |
|---|---|---|
| 10 | 1024 | 10^3 (ek hazaar) |
| 20 | 1048576 | 10^6 (das lakh) |
| 30 | 1073741824 | 10^9 (sau crore) |
| 31 | 2147483648 | `int` se thoda upar |
| 40 | 1099511627776 | 10^12 |
| 60 | 1152921504606846976 | 10^18 |
| 62 | 4611686018427387904 | 4.6 · 10^18 |

Is table se 2 niyam nikalte hain:

- **k ke har 10 kadam par lagbhag 1000 se guna karo.** To 2^50 ≈ 10^15, bina calculator.
- **10^k ko power of two me badalne ke liye k ko lagbhag 3.3 se guna karo.** 10^9 ≈ 2^30, 10^18 ≈ 2^60.

Ab un types ki seema jo tum roz use karte ho:

- 32-bit `int` me **2^31 − 1 = 2147483647** tak aata hai, lagbhag **2 · 10^9**.
- 64-bit `long long` (C++) ya `long` (Java) me **2^63 − 1 = 9223372036854775807** tak, lagbhag **9.2 · 10^18**.

Matlab lagbhag 2 · 10^9 se upar ki har value ko 64 bit chahiye, aur lagbhag 9 · 10^18 se upar ki value wahan bhi nahi aati.

> **Note:** Code me 2^k ek shift hai: C++ me `1LL << k` aur Java me `1L << k`, 0 ≤ k ≤ 62 ke liye. Sirf `1 << k` 32-bit shift hai aur k = 31 se galat hai.
