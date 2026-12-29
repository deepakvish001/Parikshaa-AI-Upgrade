**`myNew(Ctor, ...args)` likho** jo wahi kare jo `new Ctor(...args)` karta hai:

1. ek naya object banao jiska prototype `Ctor.prototype` ho;
2. `Ctor` ko us object ko `this` banakar aur saare `args` ke saath chalao;
3. `Ctor` object ya function return kare to wahi do; warna naya object do.

Kuch constructors kuch return karte hain: pehle se bana member card, ek function, ek array, ya saadhi value jaise number, string ya `null`. Constructors likhe hue hain; wo `new` ya `Reflect.construct` se chalne se mana karte hain.
