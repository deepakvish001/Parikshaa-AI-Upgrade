Do function templates likho jo dukaan ke bill ki do entries jodein, jinke types alag ho sakte hain.

- `total(a, b)` `a + b` lautata hai. `a` aur `b` alag types ke ho sakte hain, aur result ka type wahi rahe jo C++ mein `a + b` ka hota hai.
- `totalAs<R>(a, b)` type `R` ki value lautata hai. **Pehle `a` ko `R` aur `b` ko `R` banao, phir jodo.**

Program har result uske type (`int`, `long`, `double` ya `text`) ke saath print karta hai, to galat type galat answer hai. `double` ko whole number banane par point ke baad wala hissa gir jaata hai: `2.75` se `2` aur `-2.75` se `-2`.
