Trained layer ke sabse paas wali wo linear layer dhundho jo diye moves maanti ho.

**`keep_moves(W, moves)` likho.** `W` `(n, n, a, b)` floats, `moves` int64 `(g, n)`. Tray $j$ (0 se) length `b` ka input $x_j$ deta hai; length `a` ka output $y_i$ hai

$$y_i = \sum_{j=0}^{n-1} W_{ij} \, x_j$$

$W_{ij}$ `a` by `b` hai. **Move** $m$ tray $i$ ka saamaan tray $m_i$ mein le jaata hai; har tray ko theek ek naya saamaan milta hai. Layer move **maanti** hai jab har input ke liye pehle inputs hilakar layer lagana, pehle layer lagakar outputs hilane ke barabar ho.

`W` ki shape wali **saari** layers $A$ mein, jo `g` moves maanti hain, sabse chhote $D$ wali dhundho:

$$D = \sum_{i,j} \|A_{ij} - W_{ij}\|^2$$

($\|\cdot\|^2$ = squared entries ka jod.)

**`A`, aur `free` return karo**: saari moves maanne wali layer mein kitne numbers azaadi se chune ja sakte hain (us space ka dimension). `g` 0 ho sakta hai. Inputs ko mat badalna.
