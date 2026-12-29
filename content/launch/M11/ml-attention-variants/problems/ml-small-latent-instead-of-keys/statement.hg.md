Multi-head attention se queries ke jawab do jab har word ke liye saare `H` heads ke keys aur values ki jagah sirf `r` numbers ki chhoti row rakhi hai.

Do fixed matrices word $s$ ki rakhi row $c_s$ se lambi rows banati hain:

$$k_s = c_s W_K, \qquad v_s = c_s W_V$$

Row $k_s$ me `H · d` numbers hain: pehle `d` head 0 ke, agle `d` head 1 ke, aur aage aise hi. Row $v_s$ me `H · e` numbers hain, usi tarah kate.

Query $j$ `H · d` numbers ki row hai, key ki tarah heads me kati, aur wo sirf **pehle** `seen[j]` words sunti hai. Head $h$ me, rows ke uske hisson $q$, $k_s$ aur $v_s$ ke saath, jawab hai

$$o_h = \sum_{s < \text{seen}_j} \frac{\exp(q \cdot k_s / \sqrt{d})}{\sum_{u < \text{seen}_j} \exp(q \cdot k_u / \sqrt{d})} \, v_s$$

Heads 0, 1, … ke jawab ek `H · e` numbers ki row me saath saath rakhe jaate hain.

**`latent_answers(C, WK, WV, H, Q, seen)` likho.** `C` ki shape `(n, r)` hai, `WK` ki `(r, H·d)`, `WV` ki `(r, H·e)`, `Q` ki `(m, H·d)`, aur `seen` me 1 se `n` tak ke `m` whole numbers hain, kisi bhi order me. **Jawab return karo**, shape `(m, H·e)`. Sabse bade tests me saare words ke keys memory me nahi aate.
