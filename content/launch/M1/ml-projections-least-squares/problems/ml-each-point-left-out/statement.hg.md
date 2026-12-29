Har data point ke liye us least squares fit ka error lautao jo us point ko chhod kar bana ho.

`(m, n)` table `A` ki row $i$ me mark $i$ ke baare me `n` numbers hain (ek 1, east me kitna, waghera), aur `y[i]` uski height hai. Fit wo weights $c$ leta hai jinse $\sum_i (y_i - \sum_j A_{ij} c_j)^2$ sabse chhota ho.

Har mark $i$ ke liye:

1. mark $i$ chhod kar baaki $m - 1$ marks se best weights $c^{(i)}$ nikaalo;
2. unse mark $i$ ki height ka andaaza lagao;
3. **left-out error** asli height minus andaaza hai:

$$e_i = y_i - \sum_j A_{ij} \, c^{(i)}_j$$

Agar baaki marks weights fix nahi karte (unke liye kai lists barabar achhi hain) to mark $i$ **akela** hai aur uska error `nan`.

**`left_out_errors(A, y)` likho.** `A` `(m, n)` float array hai aur `y` me `m` numbers.

**Marks ke order me `m` left-out errors return karo**, akele mark ke liye `np.nan`. Saare `m` marks milkar weights hamesha fix karte hain.

15000 marks tak ho sakte hain: har ek ke liye baaki sab dobara dekhne ka time nahi, aur `m` by `m` table ki memory nahi.
