Patton ke number `1` se `n` hain, shuru me sab **ek hi bundle** me: patta `1` sabse upar, phir `2`, neeche patta `n` tak. Commands patton ko **unke number se** bulate hain, jagah se nahi:

- `1 x`: bundle ko patte `x` ke theek upar se todo; `x` aur uske neeche ka sab alag bundle ban jaata hai. `x` pehle se upar ho to kuch nahi hota.
- `2 x y f`: `x` wala poora bundle `y` wale poore bundle ke **neeche** rakho. `f = 1` ho to pehle `x` wale bundle ko ulta karo. `x` aur `y` ek hi bundle me hon to kuch nahi hota (kuch ulta bhi nahi).
- `3 x`: patte `x` ki apne bundle me jagah batao, upar se ginkar (sabse upar `1`).
- `4 x y`: `x` aur `y` ke theek beech me kitne patte hain, ya `-1` agar wo alag bundles me hain.

**Kind `3` aur `4` ke har command ka jawab do.** Function `bundlePlaces(n, ops)` likho (Python aur C me: `bundle_places`) jo jawab kram se lautaye.
