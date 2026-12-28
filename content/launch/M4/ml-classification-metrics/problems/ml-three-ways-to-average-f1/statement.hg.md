Thanjavur ka ek app dhaan ke patte ki photo dekhkar `k` bimaariyon mein se ek ka naam batata hai, number 0 se `k - 1` tak. Kuch bimaariyan khet bhar deti hain aur kuch rare hain. Poore app ka ek number rare bimaari ko chhupa bhi sakta hai aur dikha bhi, aur ye average ke tareeke par hai.

Ek bimaari $c$ ke liye $T_c$ wo patte hain jinmein wo sach mein hai, $G_c$ wo patte jinmein app ne use **guess** kiya, aur $H_c$ wo patte jo dono mein gine gaye (hits). Uska F1 score hai

$$F_c = \frac{2 H_c}{T_c + G_c}$$

- **Macro**: jo bimaariyan ginti mein hain unke $F_c$ ka seedha mean. Jis bimaari ka $T_c + G_c = 0$ ho wo ginti mein nahi: use mean se bahar rakho. Jo bimaari sirf ek taraf dikhe wo ginti mein hai, $F_c = 0$ ke saath.
- **Micro**: pehle saari bimaariyon ke hits, true counts aur guessed counts jodo, phir teeno sums par wahi formula ek baar lagao.
- **Weighted**: $F_c$ ka mean jisme har bimaari ka weight $T_c$ hai, yaani uske true patton ki ginti.

**`three_f1_averages(truth, guess, k)` likho.** `truth` aur `guess` ek hi length ke 1-D integer arrays hain. Macro, micro aur weighted isi order mein return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai. `n` aur `k` dono bade ho sakte hain, isliye patton par Python loop mat chalao.
