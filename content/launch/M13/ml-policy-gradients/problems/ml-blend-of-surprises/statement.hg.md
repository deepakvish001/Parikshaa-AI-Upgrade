`N` robots ke GAE advantages nikaalo, asli trip-end aur time-limit cut ko alag tareeke se maan kar.

**`blend(rewards, values, tail, done, cut, boot, gamma, lam)` likho.** `rewards` aur `values` `(T, N)` hain: row `t` mein robot `i` ne `rewards[t, i]` kamaaya, aur `values[t, i]` critic ka $V_{t,i}$ hai. Row $t$ mein trip khatam ho to row $t+1$ mein **nayi trip** shuru. `tail[i]` aakhri row ke baad robot $i$ jahan khada hai uski value.

- **Delivered** (`done[t, i] = 1`): aage ki keemat 0.
- **Shift bell** (`cut[t, i] = 1`): raaste mein aur bacha tha; jahan khada tha wahan ki value `boot[t, i]` hai.
- Dono 1 hon to delivery hui: `boot` ignore karo.

$N_{t,i}$, aage ki keemat: delivery ke baad 0, bell ke baad `boot[t, i]`, warna column ki agli row ki value (aakhri row ke baad `tail[i]`). Phir

$$\delta_{t,i} = r_{t,i} + \gamma \cdot N_{t,i} - V_{t,i}$$

$$A_{t,i} = \sum_{u=t}^{e} (\gamma \lambda)^{u-t} \cdot \delta_{u,i}$$

jahan $e$ table mein usi trip ki aakhri row hai.

**`(T, N)` advantages $A$, aur length `N` ka array return karo jisme har robot ka rows par mean critic target $A_{t,i} + V_{t,i}$ ho.** Inputs ko mat badalna.
