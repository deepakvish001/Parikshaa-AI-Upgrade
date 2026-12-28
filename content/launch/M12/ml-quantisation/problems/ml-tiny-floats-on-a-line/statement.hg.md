Ek chhote float mein 1 sign bit hota hai, phir `E` exponent bits, phir `M` fraction bits. Poore numbers ki tarah padhein to ye teen hisse `s`, `e` aur `f` hain. $\mathrm{bias} = 2^{E-1} - 1$ ke saath number ka size (bina sign ki value) ye hai

- $e \ge 1$ ke liye: $(1 + \frac{f}{2^M}) \cdot 2^{e - \mathrm{bias}}$
- $e = 0$ ke liye: $\frac{f}{2^M} \cdot 2^{1 - \mathrm{bias}}$

aur `s` 1 ho to number negative hai. Doosri line 0 aur sabse chhote numbers deti hai, barabar doori par. Is format mein **na infinity hai, na "not a number"**: sabse bada `e` bhi aam numbers hi rakhta hai.

Number ka **code** uske saare bits hain, ek poore number ki tarah padhe hue:

$$\mathrm{code} = s \cdot 2^{E+M} + e \cdot 2^M + f$$

Tumhe aam numbers `x` milte hain, aur har ek ko format ke **sabse paas wale** number ki tarah store karna hai:

- agar do number barabar paas hon, to wo lo jiska code even hai;
- jo size format ke sabse bade number se upar ho, wo wahi sabse bada number ban jaata hai, `x` ke sign ke saath;
- sign bit tabhi 1 hai jab `x < 0`, chahe store hua number 0 hi ho.

**`to_tiny(x, E, M)` likho.** `x` 1-D float array hai. Utni hi lambai ke do arrays return karo: store hue numbers aur unke codes, poore numbers mein. `x` ko mat badalna.
