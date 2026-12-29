Aam numbers `x` ko ek tiny float format ke **sabse paas wale** number ke roop me rakho.

Tiny float me 1 sign bit, phir `E` exponent bits, phir `M` fraction bits hain. Whole numbers ki tarah padhne par ye `s`, `e` aur `f` hain. $\mathrm{bias} = 2^{E-1} - 1$ ke saath number ka size hai

- $e \ge 1$ ke liye: $(1 + \frac{f}{2^M}) \cdot 2^{e - \mathrm{bias}}$
- $e = 0$ ke liye: $\frac{f}{2^M} \cdot 2^{1 - \mathrm{bias}}$

aur `s` 1 ho to negative. Doosri line 0 aur sabse chhote numbers deti hai, barabar doori par. Is format me **na infinity hai, na "not a number"**: sabse bada `e` bhi aam numbers rakhta hai.

Number ka **code** uske saare bits ek whole number ki tarah padhe hue hai:

$$\mathrm{code} = s \cdot 2^{E+M} + e \cdot 2^M + f$$

Store karne ke rules:

- format ke do numbers barabar paas hon to even code wala lo;
- format ke sabse bade number se upar ka size wo sabse bada number banta hai, `x` ke sign ke saath;
- sign bit theek tab 1 hai jab `x < 0`, chahe rakha number 0 ho.

**`to_tiny(x, E, M)` likho.** `x` 1-D float array hai. Same length ke do arrays return karo: rakhe numbers aur unke codes, whole numbers me. `x` ko mat badalna.
