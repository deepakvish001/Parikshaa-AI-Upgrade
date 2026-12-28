Ek bachcha bahut lambe quiz ka har jawab tukke se deta hai. Jawabon ki ek pakki list ka chance bahut chhota hai: 4 options wale 2000 sawaalon par $(1/4)^{2000}$. Float ise rakh nahi sakta; ye 0 ban jaata hai. Isliye programs chance ki jagah uska **log** rakhte hain, yahan lagbhag -2772.6. (Log natural wala hai, $\exp$ ka ulta: agar $p = \exp(v)$, to $v = \log p$.)

Bachcha wahi marks kai alag tareekon se la sakta hai. Kul chance sab tareekon ke chances ka **jod** hai, par hamare paas sirf unke logs hain, aur humein jod ka bhi sirf log chahiye.

$$L_i = \log \sum_{j=1}^{d} \exp(v_{ij})$$

Yahan $v_{ij}$ bachche $i$ aur tareeke $j$ ka log hai, aur $L_i$ bachche $i$ ka jawab.

**`log_total_chance(logs)` likho.** `logs` 2-D float array hai jisme `n` rows (bachche) aur `d` columns (tareeke) hain. $L_i$ ki `n` values ka 1-D array return karo.

- Koi entry `-inf` ho sakti hai: wo tareeka namumkin hai, uska chance 0 hai, aur wo kuch nahi jodta.
- Agar poori row `-inf` hai, to us row ka jawab `-inf` hai.
- Entries -10000 se 10000 tak hain. Positive entry tab aa sakti hai jab program ne abhi total se divide nahi kiya; formula wahi rehta hai.

Input ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
