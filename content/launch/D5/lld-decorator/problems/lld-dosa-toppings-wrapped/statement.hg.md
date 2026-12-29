**`Dosa`, `Topping` aur `Family` classes likho**, taaki koi bhi dish doosri dish ke andar rakhi ja sake aur phir bhi apna price aur label bata sake.

`Dish` interface diya hua hai. Usme do methods hain: `price()` poore rupaye deta hai aur `label()` ek text deta hai.

- `Dosa(kind, cost)`: aisi dish jiske andar kuch nahi. Uska price `cost` hai aur label `kind`.
- `Topping(inside, word, cost)`: `inside` dish ke upar lipti dish. Uska price `inside` ka price plus `cost` hai. Uska label hai `inside` ka label, phir `+`, phir `word`: `plain+cheese`.
- `Family(inside)`: `inside` dish ka double size. Uska price `inside` ke poore price ka do guna hai, toppings samet. Uska label `family(` + `inside` ka label + `)` hai.

`Topping` aur `Family` khud bhi dish hain, isliye unhe phir lapeta ja sakta hai: `Family` ke upar rakhi topping double nahi hoti.

Lapetne se andar wali dish kabhi nahi badalti. Ek dish kai dishes ke andar ho sakti hai.

Tumhari classes ke aas paas ke program ke paas apni ek dish hai, `Special`. Uska price board par likha hai aur **tumhare lapetne ke baad bhi badal sakta hai**. `price()` hamesha usi waqt ka price bataye.
