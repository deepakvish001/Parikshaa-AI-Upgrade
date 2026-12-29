Late learning rate cycles ke end par save weights ka average lo, phir normalisation statistics dobara nikaalo.

**Run.** `run` mein har training step, numbered 1, 2, ..., $T$, ki ek row hai: us step ke baad ke saare weights, flat. Pehle `skip` steps chhode jaate hain. Phir har `cycle` steps par ek cycle khatam hota hai: padaav `skip + cycle`, `skip + 2 * cycle`, aur aage, $T$ tak. Naye weights padaavon ki rows ka seedha average hain. Koi padaav na ho to aakhri step ki row lo.

**Model** mein $a$ aur $b$ units ki do hidden layers hain. `unpack(flat, d, a, b)` taiyaar hai aur deta hai $A_1$ $(d \times a)$, rows $g_1, s_1$, $A_2$ $(a \times b)$, rows $g_2, s_2$, row $v$ aur number $c$. Batch $h_0$ ke liye layers $l = 1, 2$ karti hain

$$z = h_{l-1} A_l, \qquad h_l = \text{relu}\left(g_l \odot \frac{z - \text{mean}_l}{\sqrt{\text{var}_l + 0.00001}} + s_l\right)$$

aur guess $h_2 \cdot v + c$ hai. $\odot$ unit by unit hai; $\text{relu}$ negative ko 0 banata hai.

**Statistics.** $\text{mean}_l$, $\text{var}_l$ (har unit ka ek) **naye** model ke hone chahiye: `train` ki rows naye weights se guzrein to layer $l$ tak pahunchne wale $z$ ka mean aur variance (rows ki ginti se divide). Layer 2 ko aisi layer 1 se feed karo jo pehle se apni sahi statistics use karti hai. `test` rows in se guess hoti hain aur inhe kabhi nahi badaltin.

**`average_late_runs(run, skip, cycle, d, a, b, train, test)` likho.** `run` `(T, size)`, `train` `(n, d)`, `test` `(m, d)`. Do pairs `(mean, var)` ki list (layer 1 pehle) aur `m` guesses return karo. Inputs ko mat badalna.
