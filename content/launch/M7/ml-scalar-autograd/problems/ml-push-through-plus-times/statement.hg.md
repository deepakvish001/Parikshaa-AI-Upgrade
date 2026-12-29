Chhote autograd engine mein `+` aur `*` unke backward pass ke saath jodo.

Har `Entry` mein `value` aur `slope` (ye entry badle to final result kitni tezi se badalta hai) hai. $r = a + b$ ya $r = a \cdot b$ lo, aur $r$ ka slope $s_r$ pata hai. Har parent ko uska hissa milta hai:

$$s_a^{\text{new}} = s_a + s_r \cdot \frac{\partial r}{\partial a}$$

$$s_b^{\text{new}} = s_b + s_r \cdot \frac{\partial r}{\partial b}$$

Yahan $\frac{\partial r}{\partial a}$ batata hai ki sirf $a$ badle to $r$ kitni tezi se badalta hai.

**Class `Entry` ke `__add__` aur `__mul__` poore karo.** Har ek naya `Entry` return kare jiska `value` sahi ho, `parents` `(self, other)` hon aur ek function `push` ho.

`push()` koi argument nahi leta. Wo result ka **us waqt** wala slope padhta hai aur hisse dono parents ke slopes mein **jodta** hai, pehle wala bacha rehta hai. Dono parents ek hi entry ho sakte hain, jaise `x * x`; tab use dono hisse milte hain.

Tumhari class ke aas paas ka program pehle saare results banata hai, phir unke slopes set karta hai, aur tabhi har `push` ek baar call karta hai.
