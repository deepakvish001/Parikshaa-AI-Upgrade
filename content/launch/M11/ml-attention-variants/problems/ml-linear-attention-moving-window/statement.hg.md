Aisi linear attention nikaalo jisme har token khud ko aur theek pichhle tokens ko sunta hai, kul `w` tokens (text ke shuru me kam).

Har token ki `d` **positive** numbers wali query feature row $f_t$ aur `d` numbers wali key feature row $g_t$ hai, aur `e` numbers wali value row $v_t$. Query ka key par score saada dot product $f_t \cdot g_s$ hai:

$$o_t = \frac{\sum_{s \in W(t)} (f_t \cdot g_s) \, v_s}{\sum_{s \in W(t)} (f_t \cdot g_s)}, \qquad W(t) = \{s : t - w < s \le t, \ s \ge 0\}$$

Features $10^{-9}$ se $10^{9}$ tak kuch bhi ho sakte hain, aur ek text me dono sire ho sakte hain. Phir bhi har output `0.000002` tak sahi hona chahiye.

**`window_attention(F, G, V, w)` likho.** `F` aur `G` ki shape `(n, d)` hai, `V` ki `(n, e)`. **Saare outputs return karo**, shape `(n, e)`. Sabse bade tests me `n` 200000 aur `w` 100000, isliye har token ke liye window dobara chalna bahut slow hai.

**Numbers kahan se aate hain.** Chhote cases (`seed = 0`) me numbers input me hi hote hain. Bade cases me function ke aas paas ka program unhe `seed` se banata hai. Wo token $i$ aur column $j$ ke liye $u = ((i + 1)^2 \cdot (7919 \cdot j + 104729) + (i + 1) \cdot \text{seed}) \bmod 1000003$ nikaalta hai; columns pehle `F`, phir `G`, phir `V` me chalte hain. `V` ka number $(u \bmod 2001) / 10 - 100$ hai. Feature $(1 + u \bmod 9) \cdot 10^{p}$ hai, jahan $p$, `F` me $\lfloor u / 9 \rfloor \bmod 18 - 9$ aur `G` me $8 - \lfloor 18 i / n \rfloor$ hai. Problem solve karne ke liye inme se kuch nahi chahiye.
