Comparator bas ek function hai, aksar 1 ya 2 lines ka jo 1 jagah use hota hai. **Lambda** se tum function wahin likh dete ho jahan use pass karte ho.

**C++ lambda.** Shakal hai `[capture](parameters) { body }`:

- `[](int a, int b) { return a > b; }` 2 ints leta hai aur `true` deta hai jab `a` ko `b` se **pehle** aana ho. Yahan iska matlab descending hai.
- **Capture list** `[...]` batati hai ki body bahar ke kaun se variables use kar sakti hai. `[]` koi nahi. `[t]` `t` ko lambda me copy karta hai. `[&]` bahar ka har variable **reference se** use karta hai, bina copy; `main` ke andar yahi aam chunaav hai, jaise `score[i]` se indices sort karte waqt.

`sort` ek template hai, isliye lambda seedhe sorting code me ban jaata hai: iska kharch saade `<` se zyada nahi.

**Java lambda.** Shakal hai `(a, b) -> expression`, ya `(a, b) -> { statements; return x; }`. Ye `Comparator<T>` interface ka 1 method bharta hai: `compare(a, b)` ek `int` deta hai, **negative** agar `a` pehle aaye, barabari par **0**, **positive** agar `b` pehle aaye. 2 alag niyam dhyaan do:

| | C++ comparator | Java comparator |
|---|---|---|
| Kya deta hai | `bool` | `int` |
| Matlab | `true` agar a, b se pehle jaaye | negative, 0 ya positive |
| Barabari | dono taraf `false` | 0 |
| Bahar ke variables | `[...]` me naam se | seedhe use, agar effectively final hon |

"Effectively final" ka matlab hai ki local variable set hone ke baad kabhi nahi badalta. Baad me badla to lambda compile nahi hota. Array se `score[i]` padhna theek hai.

Java numbers ke liye `Integer.compare(a, b)` ya `Long.compare(a, b)` se tulna karo, kabhi `a - b` se nahi (jaal wala section dekho).

**Hal kiya udaharan 2: 3 lambdas.** Numbers absolute value se sort hote hain, phir `[target]` ke saath `target = 10` se doori ke hisaab se, aur aakhir me indices 0 se 4 `score[i]` se, sabse zyada pehle, `[&]` ke saath. Java ko sabhi 3 ke liye `Integer[]` chahiye, kyunki comparator sirf objects par kaam karta hai.
