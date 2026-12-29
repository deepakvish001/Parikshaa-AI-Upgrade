Points ke ek set ka batch-hard triplet loss aur uske slopes nikaalo.

**`hardest_triplets(points, runner, margin)` likho.**

- `points`: `(n, dim)` shape ka float array jisme whole numbers hain; har row ek picture hai.
- `runner`: `n` integers, har picture mein kaun hai.
- `margin`: ek number.

Har picture ko baari baari se **anchor** $a$ maano.

- Uska **friend** $f$ usi runner ki wo picture hai jo usse **sabse door** hai, anchor khud kabhi nahi.
- Uska **stranger** $s$ kisi doosre runner ki wo picture hai jo usse **sabse paas** hai.
- Barabar doori ho to sabse chhota index lo.
- Jis anchor ka friend ya stranger na ho, wo **skip** hota hai.

$d(x, y)$ seedhi line ki doori ho, to anchor ki cost hai

$$\ell_a = \max(0,\; d(a, f) - d(a, s) + \text{margin})$$

Loss un saare anchors ka mean hai jo **skip nahi hue**, cost 0 wale bhi. Saare skip ho jaayen to loss 0 hai.

**Return karo** loss, skip na hue anchors ki ginti, aur ek `(n, dim)` array jisme har coordinate ke liye loss ka slope ho. Slope lete waqt $f$ aur $s$ ka chunaav fixed maano. Jis anchor ki cost 0 hai, wo slope nahi deta. Doori 0 ka slope 0 hai. Inputs ko mat badalna.
