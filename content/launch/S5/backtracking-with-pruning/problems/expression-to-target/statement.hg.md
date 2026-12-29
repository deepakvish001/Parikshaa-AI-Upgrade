`s` ke digits ke beech `+`, `-` ya kuch nahi lagane ke wo saare tareeke list karo jinki value `T` ho.

Kuch na likhne se digits ek number ban jaate hain: `105` se `10-5`, `1+0+5` ya `105` ban sakta hai. Digits apne order me rehte hain. Pehle digit se pehle koi sign nahi. Number `0` se shuru nahi ho sakta jab tak wo sirf `0` na ho: `1+0+5` theek hai, `1+05` nahi.

**Har card ke liye `T` value wala har expression print karo, phir unki ginti.**

Order: gaps ko left se right compare karo; har gap par choices ka rank **kuch nahi, phir `+`, phir `-`** hai. Pehle alag gap par pehle choice wala expression pehle aata hai. To `10-5`, `1+0+5` se pehle hai.

Koi na chale to us card ke liye sirf `0` print karo.

Recursive function `build(i, done, last, ...)` likho, jo digit `i` se pehle wala gap tay kare:

- `done` khatam ho chuke numbers ka jod hai;
- `last` abhi likha ja raha number hai, **sign ke saath** (`1-23` me `1-2` padhne ke baad `last` `-2` hai);
- kuch na likhne se `last` ek digit lamba hota hai; `+` ya `-` `last` ko `done` me jodkar naya number shuru karta hai.

Jab branch `T` tak nahi pahunch sakti to jaldi ruk jao (safe test editorial me hai). `findExpressions(s, T)` likho (Python aur C me: `find_expressions`) jo search shuru kare aur expressions order me lautaye.
