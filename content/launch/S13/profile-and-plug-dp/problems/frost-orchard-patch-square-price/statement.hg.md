**Trader ke dene wale kul paise ki expected value batao, modulo `998244353`.** Baag me pedon ki `r` rows aur `c` columns hain. Ped `(i, j)` `crates[i][j]` crate deta hai aur aaj raat `survive[i][j]` percent chance se bachta hai, baaki pedon se independent.

Side share karne wale zinda ped padosi hain; padosiyon se jude ped ek **patch**. `x` crate wala patch `x * x` rupaye deta hai.

Expected value fraction `P / Q` hai. `P * Q^(-1)` ko `998244353` modulo me print karo, jahan `Q^(-1)` wo number hai jiska `Q` se product `1` remainder de.

`expectedIncome(r, c, crates, survive)` likho (Python aur C me: `expected_income`) jo ye number lautaye.
