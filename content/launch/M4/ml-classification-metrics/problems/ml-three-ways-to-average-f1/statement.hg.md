`k`-class prediction ke macro, micro aur weighted F1 nikaalo.

Class $c$ (0 se `k - 1`) ke liye: $T_c$ asli patte, $G_c$ guess, $H_c$ hits.

$$F_c = \frac{2 H_c}{T_c + G_c}$$

- **Macro:** $T_c + G_c > 0$ wali classes par $F_c$ ka mean ($T_c + G_c = 0$ wali chhodo; ek hi taraf dikhi class gini jaati hai, $F_c = 0$).
- **Micro:** saari classes ke hits, true aur guess counts jodo, phir wahi formula.
- **Weighted:** $F_c$ ka $T_c$ se weighted mean.

**`three_f1_averages(truth, guess, k)` likho.** `truth`, `guess` same lambai ke 1-D integer arrays.

**Macro, micro aur weighted, isi order me return karo.** `n` aur `k` bade ho sakte hain, to patton par Python loop mat chalao. Aas paas ka program cases padhta hai aur results print karta hai.
