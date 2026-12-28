Ek zile mein `n` weather stations hain. Har station ki jagah `d` poore numbers se di gayi hai (jaise kitne kilometre east, kitne north aur height), aur uske paas aaj ki `p` readings hain (baarish, temperature, hawa waghera). `m` gaon aise hain jahan station nahi hai.

Gaon ka anumaan uske **`k` sabse paas ke stations ki readings ka mean** hai. $N(v)$ in $k$ stations ka set hai aur $y_{ic}$ station $i$ ki reading $c$:

$$\hat y_{vc} = \frac{1}{k} \sum_{i \in N(v)} y_{ic}$$

Paas hona jagahon ke beech ki Euclidean distance se tay hota hai. Do stations gaon se barabar door hon, to **chhote index** wala zyada paas maana jaata hai.

**`village_weather(S, Y, V, k)` likho.** `S` shape `(n, d)` ka integer array hai, stations ki jagah; `Y` shape `(n, p)` ka float array, unki readings; aur `V` shape `(m, d)` ka integer array, gaon ki jagah. Shape `(m, p)` ka array return karo: har gaon ki ek row, har reading ka ek column. Inputs ko mat badalna.

Gaon aur station ke das lakh pairs ho sakte hain, isliye NumPy se saare gaon ek saath karwao.
