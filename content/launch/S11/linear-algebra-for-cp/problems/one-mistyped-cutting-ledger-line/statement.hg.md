Ek joinery `m` jobs record karti hai. Parts `n` tarah ke hain, aur har tarah me fixed minutes lagte hain, `0` se `p - 1` tak ki value jo kisi ne likhi nahi. Ledger ki line `i` batati hai ki job `i` me har tarah ke kitne parts the (prime `p` modulo numbers) aur total time **modulo `p`**.

Maalik ko shak hai ki **ek line** galat type hui hai. Line **suspect** hai agar sirf use hatane ke baad minutes ka koi chunav baaki saari lines ko sahi kar de.

**Saari suspect lines nikaalo.** (Agar poora ledger pehle se hi mel khaata hai to har line suspect hai.)

Function `suspectLines(n, p, ledger)` likho (Python aur C me: `suspect_lines`). `ledger[i]` me line `i` ke `n` numbers aur phir total hai. Line numbers (1 se shuru) badhte kram me lautao.
