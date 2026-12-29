Alag lengths wali chats ke batch ka ek decoding step karo, jo ek reserved cache share karte hain.

`b` chats hain. `K` aur `V` dono ki shape `(b, T, d)` hai. Row `r` me sirf pehle `lens[r]` slots me asli keys aur values hain; **baaki saare slots me kachra** hai. Naye vector $x_r$ (length `d`) wali **active** row $r$ ke liye:

1. Row vectors $q = x_r W_q$, $k = x_r W_k$, $v = x_r W_v$ nikaalo.
2. $k$ aur $v$ ko `K` aur `V` ki row $r$ ke slot `lens[r]` me likho, phir `lens[r]` 1 badhao.
3. $q$, har key aur har value ko `h` heads me kaato: head 0 pehle $d/h$ numbers leta hai, head 1 agle $d/h$, aur aage. Head $c$ ke liye, **is row** ke asli slots $j$ par (naya samet):
   $$o^{(c)} = \sum_{j} a_j v_j^{(c)}, \quad a_j = \frac{\exp(q^{(c)} \cdot k_j^{(c)} / \sqrt{d/h})}{\sum_{l} \exp(q^{(c)} \cdot k_l^{(c)} / \sqrt{d/h})}$$
4. `h` heads ke outputs order me jodkar length $d$ ka ek vector $o$ banao. Row ka output $o W_o$ hai.

Jo row **active nahi** wo ruk chuki hai: uska output saare zeros, aur uska `K`, `V`, `lens` waisa hi rehta hai.

**`one_step(K, V, lens, active, x, Wq, Wk, Wv, Wo, h)` likho.** `lens` `b` length ka integer array aur `active` boolean array hai; `x` ki shape `(b, d)` hai; chaaron matrices `(d, d)`. `K`, `V` aur `lens` **in place** badlo aur outputs return karo, shape `(b, d)`. Active row me hamesha khaali slot hota hai. Saari rows ek saath, batch par loop bina.

Function ke aas paas ka program cases padhta hai, cache ko prompts se bharta hai (baaki kachre se), aur step dar step function bulata hai: row `r` ka prompt `p` tokens ka aur `g` naye tokens hain, aur wo pehle `g` steps me active hai. Token number table `E` ki ek row hai. Ant me har row ki length aur saare steps par uske outputs ka sum print hota hai.
