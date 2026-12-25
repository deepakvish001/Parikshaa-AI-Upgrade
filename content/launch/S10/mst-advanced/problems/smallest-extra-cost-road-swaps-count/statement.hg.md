Ek pahadi zile me `n` gaon aur `m` possible sadkein hain. Sadak `i` gaon `u[i]` aur `v[i]` ko jodti hai aur uska kharcha `w[i]` hai. Zile ne ek **plan** chuna hai: list ki pehli `n - 1` sadkein. Plan saare gaon jodta hai aur koi network isse sasta nahi.

Minister chahte hain ki plan badle, par kharcha sach me badhna chahiye. **Swap** matlab plan se ek sadak nikaalna aur plan ke bahar ki ek sadak daalna, is tarah ki saare gaon phir bhi jude rahen. Uska **rise** nayi sadak ka price minus purani ka price hai. Sirf `0` se **bade** rise wale swaps matter karte hain.

**Aisa sabse chhota rise aur theek is rise wale swaps ki ginti batao.** Do swaps alag hain agar wo alag sadak nikaalte hain ya alag sadak daalte hain (sadkein list me jagah se pehchani jaati hain).

Function `cheapestSwaps(n, m, u, v, w)` likho (Python aur C me: `cheapest_swaps`) jo rise aur swaps ki ginti lautaye.
