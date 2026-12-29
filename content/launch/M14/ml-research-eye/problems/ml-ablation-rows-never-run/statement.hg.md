Adhoore ablation table se nikaalo ki kaunse effects fixed hain, kaunse aapas mein uljhe hain, aur ek ko sulajhane ke liye kam se kam kitne extra runs chahiye.

**Do functions likho:**

- `blind(runs, k)` (1) sabse zyada blind changes ki ginti jinme koi doosron ke multiples ka jod na ho, aur (2) har effect ka label deta hai: free ho to `0`; warna group number, groups 1, 2, … pehli baar dikhne ke order mein.
- `fewest_extra(runs, k, a, b)` kam se kam kitne runs (koi bhi on/off setting) jodne hain ki ek effect free ho: `b` 0 ho to part `a`, warna pair (`a`, `b`). Pehle se free ho to 0.

`runs` `"0110"` jaise strings; character `i` `1` hai agar part `i` on hai.

Poore ablation ko $2^k$ runs chahiye. On parts ke set $S$ wale run ka true score exact hai:

$$\text{score}(S) = b + \sum_{i \in S} w_i + \sum_{i < j,\ i, j \in S} w_{ij}$$

Isse bade effects nahi; effects koi bhi real numbers. Effects ka order: base, parts 1 se `k`, pairs (1,2), (1,3), …, (1,k), (2,3), …, (k−1,k).

- **Blind change** effects mein numbers jodta hai, sab zero nahi, aur table ke har score ko waisa hi rakhta hai. Wo non-zero wale effects ko **touch** karta hai.
- **Free**: koi blind change use touch nahi karta.
- Blind change **minimal** hai agar koi doosra sirf uske kuch effects, aur kam, touch nahi karta.
- Do effects **mixed** hain agar koi minimal blind change dono ko touch kare. Mixing ki chain ek **group** hai.
