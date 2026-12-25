Ek weighbridge me `n` palde hain, number `1` se `n`, aur `n` rod. Har rod do alag paldon ko jodta hai, koi do rod ek hi jodi ko nahi jodte, aur rod ke raaste kisi bhi palde se kisi bhi palde tak pahunch sakte ho.

Palda `i` ka wazan theek `d[i]` kg badalna hai. Negative value matlab wo zyada bhaari hai. Tum sirf rod par kaam kar sakte ho: rod `j` ke liye ek poora number `x[j]` chuno. Wo us rod ke **dono** paldon me `x[j]` kg jodta hai (negative `x[j]` dono se baat nikaalta hai). Ek palde par saare rod ke badlav jud jaate hain, aur order se farak nahi padta.

**Work** saare rod par `|x[j]|` ka sum hai.

**Har palde ko theek `d[i]` se badlo, sabse kam work me.** Work aur uske baad `x[1], ..., x[n]` lautao. Agar ho hi nahi sakta to sirf `-1` lautao. Kai jawab sabse kam work wale hon to koi bhi ek chalega.

Function `fixPans(n, d, u, v)` likho (Python aur C me: `fix_pans`).
