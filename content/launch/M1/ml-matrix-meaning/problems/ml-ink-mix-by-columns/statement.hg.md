Kai ink bottles se bhari tray me har powder kitne gram hai, lautao.

`inks` table me har **row** ek colour powder aur har **column** ek bottle hai; number us bottle ke 1 ml me us powder ke grams hain. `amounts` batata hai ki har bottle se kitne ml daale, columns ke order me. Column $j$ ko $a_j$ aur bottle $j$ ke ml ko $x_j$ likho to:

$$y = x_1 a_1 + x_2 a_2 + \dots + x_n a_n$$

Yaani $y$ **columns ka mix** hai: "matrix times vector" ka yahi matlab hai.

**`ink_tray(inks, amounts)` likho.** `inks` ki shape `(p, n)` hai: `p` powders, `n` bottles. `amounts` ki shape `(n,)` hai.

**Shape `(p,)` ka array return karo: tray me har powder ke grams.** Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
