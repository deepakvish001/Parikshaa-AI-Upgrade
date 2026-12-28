Ek sound mixer mein table `mix` hai. Har **row** ek speaker hai aur har **column** ek instrument; number batata hai ki us speaker mein wo instrument kitna loud hai. Sound wale ke paas knobs ki ek line bhi hai. Har knob kisi cheez ko apni value se guna karta hai.

Matrix ki bhasha mein knobs $d_1, d_2, \dots$ ek square table $D$ ke diagonal par baithte hain, aur $D$ ke baaki sab cells 0 hain. Aisi table ko **diagonal** kehte hain. Agar saare knobs 1 hon to ye **identity** $I$ hai, jo kuch nahi badalti. $D$ ko do jagah rakh sakte hain:

- side `L`: jawab $D \cdot \text{mix}$ hai. Har **speaker** ka ek knob hai, aur knob $i$ poori **row** $i$ ko guna karta hai.
- side `R`: jawab $\text{mix} \cdot D$ hai. Har **instrument** ka ek knob hai, aur knob $j$ poore **column** $j$ ko guna karta hai.

**`turn_knobs(mix, knobs, side)` likho.** `mix` float array hai, shape `(m, n)`; `knobs` 1-D float array hai, side `"L"` par length `m` aur side `"R"` par length `n`. Nayi table return karo, shape `(m, n)`. Inputs ko mat badalna.

$D$ ko mat banao: 40000 speakers par usmein 1600000000 cells honge, aur lagbhag sab 0 honge.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
