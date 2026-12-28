Ek clinic `n` patients ka ilaaj karti hai aur unmein se `k` ek hafte mein theek ho jaate hain. Dikha hua share $\hat{p} = k / n$ hai. Doctor ko asli share $p$ ki range chahiye, diye gaye width number `z` ke liye (aam 95 percent ke liye 1.96).

**Plain range** dikhe hue share ko hi error formula mein daalti hai aur result ko 0 aur 1 ke beech kaat deti hai:

$$\hat{p} \pm z \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

3 mein se 3 theek hon to ye kehti hai "1 se 1 tak", jaise doctor ko pakka pata ho. **Honest range** har possible $p$ se uski apni error poochti hai. Isme 0 se 1 tak ka har wo $p$ hai jiske liye

$$|\hat{p} - p| \le z \sqrt{\frac{p(1 - p)}{n}}$$

Aise $p$ hamesha ek hi judi hui range banate hain.

**`two_ranges(k, n, z)` likho.** `k` aur `n` barabar length ke 1-D integer arrays hain, har clinic ki ek entry; `z` sabke liye ek number hai. Usi length ke chaar float arrays return karo: plain range ke neeche aur upar ke sire, phir honest range ke neeche aur upar ke sire. Jahan `n` 0 hai wahan kuch pata nahi: dono ranges 0 se 1 hain. Inputs ko mat badalna.
