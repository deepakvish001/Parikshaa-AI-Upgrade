Seedhi aur ek doosre ko kaatti sadkon wale sheher mein `n` tea stalls mein se `k` depot ka kaam bhi karte hain. Stall $i$ se stall $j$ tak jaane ka kharch hai

$$D_{ij} = |x_i - x_j| + |y_i - y_j|$$

Har stall apna sabse paas wala depot istemaal karta hai, isliye depots ke set $M$ ka bill hai

$$\text{bill}(M) = \sum_{i=1}^{n} \min_{m \in M} D_{im}$$

Company **ek hi swap** kar sakti hai: ek depot band karo aur ek aise stall par naya kholo jo abhi depot nahi hai. Swap ke baad har stall phir apna sabse paas wala depot istemaal karta hai.

**`best_swap(stalls, depots)` likho.** `stalls` shape `(n, 2)` ka integer array hai. `depots` mein un stalls ke `k` alag indices hain jo abhi depot hain. Teen whole numbers return karo: band hone wale depot ki `depots` mein **position** (0 se `k - 1`), khulne wale stall ka **index**, aur swap ke baad ka bill.

- Saare pairs dekho aur sabse chhote bill wala lo. Tie par sabse chhoti position, phir sabse chhota stall index.
- Agar koi swap bill ko abhi se strictly chhota nahi karta, to `-1`, `-1` aur abhi ka bill return karo.

Inputs ko mat badalna.
