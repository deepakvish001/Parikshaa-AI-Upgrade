Galat type kiye codes saaf karke film set ke wo props dhoondho jo abhi bahar hain.

Prop ka **standard code**: department capital letters me, `-`, aur number **4 digits** me: `CAM-0007`. Typed codes me small letters, gayab leading zeros, aur code ke aage-peeche aur `-` ke aas paas spaces ho sakte hain. To `  cam - 7 ` wahi code hai.

`issued` me diye gaye aur `returned` me wapas aaye codes hain, har piece ki ek entry. Ek code ke kai pieces ho sakte hain. Code **abhi bahar** utni baar hai jitni baar issue hua minus jitni baar return hua. Ye zero ya kam ho to wo bahar nahi.

**`still_out(issued, returned)` likho.** Use typed codes ki do lists milti hain aur wo bahar pade codes ke **pairs ki list return karta hai**, `(standard code, pieces out)`, standard code ke text order me sorted.

Function ke aas paas ka program cases padhta hai aur answer print karta hai.
