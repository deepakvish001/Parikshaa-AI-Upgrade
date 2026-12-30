**Ek class `Limit` likho jo har shop ko sliding window me mandi ki price service se ek limit tak hi poochne de, aur har shop ke sirf 2 counts yaad rakhe (aur ye ki wo kis window ke hain).**

Program ek `Limit(limit, window)` banata hai. `now` poore seconds me samay hai; wo kabhi peeche nahi jaata. Samay `window` seconds ki fixed windows me banta hua hai: pehli 0 par shuru hoti hai, agli `window` par, aur aise hi aage. Window ka pehla second usi window me gina jaata hai, agli window ka pehla second isme nahi.

Samay `now` par ek shop ke liye:

- `cur`: jis fixed window me `now` aata hai, usme is shop ki ab tak kitni requests serve hui.
- `prev` us se **theek pehle** wali fixed window me serve hui uski requests ki ginti hai: koi na ho to 0, chahe purani windows kitni bhi busy rahi hon.
- `gone` abhi ki window ke shuru se `now` tak ke seconds hain, 0 se `window - 1` tak.
- **Estimate** hai `prev * (window - gone) / window + cur`.

Methods ye hain:

- `ask(shop, now)`: estimate plus 1 agar `limit` se zyada na ho, to request serve karo, use gino aur `True` lautao. Warna `False` lautao; mana ki gayi request gini nahi jaati.
- `left(shop, now)`: lautao ki isi second par is shop ki lagataar kitni requests aur serve ho sakti hain, koi nahi to 0. Ye kuch nahi badalta.

**Comparison exact hai.** Estimate 2.1 jaisa fraction ho sakta hai; use round mat karo aur float mat lo. Dono taraf ko `window` se multiply karo aur poore numbers ko compare karo.

**Java, C++ aur JavaScript me.**

- `ask` `true` ya `false` lautata hai. Naam teeno languages me wahi hain.
- JavaScript: `/` decimal point ke baad ka hissa nahi hatata, kyunki har number float hai. 2^53 tak ke whole numbers exact hain.
