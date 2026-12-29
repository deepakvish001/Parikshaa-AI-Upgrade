Model ke `m` tweaks usi `n` seeds par try hue. Best jeet mein kitni kismat hai, aur har tweak ke corrected p-value counts nikaalo.

**Do functions likho**, doosra pehle ko use karta hai:

- `world_totals(base, scores)`: integer-valued array `(2**n, m)`, har world mein har tweak ka total. Row 0 asli world; baaki order free.
- `lucky_best(base, scores)`: luck, best, aur `m` counts ke teen arrays (input order) deta hai: own, full, step.

`base` length `n` ke 1-D integers; `scores` `(m, n)`. Score sahi test photos hain. $d_{ji}$ = seed $i$ par tweak $j$ ka score minus base ka; $j$ ka **total** $\sum_i d_{ji}$.

**Worlds.** $2^n$ worlds mein har seed ko sign $\pm 1$ milta hai aur us seed ke differences **saare tweaks ke liye ek saath** multiply hote hain. Saare $+1$ asli world hai aur gina jaata hai.

- **Luck**: world mein sabse bada total, worlds par average, bata $n$. **Best**: sabse bada asli total bata $n$.
- $j$ ka **own count**: worlds jahan $j$ ka total uske asli total se kam na ho.
- **Full count**: worlds jahan saare tweaks ka sabse bada total $j$ ke asli total se kam na ho.
- **Step count**: tweaks ko girte asli total se lagao; jagah $i$ ke liye worlds gino jahan jagah $i, i+1, \dots, m$ ka sabse bada total uske asli total se kam na ho. Pichhli jagah ka count bada ho to wahi lo.

Barabar asli totals kisi bhi order mein (counts same). Inputs ko mat badalna.
