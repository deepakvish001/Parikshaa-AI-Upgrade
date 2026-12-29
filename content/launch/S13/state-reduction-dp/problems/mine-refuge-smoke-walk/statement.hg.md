**Refuge chambers aise chuno ki bill sabse chhota ho, aur wo bill lautao.** `n` chambers ek tree hain: chamber `1` upar, aur har doosra `i`, `up[i]` (chhota number) se juda. Tunnels dono taraf.

Kam se kam ek chamber **refuge** banta hai; `v` me refuge ka kharcha `cost[v]`. Chamber `v` ke saare `crew[v]` miners ek hi refuge jaate hain, jo plan ke liye best ho. `d` tunnels chalne ka charge `crew[v] · d · d`. Apne chamber me refuge ho to charge zero.

**Bill** = saare refuges ka kharcha plus saari crews ke charges.

`safestPlan(n, up, crew, cost)` likho (Python aur C me: `safest_plan`) jo ye number lautaye.
