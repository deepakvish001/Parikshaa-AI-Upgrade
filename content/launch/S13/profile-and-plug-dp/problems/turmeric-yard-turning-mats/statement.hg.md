**Layouts ke saare ordered pairs par `cost(A, B)` ka sum batao, modulo `998244353`.** `r` rows aur `c` columns ka aangan chataiyon se dhaka hai. Har chatai side share karne wale do cells dhakti hai, har cell theek ek baar, koi chatai bahar nahi. Aisa dhakna **layout** hai.

**Turn**: 2 × 2 block bharne wali do chataiyan ghumao: do khadi se do leti, ya ulta. Price sirf block ke beech wale point par depend karta hai: rows `i`, `i + 1` aur columns `j`, `j + 1` ke beech ye `price[i][j]` hai.

`cost(A, B)`, `A` ko `B` banane wale turns ka sabse chhota kul price hai. Ye hamesha mumkin hai, aur `cost(A, A) = 0`. `(A, B)` aur `(B, A)` dono gine jaate hain.

`turningCost(r, c, price)` likho (Python aur C me: `turning_cost`) jo ye sum lautaye.
