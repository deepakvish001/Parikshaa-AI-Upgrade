Symmetric table par pairwise rotations ke `sweeps` sweeps chalao aur har turn ke baad off-diagonal energy batao.

`S` `n` inks ki symmetric table hai: entry (i, j) batati hai ki ink `i` aur `j` ek doosre me kitna leak karti hain. **Leak energy** diagonal ke bahar ki saari entries ke squares ka jod hai, dono halves gine jaate hain.

Jode (p, q), p < q, ka **turn** ek angle $a$ leta hai. $c = \cos a$, $s = \sin a$ lekar

$$R = \begin{bmatrix} c & -s \\ s & c \end{bmatrix}$$

jagah p aur q par rakho, baaki identity; table $R^\top S R$ ban jaati hai. Angle aisa chuno ki nayi table me:

- entry (p, q) 0 ho;
- p wali diagonal entry q wali se **chhoti na ho**.

Dono pehle se sahi hon to kuch nahi ghumta. Sirf doosri galat ho to quarter turn hai: dono jagah badal lete hain. Kai angles chal sakte hain; unme farak sirf un signs ka hai jo na energy me dikhta hai na diagonal me.

**Sweep** saare jode ek baar is order me leta hai: (0, 1), (0, 2), …, (0, n-1), (1, 2), …, (n-2, n-1). Har turn pichhle turn ke chhode table par chalta hai.

**`clean_by_turns(S, sweeps)` likho.** `S` `(n, n)` float array hai.

**Do arrays return karo:** har ek turn ke baad leak energy (`sweeps` · n(n-1)/2 numbers), aur aakhri table ki diagonal usi order me. `S` ko mat badalna: badla to program `the inputs were changed` print karta hai.
