Gaon ke ek godown ko agle `n` dino ka anaaj ka bhaav pata hai: din `j` par ek lot `price[j]` rupaye me bikta hai. **Har** din ek naya lot aata hai, aur har lot ka hisaab alag hota hai.

Lot rakhne ka kiraya lagta hai, aur kiraya sirf mehenga hota jaata hai: lot ki pehli raat `fee[1]`, doosri raat `fee[2]`, aur aise hi aage, jahan `fee[1] ≤ fee[2] ≤ ... ≤ fee[n-1]`. Yaani din `i` par aaya lot agar din `j ≥ i` par bike to kamai `price[j] - (fee[1] + ... + fee[j-i])` hai.

**Har arrival day `i` ke liye wo selling day `j` batao jisme kamai sabse zyada ho.** Agar kai dino ki kamai barabar ho, to sabse pehla din lo. Har lot din `n` tak bikna zaroori hai.

Function `bestDays(n, price, fee)` likho (Python aur C me: `best_days`) jo ye `n` din lautaye.
