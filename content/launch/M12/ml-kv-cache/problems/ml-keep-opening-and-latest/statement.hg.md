Ek chat din bhar chalti hai, par purane tokens ki memory nahi badhti. Isliye model tokens ke sirf do group rakhta hai: chat ke **pehle `s`** tokens, hamesha ke liye, aur **sabse taaza `w`** tokens. Beech ka sab bhula diya jaata hai.

Token $i$ ke paas ek query $q_i$, ek key $k_i$ (dono ki lambai $d$) aur ek value $v_i$ (lambai $m$) hai. Tokens ek ek karke aate hain. Har naye token ke liye teen kaam karo, isi kram mein:

1. **Jodo**: uski key aur value memory mein daalo.
2. **Hatao**: agar memory mein ab `s + w` se zyada tokens hain, to sabse purana wo token hatao jo chat ke pehle `s` tokens mein nahi hai.
3. **Attend karo**: $M$ wo tokens hain jo ab memory mein hain (naya token hamesha unmein hai), aur output hai

$$o_i = \sum_{j \in M} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \in M} \exp(q_i \cdot k_l / \sqrt{d})}$$

**`windowed_outputs(Q, K, V, s, w)` likho.** `Q` aur `K` ka shape `(n, d)` hai aur `V` ka `(n, m)`, har token ki ek row. Outputs ko `(n, m)` shape ke array mein return karo. Inputs ko mat badalna. Scores bade ho sakte hain, isliye seedha `exp` overflow kar sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
