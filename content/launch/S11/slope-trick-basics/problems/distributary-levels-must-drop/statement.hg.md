Sangli ke paas ek irrigation network `n` channel reaches ka tree hai. Reach `1` dam se shuru hoti hai. Baaki har reach `i` apna paani ek reach `p_i` se leti hai, jo uska **feeder** hai. Reach `i` me abhi paani ka level `a_i` cm hai.

Paani sirf neeche ki taraf behta hai. Isliye reach `i` ka naya level uske feeder ke naye level se **kam se kam `d_i` cm neeche** hona chahiye. Kisi reach ko 1 cm upar ya neeche karne me `1` unit kaam lagta hai. Naye levels whole numbers hote hain, aur negative bhi ho sakte hain.

**Sabse kam total kaam nikaalo.**

Function `branchCost(a, p, d)` likho (Python aur C me: `branch_cost`) jo ye kaam lautaye. Arrays 0-indexed hain: `a[i-1]`, `p[i-1]`, `d[i-1]` reach `i` ke hain, aur `p[0]`, `d[0]` `0` hain.
