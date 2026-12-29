**Zyada se zyada machhliyaan pakdo. Utni machhliyon wale saare plans me penalty sabse kam rakho.** Machhliyon ki ginti aur penalty print karo.

- Derby `T` minute chalti hai. `n` marked machhliyaan hain.
- Chhoti (`kind` 1) ko pakadne me theek `a` minute lagte hain, badi (`kind` 2) ko theek `b` minute, aur `a < b`.
- Tum ek ke baad ek machhli pakadte ho, bina gap ke.
- Machhli `i` ke liye `slips[i]` bataata hai ki line kitni baar phislegi.
- Pakdi hui machhli tumhari penalty me **pakadne ka minute plus `20 · slips[i]`** jodti hai. Jo machhli nahi pakdi wo kuch nahi jodti.

Function `derbyPlan(T, a, b, kind, slips)` likho (Python aur C me: `derby_plan`).
