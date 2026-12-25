Film ki art team har prop ka ek card likhti hai. Prop ban jaaye to uska card **kabhi nahi badalta**. Par details jama karne wala helper, builder, baar baar use hota hai.

**Class `Prop` likho jiske andar static nested class `Builder` ho.**

- `new Prop.Builder(String name)` price `10` aur bina tags ke shuru hota hai.
- `builder.price(int p)` price set karta hai. `builder.tag(String t)` aakhir mein ek tag jodta hai. Dono builder khud return karte hain.
- `builder.build()` builder ke **abhi** ke name, price aur tags se ek naya `Prop` banata hai.
- `prop.withTag(String t)` ek **naya** prop banata hai: wahi name aur price, wahi tags aur uske baad `t`. Purana prop jaisa tha waisa rehta hai.
- `prop.card()` return karta hai `id:name:price:tags`. Tags add hone ke order mein `,` se jude hote hain; koi tag nahi to `-` likho.

Har naya prop, `build` se ho ya `withTag` se, agla `id` leta hai: `1, 2, 3, ...`. Builder koi id nahi leta. Input padhne aur print karne wala program likha hua hai.
