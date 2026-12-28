Ek food app naya menu page try karna chahti hai. Aaj visitors ka $p$ hissa order karta hai. Team ko relative badlaav `lift` ki ummeed hai, yaani naye page ka rate $q = p \cdot (1 + \text{lift})$ hoga. Negative `lift` matlab giravat, jiska unhe darr hai.

Visitors ka sirf $w$ hissa naya page dekhta hai. Kul $N$ visitors mein se $wN$ naya page dekhte hain aur $(1-w)N$ purana. **Gap** matlab naye page ka naapa hua order rate minus purane page ka. Bahut saare trials mein ye bell curve (normal distribution) par chalta hai:

- agar page kuch nahi badalta: centre 0, standard deviation $s_0 = \sqrt{m(1-m)\left(\frac{1}{(1-w)N} + \frac{1}{wN}\right)}$, jahan $m = (1-w)p + wq$
- agar badlaav asli hai: centre $q - p$, standard deviation $s_1 = \sqrt{\frac{p(1-p)}{(1-w)N} + \frac{q(1-q)}{wN}}$

Team badlaav tab batati hai jab gap 0 se ek **limit** se zyada door ho. Limit aisi hai ki kuch na badalne wala page `alpha` chance se hi announce ho, dono taraf mila kar. Badlaav asli ho to gap ko **asli badlaav ki taraf** wali limit kam se kam `power` chance se paar karni hai.

**Aisa sabse chhota $N$ (real number) nikaalo aur `trial_days(p, lift, w, alpha, power, visitors)` likho.** $(1-w)N$ aur $wN$ ko alag alag upar ke poore visitors tak round karo. Purane page ke visitors, naye page ke visitors, aur kitne poore din lagenge ye return karo, jab roz `visitors` log aate hain.

Python ka `statistics.NormalDist().inv_cdf(c)` wo point deta hai jiske neeche standard bell curve (centre 0, standard deviation 1) `c` chance se rehta hai.
