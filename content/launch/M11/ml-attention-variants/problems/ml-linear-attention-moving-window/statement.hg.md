Har token ki ek query feature row $f_t$ hai aur ek key feature row $g_t$, dono mein `d` **positive** numbers, aur ek value row $v_t$ jismein `e` numbers hain. Query ka key ke saath score seedha dot product $f_t \cdot g_s$ hai. Token $t$ khud ko aur apne se theek pehle ke tokens ko sunta hai, kul `w` tokens, ya text ke shuru mein usse kam:

$$o_t = \frac{\sum_{s \in W(t)} (f_t \cdot g_s) \, v_s}{\sum_{s \in W(t)} (f_t \cdot g_s)}, \qquad W(t) = \{s : t - w < s \le t, \ s \ge 0\}$$

Features $10^{-9}$ se $10^{9}$ tak kahin bhi ho sakte hain, aur ek hi text mein dono sire ho sakte hain. Phir bhi har output `0.000002` tak sahi hona chahiye.

**`window_attention(F, G, V, w)` likho.** `F` aur `G` ka shape `(n, d)` hai, `V` ka `(n, e)`. Saare outputs return karo, shape `(n, e)`. Sabse bade tests mein `n` 200000 hai aur `w` 100000, isliye har token ke liye window par dobara jaana bahut dheema hai.

**Numbers kahan se aate hain.** Chhote cases (`seed = 0`) ke numbers input mein hote hain. Bade cases mein function ke aas paas ka program unhe `seed` se banata hai. Wo token $i$ aur column $j$ ke liye $u = ((i + 1)^2 \cdot (7919 \cdot j + 104729) + (i + 1) \cdot \text{seed}) \bmod 1000003$ nikaalta hai; columns pehle `F`, phir `G`, phir `V` se guzarte hain. `V` ka number $(u \bmod 2001) / 10 - 100$ hai. Feature $(1 + u \bmod 9) \cdot 10^{p}$ hai, jahan $p$ `F` mein $\lfloor u / 9 \rfloor \bmod 18 - 9$ hai aur `G` mein $8 - \lfloor 18 i / n \rfloor$. Problem hal karne ke liye iski zaroorat nahi.
