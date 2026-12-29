Us code mein **bug dhoondho** jo har mumkin row order par SGD ke ek epoch ka mean aur variance deta hai.

Model $\hat{y} = s \cdot x + c$ hai. Ek epoch $n$ rows mein se har ek ko ek baar, ek ek karke, use karta hai. Row $(x, y)$ par step abhi ke weights se $e = s \cdot x + c - y$ nikaalta hai, phir dono badalta hai:

$$s \leftarrow s - 2 \cdot \text{lr} \cdot e \cdot x, \qquad c \leftarrow c - 2 \cdot \text{lr} \cdot e$$

Saare $n!$ orders barabar mumkin hain; same numbers wali do rows bhi do rows hain. $s$, $c$ **aakhri row ke baad** ke weights hain.

**`order_stats(X, Y, s0, c0, lr, q)` ko** teen numbers return karne chahiye, saare $n!$ orders par exact, andaaza nahi:

- final $s$ ka mean;
- final $c$ ka mean;
- `q` par final guess $\hat{y} = s \cdot q + c$ ka **variance**: apne mean se squared doori ka mean ($n!$ se divide, $n! - 1$ se nahi).

`X`, `Y` $n$ lambai ke 1-D arrays hain; har order `s0`, `c0` se shuru hota hai. `step_maps` sahi hai: hamesha 1 rehne wale teesre number ke saath wo row $i$ ke step ko $3 \times 3$ matrix $M_i$ likhta hai, $(s, c, 1)^\top \leftarrow M_i \, (s, c, 1)^\top$. Inputs ko mat badalna.

**Log kya dekhte hain.** Dono means hamesha sahi hain: 7 rows ke saare orders try karne se milte hain. Variance ek row aur do rows ke liye sahi hai. Teen rows se aage wo chhota aata hai, zyada rows mein aksar aadhe se zyada gayab.

**Dhoondho kya galat hai aur `order_stats` theek karo.**
