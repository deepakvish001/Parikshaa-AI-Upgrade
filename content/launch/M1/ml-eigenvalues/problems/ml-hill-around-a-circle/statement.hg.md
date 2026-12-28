Ek map banane wala zameen mein ek khoonti gaadta hai. Khoonti ke paas zameen ki oonchai, khoonti se naapi hui, ye hai:

$$h(x, y) = p \cdot x^2 + q \cdot x y + r \cdot y^2$$

jahan $x$ east ki taraf ke metre hain aur $y$ north ki taraf ke. Negative oonchai khoonti se neeche hai. Wo $R$ length ki rassi khoonti se baandhta hai aur rassi ke sire par poora circle chalta hai:

$$x = R \cos\theta, \quad y = R \sin\theta$$

Yahan $\theta$ (bolo "theta") uski direction hai, **degrees** mein, east se north ki taraf gini hui.

**`around_the_peg(p, q, r, R)` likho.** Charon inputs ek hi length `n` ke float arrays hain, har khoonti ki ek entry. Length `n` ke teen arrays return karo:

- circle par **sabse zyada** oonchai;
- circle par **sabse kam** oonchai;
- sabse oonchi jagah ki **direction**, `0` se shuru, `180` se kam.

Circle ke aamne saamne ke points ki oonchai barabar hoti hai, isliye is range mein ek sabse oonchi jagah hamesha hai. Agar poore circle ki oonchai ek hi ho, to direction `0` hai; warna theek ek hi hai.

Ise formula se karo. Bahut saari directions aazmaana kaafi exact nahi hai.

Function ke aas paas ka program khoontiyan padhta hai aur result print karta hai.
