`n` players hain, aur player `i` ke `s_i` skill points (`s_1 … s_n`). **Theek `k` players ki wo teams gino jinka total skill `L` se `R` tak ho** (dono sire chalte hain). Order se fark nahi, aur barabar points wale players bhi alag log hain. Koi team fit na ho to `0` print karo.

**Sorted** skills `a` aur prefix sums `pre[i] = a[0] + … + a[i − 1]` par recursive function `countTeams(a, pre, start, need, total, low, high)` likho (Python me: `count_teams`; C me: `count_teams(start, need, total, low, high)`, `a` aur `pre` global):

- `a[start..]` se `need` aur players chahiye; `total` ab tak ka sum;
- `need = 0` ho to: `low ≤ total ≤ high` par 1, warna 0;
- **too few:** `need` se kam players bache hon to 0 lautaao;
- **too weak:** bache hue `need` sabse strong (list ke aakhri `need`) bhi `total` ko `low` tak na le jaayein to 0;
- warna `i` ko `start` se `n − need` tak chalao aur `a[i]` chuno, par **too strong:** jab `i` se aage ke `need` sabse weak (`a[i] … a[i + need − 1]`) bhi total ko `high` ke upar le jaayein, loop rok do.

40 tak players hain, yaani `C(40, 8) ≈ 77` million tak teams. Ye search zyada se zyada 300000 calls karta hai; har team banana bahut slow hai.
