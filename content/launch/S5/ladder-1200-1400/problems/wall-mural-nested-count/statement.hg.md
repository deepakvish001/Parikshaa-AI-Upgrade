Republic Day ke liye Pune ke ek school ke students lambi safed compound wall par murals banaate hain. Wall par metres ke nishaan `0` se `10^6` tak hain. `n` classes me se har class ko wall ka ek hissa mila: mural `i` wall ko **metre `l[i]` se metre `r[i]` tak** dhakta hai. Murals overlap kar sakte hain, kyunki classes paper sheets par paint karti hain jo baad me side by side pin hoti hain.

Art teacher Kulkarni ma'am jaanna chahti hain ki kaun se murals itne bade hain ki baaki ko apne andar rakh sakein. Mural `j` mural `i` ke **andar** hai jab `l[i] ≤ l[j]` aur `r[j] ≤ r[i]`. Ek end share karna allowed hai: `2` se `4` wala mural `2` se `6` wale mural ke andar hai.

**Har mural ke liye print karo ki kitne doosre murals uske andar hain.**

Kisi bhi do murals ka pair `l r` same nahi hai. Koi mural khud ke andar nahi gina jaata, to jis mural ke andar kuch nahi hai use `0` milta hai.

Function `countInside(l, r)` (Python aur C me: `count_inside`) likho jo har mural ki ginti input ke order me lautaye. `5 · 10^4` murals tak ho sakte hain, isliye har pair check karna bahut slow hai.
