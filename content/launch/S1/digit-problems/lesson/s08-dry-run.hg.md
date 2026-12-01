**Udaharan 5: kya 1221 palindrome hai?** Program `n` ko `original` me copy karta hai, `n` ko `rev` me ulta karta hai, aur milata hai. Frames ke saath chalo:

| Round | pehle n | digit | baad me rev | baad me n |
|---|---|---|---|---|
| 1 | 1221 | 1 | 1 | 122 |
| 2 | 122 | 2 | 12 | 12 |
| 3 | 12 | 2 | 122 | 1 |
| 4 | 1 | 1 | 1221 | 0 |

Round 4 ke baad `n` 0 hai aur loop rukta hai. `rev` = 1221 aur `original` = 1221 barabar hain, isliye `YES` chhapta hai.

Copy kyun zaroori hai: `rev` ko `n` se milaane ka matlab 0 se milaana, aur lagbhag har number ko `NO` milta.
