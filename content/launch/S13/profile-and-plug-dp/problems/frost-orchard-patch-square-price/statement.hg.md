Shopian ke ek seb ke baag me pedon ki `r` rows aur `c` columns hain. Row `i`, column `j` ka ped `crates[i][j]` crate seb deta hai. Aaj raat paala padega. Har ped ke bachne ka chance `survive[i][j]` percent hai, aur koi ped doosre ped ka chance nahi badalta.

Do zinda ped padosi hain agar unki ek side common hai (upar, neeche, left ya right). Aise padosiyon se jude zinda ped milkar ek **patch** banate hain. Trader har patch alag khareedta hai: jis patch me kul `x` crate hain, uske liye wo `x * x` rupaye deta hai.

**Trader kul jitna paisa dega, uski expected value nikaalo.** Ye value ek fraction `P / Q` hai. `P * Q^(-1)` ko `998244353` ke modulo me print karo, jahan `Q^(-1)` wo number hai jiska `Q` se product `1` remainder deta hai.

Function `expectedIncome(r, c, crates, survive)` likho (Python aur C me: `expected_income`) jo ye number lautaye.
