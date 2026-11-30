**log₂ n ka matlab: n ko kitni baar aadha karo ki 1 bache?** 16 ko aadha karo: 8, 4, 2, 1. Ye 4 baar hua, to log₂ 16 = 4. Aur sach me 2^4 = 16: log₂, 2^k ka ulta hai.

Jab n power of two na ho, to neeche round karo: 20 ko aadha karo (integer division) to 10, 5, 2, 1 milta hai, yaani 4 baar, to ⌊log₂ 20⌋ = 4.

Speed ke liye ye kyun matter karta hai? Kyunki **jo bhi kaam har kadam me aadha ho jaata hai, wo lagbhag log₂ n kadam me khatam hota hai.** 10^6 sorted numbers par binary search lagbhag 20 kadam leta hai. Loop `for (i = 1; i <= n; i *= 2)` ⌊log₂ n⌋ + 1 baar chalta hai.

Ye yaad rakho:

| n | log₂ n (lagbhag) |
|---|---|
| 10^3 | 10 |
| 10^5 | 17 |
| 10^6 | 20 |
| 10^9 | 30 |
| 10^18 | 60 |

To **log₂ n hamesha chhota hota hai**: 64 bit me aane wale kisi bhi number ke liye lagbhag 60 tak. Isiliye ek extra "log n" factor aam taur par sasta hota hai.

Big-O me log ka base matter nahi karta: log₂ n aur log₁₀ n me ek fixed factor (lagbhag 3.3) ka farak hai. Isliye hum sirf `log n` likhte hain.
