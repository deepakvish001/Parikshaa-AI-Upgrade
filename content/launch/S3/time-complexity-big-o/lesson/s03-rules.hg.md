Big-O ginti ki shape rakhta hai aur details phenk deta hai. 4 niyam lagbhag saara kaam karte hain.

**Niyam 1: constant factor hatao.** 3n + 3 ban jaata hai O(n). 5n ban jaata hai O(n). n/2 ban jaata hai O(n). Factor computer aur ginne ke tareeke ke saath badalta hai, isliye hum use chhod dete hain.

**Niyam 2: sirf sabse tez badhne wala term rakho.** n² + 100n + 7 ban jaata hai O(n²). n = 10^5 par n² hai 10^10 aur 100n hai 10^7: chhota term kul ka 0.1% hai. Bade n par ye bas matter nahi karta.

**Niyam 3: ek ke baad ek loops jud-te hain.** n steps ka loop, phir n steps ka doosra loop, n + n = 2n hai, yaani O(n). n steps ka loop aur uske baad n² steps ka double loop O(n + n²) = O(n²) hai. Jab 2 inputs ke size alag hon, dono rakho: n numbers padhna aur phir m queries, O(n + m) hai.

**Niyam 4: loop ke andar loop guna hota hai.** Agar bahar ka loop n baar chale aur har baar andar ka loop m baar, to andar ki body n · m baar chalti hai. n tak ke 2 nested loops O(n²) dete hain. Par wahi guna karo jo andar ka loop **sach me** karta hai:

- Fixed size ka andar ka loop, maan lo 5, 5n deta hai: phir bhi O(n).
- i se shuru hone wala andar ka loop n + (n − 1) + … + 1 = n(n + 1)/2 deta hai, jo phir bhi O(n²) hai.

Pichhle chapter se 4 loop shapes yaad rakhne layak hain:

| Loop | Steps | Big-O |
|---|---|---|
| `i` double: `i = 1, 2, 4, …` jab tak `i ≤ n` | ⌊log₂ n⌋ + 1 | O(log n) |
| `m` aadha: `m = n, n/2, n/4, …` jab tak `m > 0` | ⌊log₂ n⌋ + 1 | O(log n) |
| `i` badhta hai jab tak `i · i ≤ n` | ⌊√n⌋ | O(√n) |
| `i` 1 se n, `j` `i` ke multiples par | lagbhag n ln n | O(n log n) |

Doubling aur halving loops log n hain kyunki log₂ n wahi hai ki n ko kitni baar aadha kar sakte ho. Multiples wala loop n/1 + n/2 + … + n/n hai, pichhle chapter ka harmonic jod.

> **Note:** Big-O badhne ki upper bound hai. "Ye loop O(n²) hai" ka matlab: bade n par steps kisi constant guna n² se zyada nahi. Jab hum code ka Big-O kehte hain, to sabse tight bound matlab hota hai jo hum dikha sakein.

**Hal kiya udaharan 2 (C++ aur Java).** n = 1000 ke saath program 4 shapes ginta hai: ek ke baad ek 2 loops (2000), poora double loop (1000000), double loop jisme `j`, `i` se shuru hota hai (500500), aur double loop jiska andar ka loop size 5 ka hai (5000). Niyam 3 aur niyam 4 har number pehle se bata dete hain.
