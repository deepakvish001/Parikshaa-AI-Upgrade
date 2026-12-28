Ek food app pichhle hafte ke orders ek table mein ginti hai: `r` rows sheher hain, `c` columns khaane ke type. Agar sheher ka khaane ke type se koi lena dena nahi, to har sheher apne orders types mein ek hi tarah baantta hai. Tab ek cell mein itni ginti ki ummeed hai

$$E_{ij} = \frac{R_i \cdot C_j}{N}$$

jahan $R_i$ row $i$ ka total hai, $C_j$ column $j$ ka total aur $N$ poore table ka total. $O_{ij}$ asli ginti ho to poore table ki "koi link nahi" se doori hai

$$S = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \qquad df = (r' - 1)(c' - 1)$$

**Jis row ya column ka total 0 hai wo kuch nahi batata: use chhod do.** $r'$ aur $c'$ bachi hui rows aur columns ki ginti hain.

Bada `S` kehta hai ki link hai, par kahan, ye nahi. Iske liye har cell ke farq ko us standard deviation se divide karte hain jo link na hone par hota:

$$d_{ij} = \frac{O_{ij} - E_{ij}}{\sqrt{E_{ij} \left(1 - \frac{R_i}{N}\right) \left(1 - \frac{C_j}{N}\right)}}$$

**`link_in_table(table)` likho.** `table` shape `(r, c)` ka integer array hai. `S`, `df`, sabse bade $|d_{ij}|$ wale cell ki row aur column, aur us cell ka $d_{ij}$ **apne sign ke saath** return karo. Rows aur columns 0 se gine jaate hain, **diye hue table mein**, kuch chhodne se pehle. $d$ ke jin sizes mein zyada se zyada `0.000000001` (1e-9) ka farq ho, wo barabar maane jaate hain; barabar walon mein sabse chhoti row lo, phir sabse chhota column. Agar sirf ek row ya sirf ek column bache, to compare karne ko kuch nahi: `0, 0, -1, -1, 0` return karo. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
