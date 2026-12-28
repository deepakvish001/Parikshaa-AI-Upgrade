Ek chhota model andaaza lagata hai ki train kitne minute late hogi. Uska learning rate cycles mein upar neeche jaata hai, aur har baad wale cycle ke ant par model ek alag achhi jagah rukta hai. Team ko in saare padaavon se **ek** model chahiye.

**Run.** `run` mein har training step ki ek row hai, ginti 1, 2, ..., $T$: us step ke baad ke saare weights ek seedhi row mein. Pehle `skip` steps chhod diye jaate hain. Uske baad har `cycle` steps par ek cycle khatam hota hai, isliye padaav steps `skip + cycle`, `skip + 2 * cycle`, aur aage $T$ tak hain. Naye model ke weights padaav wali rows ka seedha average hain. Agar ek bhi padaav na ho, to aakhri step ki row lo.

**Model.** Isme do hidden layers hain, $a$ aur $b$ units ki. `unpack(flat, d, a, b)` taiyaar milta hai: wo matrix $A_1$ $(d \times a)$, rows $g_1, s_1$ (length $a$), matrix $A_2$ $(a \times b)$, rows $g_2, s_2$ (length $b$), row $v$ (length $b$) aur number $c$ deta hai. Batch $h_0$ ke liye layers $l = 1, 2$ ye karti hain:

$$z = h_{l-1} A_l, \qquad h_l = \text{relu}\left(g_l \odot \frac{z - \text{mean}_l}{\sqrt{\text{var}_l + 0.00001}} + s_l\right)$$

aur andaaza $h_2 \cdot v + c$ hai. Yahan $\odot$ unit by unit multiply karta hai, aur $\text{relu}$ negative numbers ko 0 bana deta hai.

**Statistics.** $\text{mean}_l$ aur $\text{var}_l$ mein har unit ka ek number hai. Ye naye model ke hone chahiye: jab `train` ki rows **naye** weights se guzarti hain, to ye layer $l$ tak pahunchne wale numbers $z$ ka mean aur variance hain (rows ki ginti se divide, ek kam se nahi). Rows layer 2 tak aisi layer 1 se pahunchti hain jo apni sahi statistics pehle se use kar rahi hai. `test` ki rows ka andaaza inhi statistics se lagta hai aur wo inhe kabhi nahi badaltin.

**`average_late_runs(run, skip, cycle, d, a, b, train, test)` likho.** `run` `(T, size)` hai, `train` `(n, d)` aur `test` `(m, d)`. Do jodiyon `(mean, var)` ki list return karo, layer 1 pehle, aur `m` andaazon ki row. Inputs ko mat badalna.
