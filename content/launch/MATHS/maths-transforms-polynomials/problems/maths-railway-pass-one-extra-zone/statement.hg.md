`m` zones hain, `0` se `m-1`, aur `n` trains. `zones[i]` ka bit `j` (value `2^j`) `1` hai jab train `i` zone `j` se guzarti hai; uska fare `fare[i]` hai. **Pass** zones ka koi bhi set hai, khaali bhi. Wo train ko tabhi **cover** karta hai jab train ka **zyada se zyada ek** zone pass me na ho. Pass ki **value** cover hone wali trains ke fares ka sum hai.

**`0` se `m` tak har `d` ke liye theek `d` zones wale passes me sabse badi value, aur `d` zones ke kitne passes wo value paate hain, batao.**

Function `bestPasses(m, zones, fare)` likho (Python aur C me: `best_passes`) jo har `d` ke liye best value aur passes ki ginti ka pair lautaye.
