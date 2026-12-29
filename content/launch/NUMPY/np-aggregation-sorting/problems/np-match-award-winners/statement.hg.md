**`awards(runs)` likho.** `runs` shape `(n, m)` ka 2D integer NumPy array hai: row `i` me batter `i` ke runs, har match ka ek column. Batters `1` se numbered hain, senior se junior. Ek pair return karo: `m` batter numbers ka array (har match ka award winner), aur best match ka number (`1` se).

- Match ka **award** top scorer ko milta hai; top score barabar ho to **sabse bada batter number** jeetta hai.
- **Best match** me sabse bada single score hai; kai matches me wahi ho to **sabse pehla** lo.
