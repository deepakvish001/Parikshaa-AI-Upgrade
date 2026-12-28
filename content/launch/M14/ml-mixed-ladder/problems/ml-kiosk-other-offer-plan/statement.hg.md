Railway platform ka ek snack kiosk har visitor ko ek offer dikhata hai, jo ek draw se chuna jaata hai. Uske log mein `n` visits kram se hain, numbering 0 se. Visit $i$ ke liye usme visitor ka kind $c_i$ hai, dikhaya gaya offer $a_i$, draw ke yahi offer dikhane ka chance $p_i$, aur kamaya paisa $r_i$.

Maalik ke paas naya plan hai: $P[c, a]$ matlab kind $c$ ke visitor ko offer $a$ dikhane ka chance. Ye plan har visit par kitna kamata? Ise kabhi chalaya nahi gaya, isliye log se nikalo.

1. Visits ko do hisson mein baanto: even numbers aur odd numbers. Visit $i$ ke liye guess $g_i[a]$, **doosre** hisse ki un visits ka average paisa hai jinka kind $c_i$ aur offer $a$ hai. Doosre hisse mein aisi koi visit na ho to guess us poore doosre hisse ka average paisa hai.
2. Visit $i$ ki value wo hai jo guesses plan ke baare mein kehte hain, asli kamai se sudhaar kar:

$$v_i = \sum_a P[c_i, a] \cdot g_i[a] + \frac{P[c_i, a_i]}{p_i} \cdot (r_i - g_i[a_i])$$

**`other_plan_earns(kind, offer, chance, money, plan)` likho.** Pehle chaar `n` lambai ke 1-D arrays hain; `plan` ka shape `(C, K)` hai, har kind ke visitor ki ek row. In `n` values $v_i$ ka average aur uska standard error return karo: values ka standard deviation ($n - 1$ se divide karke) bata $\sqrt{n}$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
