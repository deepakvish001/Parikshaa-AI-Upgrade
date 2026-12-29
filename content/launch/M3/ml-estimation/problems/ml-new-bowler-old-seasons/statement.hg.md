Bowler ke record se Beta prior update karo aur posterior mean, mode aur do predictive chances lautao.

Wicket chance $\theta$ ka prior hai

$$\text{height}(\theta) \propto \theta^{a - 1} (1 - \theta)^{b - 1}$$

($\propto$: area 1 tak scale), $a, b > 0$. Bowler ne `balls` balls me `wickets` wickets liye, $\theta$ diya ho to independent. Har $\theta$ par height ko us data ke chance se guna karo aur dobara scale karo.

**`bowler_forecast(a, b, wickets, balls, m, k)` likho.**

**Updated belief se chaar numbers return karo:**

1. $\theta$ ka mean;
2. wo $\theta$ jahan curve sabse ooncha (sirf girta ho to 0, sirf badhta ho to 1, wahan bina limit badhe tab bhi). **Dono** powers 0 ya kam hon to ek sabse oonchi jagah nahi: mean dobara return karo;
3. agli `m` balls me **theek** `k` wickets ka chance;
4. unme **kam se kam** `k` wickets ka chance.

3 aur 4 ke liye chance ka poore updated curve par average lo. `k > m` ho to dono 0. `m` 100000 ho sakta hai. Aas paas ka program cases padhta hai aur results print karta hai.
