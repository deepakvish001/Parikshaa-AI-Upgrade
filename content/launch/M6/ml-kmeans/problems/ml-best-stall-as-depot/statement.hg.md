Wo ek depot swap nikaalo jo total travel bill sabse zyada ghataaye.

`n` stalls mein se `k` depots hain. Sadak ki doori

$$D_{ij} = |x_i - x_j| + |y_i - y_j|$$

ke saath har stall apne sabse paas wale depot par jaata hai, to depot set $M$ ka bill hai

$$\text{bill}(M) = \sum_{i=1}^{n} \min_{m \in M} D_{im}$$

**Ek swap** ek depot band karke doosra aise stall par kholta hai jo abhi depot nahi.

**`best_swap(stalls, depots)` likho.** `stalls` `(n, 2)` shape ka integer array hai; `depots` mein abhi ke depots ke `k` alag indices. **Teen poore numbers return karo:** band karne wale ka `depots` mein **position** (0 se `k - 1`), khulne wale stall ka **index**, aur swap ke baad ka bill.

- Sabse chhote bill wala joda lo. Tie mein sabse chhota position, phir sabse chhota stall index.
- Koi swap bill ko strictly chhota na kare to `-1`, `-1` aur abhi ka bill return karo.

Inputs mat badalna.
