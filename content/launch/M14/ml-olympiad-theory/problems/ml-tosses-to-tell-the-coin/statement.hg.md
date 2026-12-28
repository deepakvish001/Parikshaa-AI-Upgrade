Do coins ek jaise dikhte hain. Coin A par heads ka chance `p` hai, coin B par `q`, aur `p < q`. Ek thaile se unmein se ek nikaala jaata hai: wo `s` chance se B hai aur `1 - s` chance se A. Use `n` baar toss karte hain, `n` pehle toss se pehle hi tay hai, aur phir kisi ko batana hai ki ye kaunsa coin hai.

Us insaan ko `p`, `q`, `s` pata hain aur wo tosses ki poori sequence dekhta hai. Faisla karne ka koi bhi tareeka chalega. Maan lo

$$e(n) = \text{the smallest possible chance of naming the wrong coin after } n \text{ tosses}$$

yaani galat coin batane ka sabse chhota mumkin chance; chance thaile se nikaalne aur tosses, dono par hai. $n = 0$ par sirf andaaza lagaya ja sakta hai.

**`tosses_needed(p, q, s, delta)` likho.** Chaaron floats hain. Teen cheezein return karo:

- `n`, sabse chhota whole number $n \ge 0$ jiske liye $e(n) \le \text{delta}$ ho;
- `k`, un `n` tosses mein heads ki sabse chhoti ginti jis par coin B zyada likely coin ho; aisa kabhi na ho to `n + 1`;
- is `n` ke liye error $e(n)$.

Jawab `n` ek million tak ho sakta hai, isliye saare chhote `n` par exact sum bahut dheema hai, aur coins ki jagah bell curve lena kaafi exact nahi hai.
