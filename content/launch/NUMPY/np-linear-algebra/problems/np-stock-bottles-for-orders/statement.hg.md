`n` salts ki `n` stock bottles hain: `A[i][j]` bottle `j` ke ek cup me salt `i` ke grams hain. `k` orders me har ek exact grams maangta hai: `B[r][i]` order `r` me salt `i` ke grams. **Har order ke liye batao kis bottle ke kitne cups daalne hain.** Cups fraction bhi ho sakte hain.

`cups_needed(A, B)` likho. `A` `n × n` NumPy array hai aur `B` `k × n` array. `k × n` array return karo: row `r` me order `r` ke liye bottles `1..n` ke cups. `A` se hamesha exactly ek answer nikalta hai.
