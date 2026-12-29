Control tape ke settled blocks gino.

- Cart seedhi rail par chalti hai jiski positions `0` se `W` tak hain. Wo `0` se `W` tak kisi bhi whole number position se shuru ho sakti hai.
- Tape par `n` commands hain. Command `d` cart ko `d` se sarkata hai (positive right, negative left).
- **Agar move `0` ya `W` ke paar jaata, to cart wahin ruk jaati hai**, aur agla command usi sire se shuru hota hai.
- Block commands `l, l+1, ..., r` hain, isi order me.
- Block **settled** hai agar use chalane ke baad cart ek hi position par ho, chahe wo kahin se bhi chali ho.

Function `countSettled(n, W, d)` likho (Python aur C me: `count_settled`). **Settled blocks ki ginti return karo.**
