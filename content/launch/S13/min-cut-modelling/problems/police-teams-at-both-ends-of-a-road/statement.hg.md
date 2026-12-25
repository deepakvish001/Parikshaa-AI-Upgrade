Ek bade festival ki raat traffic police sheher ke `n` junctions par teams lagati hai. Har junction par `0`, `1` ya `2` teams lagti hain. Junction `i` par pehli team ka kharch `a_i` rupaye hai aur doosri team ka `b_i` rupaye aur, jahan `b_i ≥ a_i`.

Do tarah ke extra payments hain.

- **Busy roads.** Busy road `(u, v, p)` ke dono siron par kul milakar kam se kam 2 teams honi chahiye. Har kam team ke liye sheher `p` ka fine deta hai. Yaani dono siron par 0 teams hon to fine `2p` hai, aur kul 1 team ho to `p`.
- **Leader rules.** Rule `(u, v, q)` kehta hai ki `u`, `v` ka leader hai aur uske paas kam se kam `v` jitni teams honi chahiye. `v` ke paas `u` se jitni teams zyada hain, har ek ke liye sheher `q` deta hai.

**Har junction par teams ki ginti aise chuno ki teams ka kharch, fines aur rule payments ka total sabse chhota ho. Ye sabse chhota total batao.**

Function `cheapestDuty(cost, busy, rules)` likho (Python aur C me: `cheapest_duty`) jo ise lautaye.
