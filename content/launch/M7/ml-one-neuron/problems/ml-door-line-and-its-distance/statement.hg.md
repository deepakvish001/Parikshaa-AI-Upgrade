Madurai ke ek mandir ka gate ek neuron se khulta hai. Readings $x = (x_1, \dots, x_d)$ ke liye uska score hai

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

jahan $w_j$ reading $j$ ka weight hai aur $b$ bias hai. Gate tab khulta hai jab $z \ge 0$ ho. Isliye $z = 0$ wale saare points khule aur band ke beech ki seema banate hain. Do readings hon to ye seema readings ke map par ek seedhi **line** hai. Zyada readings hon to wo ek sapaat satah hai, aur hum use bhi line hi kahenge.

Kavin har point ke liye jaanna chahta hai ki faisla kitna pakka hai:

- **nearest point**: line ka wo point jiski $x$ se seedhi doori sabse kam hai;
- **signed distance**: wahi sabse kam doori, $z > 0$ ho to plus sign ke saath aur $z < 0$ ho to minus sign ke saath. Line par wo 0 hai.

Do points ki doori wahi aam doori hai: unke coordinates ke farq ke squares ke sum ka square root.

**`line_distance(X, w, b)` likho.** `X` shape `(n, d)` ka float array hai, har point ki ek row, `w` ki shape `(d,)` hai aur `b` ek float hai. Do arrays return karo: shape `(n,)` ke signed distances aur shape `(n, d)` ke nearest points. Agar **saare weights 0** hon to koi line nahi hai: tab har distance 0 hai aur $x$ ka nearest point khud $x$ hai. `X` ya `w` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
