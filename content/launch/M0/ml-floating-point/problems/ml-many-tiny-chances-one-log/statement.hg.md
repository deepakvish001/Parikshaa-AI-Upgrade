Log chances ke 2-D array ki har row ke liye, un chances ke jod ka log lautao.

$(1/4)^{2000}$ jaisa chhota chance float me 0 ban jaata hai, isliye programs uska natural **log** rakhte hain (yahan lagbhag -2772.6): agar $p = \exp(v)$, to $v = \log p$. Bachcha same marks tak kai raaston se pahunch sakta hai, aur total chance saare raaston ka **jod** hai:

$$L_i = \log \sum_{j=1}^{d} \exp(v_{ij})$$

Yahan $v_{ij}$ bachche $i$ aur raaste $j$ ka log hai.

**`log_total_chance(logs)` likho.** `logs` 2-D float array hai jisme `n` rows (bachche) aur `d` columns (raaste) hain.

**`n` values $L_i$ wala 1-D array return karo.**

- Koi entry `-inf` ho sakti hai: wo raasta namumkin hai, uska chance 0, aur jod me kuch nahi deta.
- Poori row `-inf` ho to us row ka jawab `-inf` hai.
- Entries -10000 se 10000 tak hoti hain. Positive tab aa sakti hain jab program ne abhi total se divide nahi kiya; formula wahi rehta hai.
- Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
