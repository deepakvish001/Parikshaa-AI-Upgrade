Ek photo printing shop ink ki kai bottles ek tray mein daalti hai. Table `inks` batati hai ki bottles ke andar kya hai:

- har **row** ek colour powder hai (cyan, magenta, yellow waghairah),
- har **column** ek bottle hai, aur number batata hai ki us bottle ke 1 ml mein wo powder kitne gram hai.

List `amounts` batati hai ki har bottle se kitne ml daale gaye, columns ke hi kram mein. Table ke column $j$ ko $a_j$ kaho aur bottle $j$ se daale gaye ml ko $x_j$. Tab tray mein ye hai:

$$y = x_1 a_1 + x_2 a_2 + \dots + x_n a_n$$

Yaani $y$ **columns ka mix** hai. "Matrix times vector" ka matlab bilkul yahi hai.

**`ink_tray(inks, amounts)` likho.** `inks` float array hai, shape `(p, n)`: `p` powders, `n` bottles. `amounts` ki shape `(n,)` hai. Shape `(p,)` ka array return karo: tray mein har powder ke gram. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
