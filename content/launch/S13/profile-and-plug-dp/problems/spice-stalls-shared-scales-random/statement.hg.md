Kochi ke ek masala market me stalls ki jagahein `r` rows aur `c` columns me hain. Market ke din row `i`, column `j` ki jagah par trader `open[i][j]` percent chance se aata hai. Agar koi trader nahi aata, to jagah khaali rehti hai. Koi trader doosre ka chance nahi badalta.

Jin do traders ki jagahon ki ek side common hai, wo ek taraazu saath me use kar sakte hain. Tab wo ek **pair** banate hain. Ek trader zyada se zyada ek pair me ho sakta hai. Jab sab aa chuke hote hain, market ka clerk poora market dekhta hai aur **jitne zyada ho sakein utne pairs** banata hai.

**Pairs ki expected ginti nikaalo.** Ye value ek fraction `P / Q` hai. `P * Q^(-1)` ko `998244353` ke modulo me print karo, jahan `Q^(-1)` wo number hai jiska `Q` se product `1` remainder deta hai.

Function `expectedPairs(r, c, open)` likho (Python aur C me: `expected_pairs`) jo ye number lautaye.
