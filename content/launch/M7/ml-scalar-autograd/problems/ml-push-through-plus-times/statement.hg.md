Pottery class mein din ki kamai bahut saare chhote jod aur guna se banti hai. Teacher poochhti hai: agar ye ek number thoda bada hota, to kamai kitni badalti? Is rate ko number ka **slope** kehte hain, aur ye ant se shuru ki taraf nikalta hai.

Har `Entry` ki ek `value` hai aur ek `slope` (is entry ke badalne par aakhri result kitni tezi se badalta hai). Lo $r = a + b$ ya $r = a \cdot b$, aur maano $r$ ka slope $s_r$ pata hai. Tab har parent ko uska hissa milta hai:

$$s_a^{\text{new}} = s_a + s_r \cdot \frac{\partial r}{\partial a}$$

$$s_b^{\text{new}} = s_b + s_r \cdot \frac{\partial r}{\partial b}$$

Yahan $\frac{\partial r}{\partial a}$ batata hai ki sirf $a$ badle to $r$ kitni tezi se badalta hai.

**Class `Entry` ke `__add__` aur `__mul__` poore karo.** Dono ek nayi `Entry` return karte hain jisme sahi `value`, `parents` `(self, other)` aur ek function `push` ho. `push()` koi argument nahi leta. Jab use bulaya jaata hai, wo result ka **us waqt ka** slope padhta hai aur dono parents ke slopes mein hisse **jodta** hai. Un slopes mein jo pehle se tha, wo bana rehta hai. Dono parents ek hi entry ho sakte hain, jaise `x * x` mein; tab use dono hisse milte hain.

Class ke aas paas ka program pehle saare results banata hai, phir unke slopes rakhta hai, aur uske baad hi har `push` ko ek baar bulata hai.
