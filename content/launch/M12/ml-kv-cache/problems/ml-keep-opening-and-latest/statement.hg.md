Jab memory chat ke sirf **pehle `s`** tokens hamesha aur **taaza `w`** tokens rakhti hai, tab attention nikaalo.

Token $i$ ki query $q_i$, key $k_i$ (dono length $d$) aur value $v_i$ (length $m$) hai. Tokens ek ek karke aate hain. Har naye token ke liye isi order me teen kaam:

1. Uski key aur value memory me **jodo**.
2. **Evict**: memory me ab `s + w` se zyada tokens hon, to sabse purana hatao jo chat ke pehle `s` tokens me nahi.
3. **Attend**: $M$ ab memory ke tokens hon (naya hamesha unme), to output

$$o_i = \sum_{j \in M} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \in M} \exp(q_i \cdot k_l / \sqrt{d})}$$

**`windowed_outputs(Q, K, V, s, w)` likho.** `Q` aur `K` ki shape `(n, d)` aur `V` ki `(n, m)` hai, har row ek token. Outputs `(n, m)` shape ke array me return karo. Inputs ko mat badalna. Scores bade ho sakte hain, isliye seedha `exp` overflow ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
