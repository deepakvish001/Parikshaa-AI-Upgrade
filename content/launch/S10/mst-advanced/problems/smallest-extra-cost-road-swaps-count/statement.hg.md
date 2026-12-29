Plan ki ek sadak badalne se kharch ki sabse chhoti badhat, aur use dene wale swaps ki ginti nikaalo.

`n` gaon aur `m` possible sadkein hain. Sadak `i` `u[i]` aur `v[i]` ko jodti hai aur `w[i]` ki hai. **Plan** list ki pehli `n - 1` sadkein hain. Wo saare gaon jodta hai aur koi network usse sasta nahi.

**Swap** plan se ek sadak nikaal kar bahar ki ek sadak daalta hai, taaki saare gaon jude rahein. Uski **badhat** nayi sadak ki keemat minus purani ki keemat hai. Sirf `0` **se zyada** badhat wale swaps ginte hain.

**Aisi sabse chhoti badhat, aur theek is badhat wale swaps ki ginti lautao.** Do swaps alag hain agar alag sadak nikaalein ya alag daalein (sadkein list me unki jagah se pehchani jaati hain).

Function `cheapestSwaps(n, m, u, v, w)` likho (Python aur C me: `cheapest_swaps`).
