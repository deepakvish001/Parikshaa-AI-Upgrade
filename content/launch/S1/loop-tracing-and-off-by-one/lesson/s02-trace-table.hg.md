**Trace table** me har badalne wale variable ka ek column aur har round ki ek row hoti hai, round ki aakhri line ke **baad** bhari. Udaharan 1 aisa loop hai jiska andaaza mushkil par trace aasan hai. n = 6 ke liye:

| i | c | a | b |
|---|---|---|---|
| start | – | 0 | 1 |
| 1 | 1 | 1 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 3 | 2 | 3 |
| 4 | 5 | 3 | 5 |
| 5 | 8 | 5 | 8 |
| 6 | 13 | 8 | 13 |

Program `a` chhaapta hai, jo 8 hai. `a` ki values 0, 1, 1, 2, 3, 5, 8 hain: har ek apne pichhle do ka jod (ye Fibonacci sequence hai).

Acche trace ke niyam:

1. Shuruaati values ko row 0 ki tarah likho.
2. Body ki lines **kram se** karo, abhi likhi values use karke.
3. Har nayi row se pehle shart jaancho; jhooth ho to ruko.
4. Chhota input lo, par aisa ki loop kam se kam 3 baar chale.
