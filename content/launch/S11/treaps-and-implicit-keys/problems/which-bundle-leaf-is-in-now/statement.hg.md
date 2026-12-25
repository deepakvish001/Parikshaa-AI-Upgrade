Conservation room apne palm leaves ko `1` se `n` tak number deta hai. Subah wo sab **ek hi bundle** me hain: patta `1` sabse upar, phir `2`, aur aise hi neeche patta `n` tak. Din me bundles khulte aur dobara bandhte hain. Har command patton ko **unke number se** bulata hai, jagah se nahi:

- `1 x`: bundle ko patte `x` ke theek upar se kholo. Patta `x` aur uske neeche ka sab kuch alag bundle ban jaata hai. Agar `x` pehle se upar hai to kuch nahi hota.
- `2 x y f`: `x` wala poora bundle `y` wale poore bundle ke **neeche** rakho. Agar `f = 1` hai, to pehle `x` wale bundle ko ulta karo, yaani uska sabse neeche wala patta upar aa jaata hai. Agar `x` aur `y` ek hi bundle me hain, to kuch bhi nahi hota (kuch ulta bhi nahi).
- `3 x`: patte `x` ki apne bundle me jagah batao, upar se ginkar (sabse upar wale ki jagah `1`).
- `4 x y`: patton `x` aur `y` ke theek beech me kitne patte hain, ya `-1` agar wo alag bundles me hain.

**Kind `3` aur `4` ke har command ka jawab do.** Function `bundlePlaces(n, ops)` likho (Python aur C me: `bundle_places`) jo jawab kram se lautaye.
