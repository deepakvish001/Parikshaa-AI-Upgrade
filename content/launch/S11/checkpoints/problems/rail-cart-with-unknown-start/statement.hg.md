Vault engineers ek seedhi rail par inspection cart chalate hain. Uski positions `0` se `W` tak ke numbers hain. Control tape par `n` commands hain. Command `d` cart ko `d` se sarkata hai (positive ho to right, negative ho to left). Rail ke dono siron par buffers hain: **agar move `0` ya `W` ke paar jaata, to cart wahin ruk jaati hai**, aur agla command usi sire se shuru hota hai.

Kisi ne note nahi kiya ki cart kahan khadi hai. Wo `0` se `W` tak kisi bhi whole number position par ho sakti hai.

Tape ka ek block matlab commands `l, l+1, ..., r`, isi order me. Block ko **settled** kaho agar use chalane ke baad cart ek hi position par ho, chahe wo kahin se bhi chali ho.

**Settled blocks gino.**

Function `countSettled(n, W, d)` likho (Python aur C me: `count_settled`).
