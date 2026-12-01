Indore ke paas ek gaon me galiyan ek saaf grid banaati hain: kuch east se west chalti hain, baaki north se south, har poore number par ek gali. Ghar `i` chauraahe `(x[i], y[i])` par hai. Panchayat ek water tank kisi aise chauraahe `(X, Y)` par banayegi jiske coordinates poore numbers hon, gaon me kahin bhi, us chauraahe par bhi jahan ghar hai.

Har ghar ko tank tak apna pipe milta hai, aur pipes sirf galiyon ke saath chalte hain. To ghar `i` ka pipe `|x[i] − X| + |y[i] − Y|` metres lamba hai.

Sarpanch Meena ji kul milakar sabse kam pipe chahti hain. **Saare pipes ki sabse chhoti mumkin kul lambai print karo, aur un chauraahon `(X, Y)` ki ginti jahan tank wo sabse chhota total deta hai.**

Kai ghar ek hi chauraahe par ho sakte hain; har ek ko apna pipe chahiye.

Functions `kthSmallest(a, k)` aur `bestOnLine(a)` likho (Python aur C me: `kth_smallest`, `best_on_line`). `5 · 10^4` ghar tak ho sakte hain jinke coordinates `10^6` tak bade hain, isliye har ghar ko tank maan kar try karna bahut slow hai. Best chauraahon ki ginti `2^31` paar kar sakti hai: 64-bit integers lo.
