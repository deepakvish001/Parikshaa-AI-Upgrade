Tumhe `n` dino ke sone ke daam `p[0], p[1], ..., p[n - 1]` diye hain. Dino ke jode `i < j` me **regret** tab hota hai jab baad ka daam kam ho:

- `p[i] > p[j]` ho to regret `p[i] - p[j]`;
- `p[i] ≤ p[j]` ho to regret 0. Barabar daam par koi regret nahi.

**Kul regret print karo: dino ke saare jodon ke regret ka sum.**

Jaise daam `5 3 8 2 6` me regret wale jode `5` aur `3` (2), `5` aur `2` (3), `3` aur `2` (1), `8` aur `2` (6), aur `8` aur `6` (2) hain. Kul `14` hai.

`totalRegret(p)` function likho (Python aur C me: `total_regret`) jo kul regret lautaaye. `100000` dino tak lagbhag `5 · 10^9` jode hote hain, isliye har joda check karna bahut slow hai.
