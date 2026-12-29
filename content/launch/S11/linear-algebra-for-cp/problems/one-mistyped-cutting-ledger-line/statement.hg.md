Parts `n` tarah ke hain, aur har tarah me fixed par anjaan minutes lagte hain, `0` se `p - 1` tak. Ledger me `m` lines hain: line `i` batati hai ki job `i` me har tarah ke kitne parts the (prime `p` modulo numbers) aur total time **modulo `p`**. **Saari suspect lines nikaalo.**

- Line **suspect** hai agar sirf use hatane ke baad minutes ka koi chunav baaki saari lines ko sahi kar de.
- Agar poora ledger pehle se hi mel khaata hai to har line suspect hai.

Function `suspectLines(n, p, ledger)` likho (Python aur C me: `suspect_lines`). `ledger[i]` me line `i` ke `n` numbers aur phir total hai. Line numbers (1 se shuru) badhte kram me lautao.
