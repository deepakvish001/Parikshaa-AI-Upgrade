Ek token $n$ squares wale board par hamesha chalta rehta hai. Squares ke number 0 se shuru hote hain. Agla square sirf is par depend karta hai ki token abhi kahan hai. Purane bahut saare games se ek table bani hai: `counts[i][j]` batata hai ki token ek move mein square $i$ se square $j$ par kitni baar gaya. Is move ka chance **row** $i$ mein uska hissa hai:

$$P_{ij} = \frac{\text{counts}_{ij}}{\sum_{k} \text{counts}_{ik}}$$

Move usi square par wapas bhi la sakta hai. Har square se token kuch moves mein har doosre square tak pahunch sakta hai.

Players teen sawaal poochte hain:

- **Shares.** Bahut lambe game mein token har square par kitne hisse ka samay rehta hai? In shares $s_j$ ka jod 1 hai, aur sab ek aur move karein to bhi ye nahi badalte: square ka share wahi hai jo wahan pahunchta hai, $s_j = \sum_i s_i P_{ij}$.
- **Steps.** Ek square `goal` hai. Har square $i$ se, token ke pehli baar goal par pahunchne mein **average** kitne moves lagte hain? Khud goal se ye 0 hai.
- **Back.** Token goal par khada hai aur aage badhta hai. Dobara goal par aane mein average kitne moves lagte hain? Pehla move bhi ginta hai, aur goal se seedha goal par jaana 1 move mein wapsi hai.

**`long_run(counts, goal)` likho.** `counts` shape `(n, n)` ka whole numbers ka array hai. `n` shares ka array, `n` average steps ka array, aur number `back` return karo. Jawab exact averages hone chahiye, khel kar nikaale hue nahi. `counts` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
