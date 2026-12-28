Ek chhoti chip matrices ko sirf poore numbers se multiply karti hai. Real number -128 se 127 tak ke ek code mein store hota hai, aur jis code ka matlab 0 hai wo **zero point** hai. Isliye chip ko (code - zero point) wale products jodne chahiye. `A` mein `n` rows aur `k` columns hain, aur `B` mein `k` rows aur `m` columns:

$$\mathrm{acc}_{ij} = \mathrm{bias}_j + \sum_{p} (A_{ip} - z_a)(B_{pj} - z_b)$$

Chip ka tez hissa sirf codes ka seedha product $A \cdot B$ jaanta hai. Isliye sum ko hisson mein khola jaata hai, aur baaki sab do chhoti lists ban jaata hai:

$$\mathrm{acc}_{ij} = (A \cdot B)_{ij} + \mathrm{row}_i + \mathrm{col}_j$$

- $\mathrm{row}_i = -z_b \cdot \sum_p A_{ip}$ sirf `A` ki row `i` par depend karta hai;
- $\mathrm{col}_j$ mein **baaki sab** hai: $z_a$ wala hissa, dono zero points wala hissa, aur $\mathrm{bias}_j$. Ye `A` par depend nahi karta, isliye `A` ke aane se pehle hi nikala ja sakta hai.

Phir `acc` ko wapas code banaya jaata hai. Scale ek poora number `mult` hai jise $2^{\mathrm{shift}}$ se divide karte hain, aur `zo` jawab ka zero point hai:

$$Q_{ij} = \mathrm{zo} + \lfloor \frac{\mathrm{acc}_{ij} \cdot \mathrm{mult} + 2^{\mathrm{shift}-1}}{2^{\mathrm{shift}}} \rfloor$$

Yahan $\lfloor x \rfloor$ wo sabse bada poora number hai jo x se upar nahi hai, negative x ke liye bhi. Ant mein `Q` ki jo value -128 se neeche ho wo -128 ban jaati hai aur jo 127 se upar ho wo 127.

**`whole_product(A, B, za, zb, bias, mult, shift, zo)` likho.** Ye `row` (lambai `n`), `col` (lambai `m`) aur `Q` (`n` by `m`) return karta hai. `A` aur `B` `int8` arrays hain aur `bias` `int32` array; baaki values Python ints hain. Saare jawab bilkul exact hone chahiye. Inputs ko mat badalna.
