Ek lab andaza lagati hai ki train late pahunchegi ya nahi. Har shaam model us din ki trains se seekhta hai, din mein ek step. Ek junior engineer ne loop likha hai, aur tum uska review kar rahe ho.

Row $x$ ka score $z = x \cdot w$ hai, jahan $w$ mein har feature ka ek weight hai, aur late hone ka chance $p = \frac{1}{1 + \exp(-z)}$ hai. Label $y$ late ke liye 1 hai aur time par ke liye 0. `learn_by_day(days, w, lr)` ko ye **karna chahiye**. `days` jodon `(X, y)` ki list hai, kram mein har din ka ek; alag dinon mein trains ki ginti alag ho sakti hai. Har din ke liye, jisme $m$ trains hain:

- Pichhle din ke chhode hue weights se scores nikalo (pehle din ke liye, diya hua `w`).
- Inhi weights par din ka loss likho, uski trains par mean (natural log):

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right)$$

- Din ka step din ki apni rows aur scores se lo, jahan $lr$ learning rate hai:

$$w \leftarrow w - lr \cdot \frac{1}{m} \sum_{i=1}^{m} (p_i - y_i) \, x_i$$

Aakhri weights aur losses ki list return karo, har din ka ek loss. Inputs ko mat badalna.

Program mein `mean_loss(z, y)` aur `gradient(X, z, y)` se $L$ aur $\frac{1}{m}$ wala sum milta hai. Dono sahi hain.

**Logon ko kya dikhta hai.** Sirf ek din ke baad weights bilkul waise hi wapas aate hain jaise gaye the. Kai dinon par losses girte hain aur plot theek lagta hai, par doosre din se losses mein farq hai, aur aakhri din ke galat labels se aakhri weights par koi asar nahi padta.

Program chalta hai. **Galti dhoondo aur `learn_by_day` ko theek karo.**
