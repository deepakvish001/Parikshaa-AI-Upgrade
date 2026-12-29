Randomly chune offers ke log se estimate karo ki naya offer plan har visit par kitna kamata.

**`other_plan_earns(kind, offer, chance, money, plan)` likho.** Pehle chaar length `n` ke 1-D arrays hain: visit $i$ (0 se numbered) mein visitor kind $c_i$, dikhaya offer $a_i$, theek wahi dikhane ka chance $p_i$, aur paisa $r_i$. `plan` `(C, K)`: $P[c, a]$ kind $c$ ko offer $a$ dikhane ka naya chance.

1. Visits ko even aur odd numbers mein baanto. Visit $i$ ka guess $g_i[a]$ **doosre** half ki un visits ka average paisa hai jinki kind $c_i$ aur offer $a$ ho. Aisi koi na ho to poore doosre half ka average paisa.
2. Visit $i$ ki value:

$$v_i = \sum_a P[c_i, a] \cdot g_i[a] + \frac{P[c_i, a_i]}{p_i} \cdot (r_i - g_i[a_i])$$

**`n` values $v_i$ ka average aur uska standard error return karo**: values ka standard deviation ($n - 1$ se divide) bata $\sqrt{n}$.
