Tumhe roz ki kamai `a[1], a[2], ..., a[n]` aur `q` sawaal diye hain, har ek me din `l` se `r` aur number `k`. **Har sawaal ke liye din `l` se `r` me `k`-th sabse badi kamai print karo**, repeats gin kar: `k = 1` sabse badi aur `k = r − l + 1` sabse chhoti.

Range me `20000` din ho sakte hain, aur `50` tak sawaal. Har range sort karna chalta hai, par maqsad quickselect hai. Likho:

- `quickselect(b, idx)` (C me `quickselect(b, m, idx)`): wo item lautaao jo `b` ko badhte order me sort karne par index `idx` (0-based) par hota. **Random** pivot aur `< v`, `== v`, `> v` wala three-way split use karo, aur sirf `idx` wala hissa rakho. Hidden tests me sorted, ulti aur sab barabar ranges hain, jahan fix pivot ya do hisson wala split time out hota hai.
- `kthLargest(a, l, r, k)` (Python aur C me: `kth_largest`): din `l..r` copy karo aur `quickselect` se `k`-th sabse badi lautaao.
