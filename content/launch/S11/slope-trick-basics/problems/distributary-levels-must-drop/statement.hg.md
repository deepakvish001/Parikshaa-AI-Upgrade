Network `n` reaches ka tree hai: reach `1` root hai, aur baaki har reach `i` apne **feeder** `p_i` se paani leti hai. Reach `i` me paani ka level `a_i` cm hai. Reach `i` ka naya level uske feeder ke naye level se **kam se kam `d_i` cm neeche** hona chahiye. **Sabse kam total kaam nikaalo.**

- Kisi reach ko 1 cm upar ya neeche karne me `1` unit kaam lagta hai.
- Naye levels whole numbers hote hain, aur negative bhi ho sakte hain.

Function `branchCost(a, p, d)` likho (Python aur C me: `branch_cost`) jo ye kaam lautaye. Arrays 0-indexed hain: `a[i-1]`, `p[i-1]`, `d[i-1]` reach `i` ke hain, aur `p[0]`, `d[0]` `0` hain.
