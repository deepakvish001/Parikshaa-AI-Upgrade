**Kaam: sabse tez badhne wali class jo fit ho.** 1 integer n (1 ≤ n ≤ 10^18) padho. Is list ko kram se dekho aur wo **pehli** class print karo jiski is n ke liye operations ki ginti zyada se zyada 10^8 ho.

| Print | Operations ki ginti |
|---|---|
| `n!` | 1 · 2 · … · n |
| `2^n` | 2 ki power n |
| `n^3` | n · n · n |
| `n^2` | n · n |
| `n log n` | n · L(n), jahan L(n) sabse chhota k ≥ 0 hai jisme 2^k ≥ n |
| `n` | n |
| `log n` | L(n), jo hamesha fit hota hai |

n = 10 ke liye 10! = 3628800 ≤ 10^8, to `n!` print karo. n = 200000 ke liye n! aur 2^n bahut bade hain, n³ = 8 · 10^15 aur n² = 4 · 10^10 bhi bade hain, aur n · L(n) = 200000 · 18 = 3600000 fit hota hai, to `n log n` print karo.

Jaal overflow hai. n = 10^18 par n · n 10^36 hai, lagbhag 9.2 · 10^18 ki 64-bit seema se bahut aage. Product chupchaap kachra ban jaata hai, aur C++ me signed overflow to undefined behaviour bhi hai. Isliye guna karne se **pehle** check karo ki n kaafi chhota hai: n > 1000 par n³ fit nahi ho sakta, aur n > 10^5 par n² fit nahi ho sakta. n! ka product jaise hi 10^8 paar kare, ruk jao. C++ me n ko `long long` aur Java me `long` me padho.
