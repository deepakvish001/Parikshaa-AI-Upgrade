Ek hi network har din ki photos saaf karta hai, thodi kharab se poori kharab tak. Isliye use batana padta hai ki wo kaunsa din dekh raha hai. Seedha number 730 achha signal nahi hai, isliye din ko pehle -1 aur 1 ke beech ke `d` numbers ki row mein badalte hain, yaani uska **code**.

`half` ko `d // 2` maano. $k = 0, 1, \ldots, half - 1$ ke liye frequency hai

$$f_k = P^{-k / half}$$

jahan `P` ek diya hua number hai. Day `t` ke code mein pehle `half` values $\sin(t \cdot f_k)$ hain, phir `half` values $\cos(t \cdot f_k)$, angles radians mein. **Agar `d` odd ho, to ant mein ek `0` jodo.**

Phir ye code `C` channels wale feature map ko chalata hai. Code (ek row) ko shape `(d, 2 * C)` ki matrix `weights` se multiply karo. Pehle `C` results scales $s_c$ hain, aakhri `C` shifts $m_c$, har channel ke liye ek ek. Channel $c$ ka har number $h$ ban jaata hai

$$h \cdot (1 + s_c) + m_c$$

**`read_the_clock(days, d, P, weights, maps)` likho.** `days` shape `(N,)` ka integer array hai, har photo ka ek din, aur `maps` shape `(N, C, H, W)` ka float array. Do arrays return karo: codes, shape `(N, d)`, aur naye maps, shape `(N, C, H, W)`. Inputs ko mat badalna.
