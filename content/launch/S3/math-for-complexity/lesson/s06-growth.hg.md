Ab sab jodte hain. Har aam running time ke liye kuch sizes par steps ki ginti, aur lagbhag 10^8 steps per second ke budget ke saamne kya hota hai:

| f(n) | n = 10 | n = 10^3 | n = 10^5 | n = 10^6 | Lagbhag 10^8 steps ke liye sabse bada n |
|---|---|---|---|---|---|
| log n | 3 | 10 | 17 | 20 | koi bhi n |
| n | 10 | 10^3 | 10^5 | 10^6 | lagbhag 10^8 |
| n log n | 33 | 10^4 | 1.7 · 10^6 | 2 · 10^7 | lagbhag 5 · 10^6 |
| n² | 100 | 10^6 | 10^10 | 10^12 | lagbhag 10^4 |
| n³ | 1000 | 10^9 | 10^15 | 10^18 | lagbhag 500 |
| 2^n | 1024 | bahut bada | bahut bada | bahut bada | lagbhag 26 |
| n! | 3628800 | bahut bada | bahut bada | bahut bada | lagbhag 11 |

Table ko right column se padho: **n ki constraint batati hai ki problem kaunsa running time chahti hai.** n ≤ 20 ka matlab 2^n (har subset aazmao). n ≤ 500 me n³ chal jaata hai. n ≤ 10^5 ko n log n ya behtar chahiye. Agla chapter ise poore niyam me badalta hai.

**Hal kiya udaharan 4 (C++ aur Java).** n = 10^5 ke liye neeche ka program har cost 64 bit me nikalta hai aur 10^8 se tulna karta hai. log n ki jagah L use karta hai, n ke binary digits ki ginti (yahan 17). Dekho 2^n aur n! nikale hi nahi gaye: wo 64 bit se bahut aage hain.
