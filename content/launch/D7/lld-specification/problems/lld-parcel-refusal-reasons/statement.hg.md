**Parcel counter ke liye chaar rules likho jo batayein ki parcel kyun mana hua: `AtMost`, `Every`, `OneOf` aur `Not`.**

`Parcel` diya hua hai. Uska `get(field)` `weight`, `length` ya `value` ka number deta hai. `Rule` interface bhi diya hua hai. Usme ek method hai, `reasons(parcel)`, jo words ki list deta hai. **Khaali list ka matlab hai ki rule ne parcel le liya.**

- `AtMost(field, limit, reason)` tab leta hai jab field `limit` ya kam ho. Warna sirf `reason` deta hai.
- `Every(rules)` tab leta hai jab uske saare rules le lein. Warna apne saare rules ki reasons deta hai, rules ke kram mein. Pehle inkaar par nahi rukta. Jo word ek se zyada baar aaye, wo sirf apni pehli jagah par rehta hai.
- `OneOf(rules)` tab leta hai jab uska kam se kam ek rule le le. Jab saare mana karein, to unki reasons `Every` ki tarah hi deta hai.
- `Not(rule, reason)` tab leta hai jab `rule` mana kare. Jab `rule` le le, to sirf `reason` deta hai.

Koi bhi rule doosre ka hissa ban sakta hai, juda hua rule bhi.

Program ka apna ek rule hai, `Notice`: ek board jis par words lage hain. Jab tak board par word hai wo mana karta hai, aur **apni hi list** deta hai, yaani board khud. Hisse ne jo list di hai use tumhare rules na badlein.

Ulti taraf, jo list tum dete ho wo program ki hai, aur print karke wo use khaali kar deta hai. Isliye har baar nayi list do.
