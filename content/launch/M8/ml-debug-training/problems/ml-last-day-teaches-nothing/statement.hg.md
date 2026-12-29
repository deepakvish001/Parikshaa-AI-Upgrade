Har din ek step wale logistic regression training loop mein **bug dhoondho**.

Row $x$ ka score $z = x \cdot w$ hai aur "yes" ka chance $p = \frac{1}{1 + \exp(-z)}$; label $y$ 1 ya 0.

**`learn_by_day(days, w, lr)` ko** aise kaam karna chahiye. `days` `(X, y)` pairs ki list hai, har din ka ek, order mein; dinon mein rows ki ginti alag ho sakti hai. $m$ rows wale har din ke liye:

- Pichhle din ke chhode weights se scores nikaalo (pehle din: diya hua `w`).
- In weights par din ka loss note karo (natural log):

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right)$$

- Din ki apni rows aur scores se din ka step lo:

$$w \leftarrow w - lr \cdot \frac{1}{m} \sum_{i=1}^{m} (p_i - y_i) \, x_i$$

Final weights aur losses ki list return karo, har din ka ek. Inputs ko mat badalna.

`mean_loss(z, y)` aur `gradient(X, z, y)` $L$ aur $\frac{1}{m}$ wala sum dete hain. Dono sahi hain.

**Log kya dekhte hain.** Sirf ek din ke baad weights bilkul waise hi wapas aate hain jaise gaye the. Kai dinon mein losses girte hain, lekin doosre din se galat hain, aur aakhri din ke galat labels se final weights par koi farak nahi padta.

**Dhoondho kya galat hai aur `learn_by_day` theek karo.**
