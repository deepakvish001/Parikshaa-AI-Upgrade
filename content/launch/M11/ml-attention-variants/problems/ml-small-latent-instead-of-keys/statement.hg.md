Ek model text ko word by word likhta hai. Har padhe hue word ke liye use saare `H` heads ki keys aur values rakhni chahiye, par wo store bahut bada hai. Isliye word $s$ ke liye wo `r` numbers ki sirf ek chhoti row $c_s$ rakhta hai. Do fixed matrices usse lambi rows banati hain:

$$k_s = c_s W_K, \qquad v_s = c_s W_V$$

Row $k_s$ mein `H · d` numbers hain: pehle `d` head 0 ke, agle `d` head 1 ke, aur aise hi aage. Row $v_s$ mein `H · e` numbers hain, usi tarah kate hue.

Ab queries aati hain. Query $j$ `H · d` numbers ki row hai, key ki tarah heads mein kati hui, aur wo sirf **pehle** `seen[j]` words sunti hai. Head $h$ mein, rows ke apne hisson $q$, $k_s$ aur $v_s$ ke saath, jawab hai

$$o_h = \sum_{s < \text{seen}_j} \frac{\exp(q \cdot k_s / \sqrt{d})}{\sum_{u < \text{seen}_j} \exp(q \cdot k_u / \sqrt{d})} \, v_s$$

Heads 0, 1, … ke jawab ek ke baad ek `H · e` numbers ki ek row mein rakhe jaate hain.

**`latent_answers(C, WK, WV, H, Q, seen)` likho.** `C` ka shape `(n, r)` hai, `WK` ka `(r, H·d)`, `WV` ka `(r, H·e)`, `Q` ka `(m, H·d)`, aur `seen` mein 1 se `n` tak ke `m` poore numbers hain, kisi bhi kram mein. Jawab return karo, shape `(m, H·e)`. Sabse bade tests mein saare words ki keys memory mein nahi aati.
