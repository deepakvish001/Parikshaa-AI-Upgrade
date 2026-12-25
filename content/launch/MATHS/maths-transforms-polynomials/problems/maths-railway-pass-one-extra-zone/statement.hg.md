Railway me `m` zones hain, `0` se `m-1` tak, aur `n` trains. Train `i` jin zones se guzarti hai wo number `zones[i]` batata hai: bit `j` (jiski value `2^j` hai) `1` hota hai jab train zone `j` se guzarti hai. Uska fare `fare[i]` hai.

**Pass** zones ka koi bhi set hai, khaali set bhi. Pass kisi train ko tabhi **cover** karta hai jab train ka **zyada se zyada ek** zone pass me na ho. Pass ki **value** un saari trains ke fares ka sum hai jinhe wo cover karta hai.

**Har `d` ke liye, `0` se `m` tak, theek `d` zones wale passes me sabse badi value batao, aur `d` zones ke kitne passes wo value paate hain.**

Function `bestPasses(m, zones, fare)` likho (Python aur C me: `best_passes`) jo har `d` ke liye best value aur passes ki ginti ka pair lautaye.
