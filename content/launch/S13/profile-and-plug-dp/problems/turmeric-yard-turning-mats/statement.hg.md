Haldi `r` rows aur `c` columns wale chaukor cells ke aangan me sookhti hai. Aangan chataiyon se dhaka hai. Har chatai do aise cells dhakti hai jinki ek side common hai, har cell par theek ek chatai hoti hai, aur koi chatai aangan ke bahar nahi jaati. Aise dhakne ko **layout** kehte hain.

Layout badalne ka ek hi tareeka hai. Do chataiyan lo jo saath-saath hain aur milkar 2 × 2 block bharti hain, aur is jodi ko ghumao: do khadi chataiyan do leti chataiyan ban jaati hain, ya do leti chataiyan do khadi. Ye ek **turn** hai. Turn ka price sirf block ke beech wale point par depend karta hai: rows `i` aur `i + 1` ke beech aur columns `j` aur `j + 1` ke beech wale point par ye `price[i][j]` hai.

Do layouts `A` aur `B` ke liye `cost(A, B)` un turns ka sabse chhota total price hai jo `A` ko `B` bana dete hain. Ye pata hai ki aisa hamesha ho sakta hai, aur `cost(A, A) = 0` hai.

**Layouts ke saare ordered pairs par `cost(A, B)` ka sum batao, modulo `998244353`.** Pairs `(A, B)` aur `(B, A)` dono gine jaate hain.

Function `turningCost(r, c, price)` likho (Python aur C me: `turning_cost`) jo ye sum lautaye.
