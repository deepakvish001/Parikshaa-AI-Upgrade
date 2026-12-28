Ek chhoti chip matrices ko sirf poore numbers se multiply karti hai. Real number -128 se 127 tak ke ek code mein store hota hai, aur jis code ka matlab 0 hai wo **zero point** hai. Isliye chip ko (code - zero point) wale products jodne chahiye. `A` mein `n` rows aur `k` columns hain, aur `B` mein `k` rows aur `m` columns:

$$acc_{ij} = bias_j + \sum_{p} (A_{ip} - z_a)(B_{pj} - z_b)$$

Chip ka tez hissa sirf codes ka seedha product $A \cdot B$ jaanta hai. Isliye sum ko hisson mein khola jaata hai, aur baaki sab do chhoti lists ban jaata hai:

$$acc_{ij} = (A \cdot B)_{ij} + row_i + col_j$$

- $row_i = -z_b \cdot \sum_p A_{ip}$ sirf `A` ki row `i` par depend karta hai;
- $col_j$ mein **baaki sab** hai: $z_a$ wala hissa, dono zero points wala hissa, aur $bias_j$. Ye `A` par depend nahi karta, isliye `A` ke aane se pehle hi nikala ja sakta hai.

Phir `acc` ko wapas code banaya jaata hai. Scale ek poora number `mult` hai jise $2^{shift}$ se divide karte hain, aur `zo` jawab ka zero point hai:

$$Q_{ij} = zo + \lfloor \frac{acc_{ij} \cdot mult + 2^{shift-1}}{2^{shift}} \rfloor$$

Yahan $\lfloor x \rfloor$ wo sabse bada poora number hai jo x se upar nahi hai, negative x ke liye bhi. Ant mein `Q` ki jo value -128 se neeche ho wo -128 ban jaati hai aur jo 127 se upar ho wo 127.

**`whole_product(A, B, za, zb, bias, mult, shift, zo)` likho.** Ye `row` (lambai `n`), `col` (lambai `m`) aur `Q` (`n` by `m`) return karta hai. `A` aur `B` `int8` arrays hain aur `bias` `int32` array; baaki values Python ints hain. Saare jawab bilkul exact hone chahiye. Inputs ko mat badalna.
