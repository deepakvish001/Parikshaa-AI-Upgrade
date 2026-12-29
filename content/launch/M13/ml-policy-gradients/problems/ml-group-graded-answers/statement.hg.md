GRPO loss nikaalo: ek hi sawaal ke jawab ek doosre ka baseline hain, aur KL term model ko reference se baandhta hai.

**`group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta)` likho.** `N` answers ke `K` tokens. Token `k` answer `answer[k]` ka hai (answer ke tokens kahin bhi ho sakte hain; har answer mein kam se kam ek), uske input numbers `H[k]` ($h_k$) hain aur wo `token[k]` tha. `W` (abhi), `W_old` aur `W_ref` `(d, V)` hain:

$$\pi_k = \text{softmax}(h_k^\top W) \qquad \pi^{old}_k = \text{softmax}(h_k^\top W_{old}) \qquad \pi^{ref}_k = \text{softmax}(h_k^\top W_{ref})$$

**Advantage.** Answer `i` sawaal `group[i]` ka hai, mark `reward[i]` ($R_i$). Uske sawaal ke marks ka mean $m$ aur standard deviation $s$ (answers ki ginti se divide) ho to $A_i = (R_i - m) / s$. Sawaal ke saare marks **barabar** hon to uske advantages 0. $s$ mein kuch mat jodo.

Answer $i$ ke **token ka loss**, $r_k$ token ke abhi ke chance aur tab ke chance ka ratio:

$$\ell_k = -\min(r_k \cdot A_i,\ \text{clip}(r_k) \cdot A_i) + \beta \sum_{v} \pi_k(v) \cdot \log \frac{\pi_k(v)}{\pi^{ref}_k(v)}$$

$\text{clip}(r)$, $r$ ko $1 - c$ se $1 + c$ mein daalta hai; $c$ = `clip`, $\beta$ = `beta`. `min` ke dono hisse barabar hon to pehle ka slope lo.

**Loss** $L$: har answer ke tokens par $\ell_k$ ka mean, phir saare `N` answers par mean.

**$L$ aur `W` se uska poora gradient `(d, V)` return karo.** Advantages, `W_old`, `W_ref` fixed hain. Inputs ko mat badalna. Scores $h^\top W$ 2000 tak jaate hain, par koi $r_k$ 1000 se upar nahi.
