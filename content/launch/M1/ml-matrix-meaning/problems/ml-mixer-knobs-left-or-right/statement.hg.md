Table ko diagonal matrix se left ya right se multiply karo, wo matrix banaye bina.

`mix` table me har **row** ek speaker aur har **column** ek instrument hai. Knobs $d_1, d_2, \dots$ square table $D$ ki diagonal par hain jiske baaki cells 0 hain: ye **diagonal** table hai. Har knob 1, yaani saare 1, hon to ye **identity** $I$ hai.

- side `L`: jawab $D \cdot \text{mix}$. Har **speaker** ka ek knob; knob $i$ poori **row** $i$ ko multiply karta hai.
- side `R`: jawab $\text{mix} \cdot D$. Har **instrument** ka ek knob; knob $j$ poore **column** $j$ ko multiply karta hai.

**`turn_knobs(mix, knobs, side)` likho.** `mix` shape `(m, n)` ka float array hai. `knobs` 1-D float array hai, side `"L"` ke liye lambai `m` aur side `"R"` ke liye `n`.

**Nayi table, shape `(m, n)`, return karo.** Inputs ko mat badalna.

$D$ mat banao: 40000 speakers par usme 1600000000 cells honge, lagbhag saare 0. Aas paas ka program cases padhta hai aur results print karta hai.
