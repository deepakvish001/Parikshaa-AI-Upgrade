Ek toy factory mein bahut saare maker functions hain. Badi machine, yaani keyword `new`, kharab hai, isliye workers ko apni machine chahiye.

**`construct(F, ...args)` likho.** Isko wahi dena hai jo `new F(...args)` deta:

1. Ek naya object banao jiska prototype `F.prototype` ho. Agar `F.prototype` object nahi hai, to `Object.prototype` lo.
2. `F` ko us object ko `this` banakar aur saare `args` ke saath chalao.
3. Agar `F` ne object ya function return kiya, to wahi do. Warna (kuch nahi, number, string, `null`) naya object do.

`new` ya `Reflect.construct` mat use karo: asli `new` se call hone par har maker `hand` ki jagah `machine` likhta hai.

Makers aur printing likhe hue hain. Har order ke liye program print karta hai result ka type, uska prototype kidhar hai (`maker`, `plain` ya `function`), tag, total, `hand` ya `machine`, us order ka number jisne yehi result pehli baar diya, aur label ya `-`.
