**Chambers usi order me print karo jisme cheenti unme pehli baar ghusti hai**, chamber `1` se shuru karke. Yahi list uski diary hai.

`n` chambers aur `m` do-tarfa tunnels hain. Cheenti chamber `1` se shuru karti hai aur ye rules maanti hai:

- Jis chamber me hai, wahan se un padosi chambers ko dekhti hai jahan wo **kabhi nahi gayi**. Agar aise hain, to **sabse chhote number** wale me jaati hai.
- Agar koi nahi, to usi tunnel se wapas jaati hai jisse pehli baar andar aayi thi.
- Jab wo chamber `1` me wapas ho aur chamber `1` ka koi unvisited padosi na bache, to ruk jaati hai.

`visitOrder(n, u, v)` likho (Python aur C me: `visit_order`). Tunnel `i`, `u[i]` aur `v[i]` ko jodta hai.
