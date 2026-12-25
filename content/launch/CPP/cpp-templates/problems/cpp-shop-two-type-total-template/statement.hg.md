Dukaan bill ki do entries jodti hai. Dono entries ke type alag ho sakte hain: poore rupaye aur paise wale rupaye, ya label ke do tukde. Kabhi answer ka type entries se tay hota hai, aur kabhi dukaandaar khud chunta hai.

**Do function templates likho.**
- `total(a, b)` `a + b` return karta hai. `a` aur `b` ke type alag ho sakte hain, aur result ka type wahi rahe jo C++ mein `a + b` ka hota hai.
- `totalAs<R>(a, b)` type `R` ki value return karta hai. **Pehle `a` ko `R` banao aur `b` ko `R` banao, phir dono ko jodo.**

Aas paas ka program likha hua hai. Wo har result ko uske type ke saath print karta hai (`int`, `long`, `double` ya `text`), isliye galat type ka result galat jawab hai. `double` ko poora number banane par point ke baad ka hissa hat jaata hai: `2.75` se `2` aur `-2.75` se `-2`.
