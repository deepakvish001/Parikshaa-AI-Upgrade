Ek net sorting table ki `n` trays ki chitthiyan dekhta hai. Tray $j$ length `b` ka input vector $x_j$ deti hai, aur ek linear layer har tray ke liye length `a` ka output vector $y_i$ banati hai:

$$y_i = \sum_{j=0}^{n-1} W_{ij} \, x_j$$

$W_{ij}$ ek matrix hai, `a` rows aur `b` columns wali. Saari positions 0 se ginti hain.

Tumhe `g` **moves** bhi milte hain. Move $m$ tray $i$ ki cheez ko tray $m_i$ mein le jaata hai; har tray ko theek ek nayi cheez milti hai. Layer ek move ko **maanti** hai jab har input ke liye pehle inputs ko move karke layer lagana wahi de jo pehle layer lagakar phir outputs ko move karna deta hai.

Trained layer $W$ in moves ko nahi maanti. Usi shape ki un **sabhi** layers $A$ mein se jo saare `g` moves maanti hain, sabse paas wali dhoondo, jiske liye ye sabse chhota ho:

$$D = \sum_{i,j} \|A_{ij} - W_{ij}\|^2$$

yahan $\|\cdot\|^2$ entries ke squares ka sum hai.

**`keep_moves(W, moves)` likho.** `W` shape `(n, n, a, b)` ka float array hai aur `moves` shape `(g, n)` ka int64 array. `W` ki shape ka `A` return karo, aur `free`: saare moves maanne wali layer mein kitne numbers apni marzi se chune ja sakte hain (aisi layers ke space ka dimension). `g` 0 bhi ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program `free`, $D$, aur ek diye hue input par tumhari layer ke outputs print karta hai.
