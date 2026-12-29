Radius $R$ ke circle par sabse oonchi aur sabse neechi height, aur sabse oonchi jagah ki disha nikaalo.

Beech wale point se zameen ki height hai

$$h(x, y) = p \cdot x^2 + q \cdot x y + r \cdot y^2$$

jahan $x$ east ki taraf metres hain aur $y$ north ki taraf. Negative height matlab beech wale point se neeche. Circle par

$$x = R \cos\theta, \quad y = R \sin\theta$$

jahan $\theta$ **degrees** me disha hai, east se north ki taraf gini hui.

**`around_the_peg(p, q, r, R)` likho.** Chaaron inputs same lambai `n` ke float arrays hain, har peg (beech wale point) ki ek entry.

**Lambai `n` ke teen arrays return karo:**

- circle par **sabse oonchi** height;
- circle par **sabse neechi** height;
- sabse oonchi jagah ki **disha**, `0` se `180` se pehle tak.

Aamne saamne ke points ki height same hoti hai, isliye is range me sabse oonchi jagah hamesha milti hai. Poore circle ki height ek ho to disha `0`; warna theek ek hi hoti hai.

Formula se karo: bahut saari dishayein try karna kaafi exact nahi. Aas paas ka program pegs padhta hai aur results print karta hai.
