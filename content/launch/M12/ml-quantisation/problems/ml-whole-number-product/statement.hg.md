Int8 chip ki tarah sirf whole numbers se quantised matrices guna karo.

Real number -128 se 127 ke code me rakha jaata hai, aur 0 wala code **zero point** hai. `n` rows, `k` columns wale `A` aur `k` rows, `m` columns wale `B` ke liye:

$$\mathrm{acc}_{ij} = \mathrm{bias}_j + \sum_{p} (A_{ip} - z_a)(B_{pj} - z_b)$$

Chip ka tez hissa sirf codes ka raw product $A \cdot B$ jaanta hai, isliye sum hisson me khola jaata hai:

$$\mathrm{acc}_{ij} = (A \cdot B)_{ij} + \mathrm{row}_i + \mathrm{col}_j$$

- $\mathrm{row}_i = -z_b \cdot \sum_p A_{ip}$ sirf `A` ki row `i` par nirbhar;
- $\mathrm{col}_j$ me **baaki sab**: $z_a$ wala hissa, dono zero points wala hissa, aur $\mathrm{bias}_j$. Ye `A` par nirbhar nahi, to `A` aane se pehle nikal sakta hai.

Phir `acc` ko code me wapas laate hain. Scale whole number `mult` bhaag $2^{\mathrm{shift}}$ hai, aur `zo` answer ka zero point:

$$Q_{ij} = \mathrm{zo} + \lfloor \frac{\mathrm{acc}_{ij} \cdot \mathrm{mult} + 2^{\mathrm{shift}-1}}{2^{\mathrm{shift}}} \rfloor$$

Yahan $\lfloor x \rfloor$ x se zyada na hone wala sabse bada whole number hai, negative x ke liye bhi. Ant me -128 se neeche ki `Q` value -128 aur 127 se upar wali 127 banti hai.

**`whole_product(A, B, za, zb, bias, mult, shift, zo)` likho.** `row` (length `n`), `col` (length `m`) aur `Q` (`n` by `m`) return karo. `A`, `B` `int8` arrays aur `bias` `int32` array hain; baaki Python ints. Saare answers exact hon. Inputs ko mat badalna.
