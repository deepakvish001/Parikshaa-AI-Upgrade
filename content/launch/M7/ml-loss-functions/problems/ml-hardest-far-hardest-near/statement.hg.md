Relay race ke raaste ke cameras runners ki pictures lete hain, aur ek model har picture ko ek point mein badalta hai. Ek runner ki pictures aapas mein kisi aur ki pictures se zyada paas honi chahiye.

Har picture ko baari baari se **anchor** $a$ maano.

- Uska **friend** $f$ usi runner ki wo picture hai jo usse **sabse door** hai, anchor khud kabhi nahi.
- Uska **stranger** $s$ kisi doosre runner ki wo picture hai jo usse **sabse paas** hai.
- Kai pictures barabar door hon to sabse chhote index wali lo.
- Jis anchor ka friend ya stranger na ho, use **skip** karte hain.

$d(x, y)$ seedhi line ki doori ho, to anchor ki cost hai

$$\ell_a = \max(0,\; d(a, f) - d(a, s) + \text{margin})$$

Loss un saare anchors ka mean hai jo **skip nahi hue**, wo bhi jinki cost 0 hai. Saare skip ho jaayen to loss 0 hai.

**`hardest_triplets(points, runner, margin)` likho.** `points` `(n, dim)` shape ka float array hai jisme whole numbers hain, aur `runner` mein `n` integers hain. Loss return karo, skip na hue anchors ki ginti, aur ek `(n, dim)` array jisme har coordinate ke liye loss ka slope ho. Slope lete waqt $f$ aur $s$ ka chunaav fixed maana jaata hai. Jis anchor ki cost 0 hai, wo slope nahi deta. Doori 0 ka slope 0 hai. Inputs ko mat badalna.
