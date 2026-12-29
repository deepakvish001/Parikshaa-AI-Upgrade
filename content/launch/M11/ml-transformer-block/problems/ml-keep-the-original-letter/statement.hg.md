Wahi `L` layers **residual connections** (input wapas jodna) ke saath aur bina chalao, aur batao ki kitna signal bacha.

Ek letter `L` desks se guzarta hai. Office A me har desk letter phenk deta hai aur sirf apna note aage bhejta hai. Office B me har desk apna note **usi lifafe me mile letter ke saath** daalta hai aur dono bhejta hai. Desk $l$ ek chhoti layer hai jiski square matrix $W_l$ hai. Har row me ek word wali table $x$ ke liye uska note hai

$$f_l(x) = \tanh(x\, W_l)$$

number dar number. Dono offices same table $a_0 = b_0 = x$ se shuru karte hain:

$$a_l = f_l(a_{l-1}) \qquad\qquad b_l = b_{l-1} + f_l(b_{l-1})$$

Table ka **norm** $\|a\| = \sqrt{\sum a_{ij}^2}$ hai, uske **saare** numbers milakar.

**`two_stacks(x, W)` likho.** `x` `(T, d)` shape ka float64 array hai: `T` words, har ek `d` numbers. `W` `(L, d, d)` shape ka float64 array hai; `W[0]` pehle desk ka hai. **Teen arrays return karo:** aakhri table $a_L$ shape `(T, d)`, aakhri table $b_L$ shape `(T, d)`, aur norms shape `(2, L)`: row 0 me $\|a_1\|, \dots, \|a_L\|$ aur row 1 me $\|b_1\|, \dots, \|b_L\|$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
