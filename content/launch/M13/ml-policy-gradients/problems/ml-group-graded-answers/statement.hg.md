Ek chhota model homework ke sawaal karta hai. Har sawaal ke liye wo kai answers likhta hai, aur teacher unhe marks deti hai. Is model ke paas value ka andaza lagane wala coach nahi hai: **usi sawaal ke answers** ek doosre ka paimana hain. Saath hi ek patta model ko **reference** model se baandhta hai, taaki wo likhna hi na bhool jaaye.

Input mein `N` answers ke `K` tokens hain. Token `k` answer `answer[k]` ka hai; ek answer ke tokens kahin bhi ho sakte hain, aur har answer ka kam se kam ek token hai. Model ne numbers `H[k]` dekhe, inhe $h_k$ kaho, aur token `token[k]` likha. Shape `(d, V)` ki teen aakhri layers di hain: `W` (abhi), `W_old` (jab answers likhe gaye) aur `W_ref` (reference). Ye saare `V` tokens ke chances deti hain:

$$\pi_k = \text{softmax}(h_k^\top W) \qquad \pi^{old}_k = \text{softmax}(h_k^\top W_{old}) \qquad \pi^{ref}_k = \text{softmax}(h_k^\top W_{ref})$$

**Advantage.** Answer `i` sawaal `group[i]` ka hai aur uske marks `reward[i]` hain, inhe $R_i$ kaho. Uske sawaal ke marks ka mean $m$ aur standard deviation $s$ (answers ki ginti se divide karo) ho, to $A_i = (R_i - m) / s$. Jab ek sawaal ke saare marks **barabar** hon, uske advantages 0 hain. $s$ mein kuch joda nahi jaata.

**Ek token ka loss**, jab wo answer $i$ ka ho aur $r_k$ uske token ke abhi ke chance aur tab ke chance ka ratio ho:

$$\ell_k = -\min(r_k \cdot A_i,\ \text{clip}(r_k) \cdot A_i) + \beta \sum_{v} \pi_k(v) \cdot \log \frac{\pi_k(v)}{\pi^{ref}_k(v)}$$

Yahan $\text{clip}(r)$ $r$ ko $1 - c$ se $1 + c$ ki range mein dhakelta hai, $c$ `clip` hai aur $\beta$ `beta` hai. Jab `min` ke dono hisse barabar hon, to pehle wale ka slope lo.

**Poora loss** $L$: pehle har answer ke tokens par $\ell_k$ ka mean lo, phir saare `N` answers par mean.

**`group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta)` likho.** $L$ aur `W` ke hisaab se uska **poora** gradient return karo, shape `(d, V)`. Advantages, `W_old` aur `W_ref` tay numbers hain. Inputs ko mat badalna. Scores $h^\top W$ 2000 tak bade ho sakte hain, par koi ratio $r_k$ 1000 se upar nahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
