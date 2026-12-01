Pune ke ek school ke Ganit Mela me, Ms. Iyer "Hit the Number" naam ka stall chalaati hain. Har card par digits ki ek line `s` aur ek target `T` hai. Do padosi digits ke beech tum `+` likh sakte ho, `-` likh sakte ho, ya kuch nahi likh sakte. Kuch na likhne se digits judkar ek bada number ban jaate hain. Jaise, `105` ban sakta hai `10-5`, `1+0+5` ya `105`.

Digits apne kram me rehte hain. Pehle digit se pehle koi sign nahi hai, to pehla number kabhi negative nahi hota. Koi number `0` se shuru nahi ho sakta jab tak wo sirf `0` na ho: `1+0+5` theek hai, par `1+05` allowed nahi.

**Har card ke liye, har wo expression print karo jiski value `T` hai, aur phir ye ki kitne hain.**

Expressions ko is tay kram me print karo. Gaps ko baayen se daayen dekho. Har gap par choices ka kram hai **kuch nahi, phir `+`, phir `-`**. Ek expression doosre se pehle aata hai agar, pehle gap par jahan dono alag hain, usme pehle wali choice ho. (To `10-5` `1+0+5` se pehle aata hai, kyunki pehle gap par "kuch nahi" `+` se pehle aata hai.)

Agar koi expression kaam nahi karta, to us card ke liye sirf `0` print karo.

Ise ek recursive function `build(i, done, last, ...)` se likho. Ye digit `i` se pehle wala gap tay karta hai:

- `done` un numbers ka sum hai jo poore ho chuke hain;
- `last` wo number hai jo abhi likha ja raha hai, **apne sign ke saath** (`1-23` me `1-2` padhne ke baad, `last` `-2` hai);
- kuch na likhne se `last` ek digit lamba hota hai; `+` ya `-` `last` ko `done` me jodta hai aur naya number shuru karta hai.

Jab koi branch `T` tak pahunch hi na sake, to use jaldi rok do (editorial ek surakshit test dikhata hai). `findExpressions(s, T)` likho (Python aur C me: `find_expressions`) jo search shuru karta hai aur expressions ko kram me lautata hai.
