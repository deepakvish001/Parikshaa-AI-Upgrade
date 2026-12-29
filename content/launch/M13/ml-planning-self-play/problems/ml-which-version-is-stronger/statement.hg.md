Carrom program ke versions rounds mein games khelte hain. Unke Elo ratings update karo aur dekho kaun **champion** hai.

**`climb_ladder(sizes, games, K, gate)` likho.** `sizes`: rounds 1 se `V - 1` ke games ki ginti ki 1-D array. `games` `(n, 3)`: saare rounds ki rows `(a, b, r)` order mein, `r` `a` ka result aadhe points mein: 2, 1 ya 0.

Version `0` rating 1000 se shuru hota hai aur champion hai. Har naye version $v = 1, 2, \ldots, V - 1$ ke liye:

1. $v$ champion ki **abhi ki** rating ke saath aata hai.
2. Round ke games **sab ek saath** khele jaate hain. Round ki shuruaat ki ratings $R_a$, $R_b$ ho to $a$ se expected hai

$$E = \frac{1}{1 + 10^{(R_b - R_a) / 400}}$$

 Asli result $s$ (1 jeet, 0.5 draw, 0 haar) ho to game $a$ mein $K \cdot (s - E)$ jodta hai aur $b$ se utna ghataata hai. Ek version kai games khel sakta hai, usi ke khilaaf bhi; **har game gina jaata hai**, sab round-start ratings se.
3. Round ke baad $v$ champion banta hai agar uski nayi rating champion ki nayi rating se **kam se kam** `gate` points upar ho (`1e-9` tak kami bhi chalegi).

**Saare `V` versions ki final ratings, aur har round ke baad ka champion return karo.**
