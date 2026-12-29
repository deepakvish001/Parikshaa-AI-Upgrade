`n` plots ek **circle** me hain: plot `i`, plot `i+1` ke bagal me hai, aur plot `n`, plot `1` ke bagal me. Plot `i` `a_i` cm height par hai. Har plot ko nayi whole-number height `h_i` do. **`|h_i - a_i|` ka sabse chhota sum batao.**

- Har `i < n` ke liye `|h_i - h_{i+1}| ≤ g_i`.
- `|h_n - h_1| ≤ g_n`.
- Ek plot ko 1 cm badalne me `1` unit diesel lagta hai, to ye sum hi kul diesel hai.

Function `ringCost(a, g)` likho (Python aur C me: `ring_cost`) jo ye kharch lautaye.
