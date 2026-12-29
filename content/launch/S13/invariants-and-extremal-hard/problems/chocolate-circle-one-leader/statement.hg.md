**Friendship graph me bachchon ka aisa ghera aur leader dhoondho ki leader ke do edges chhodkar baaki edge numbers ka sum `k` ka multiple ho.** `n` bachche aur `m` dost pairs hain. Har pair ka ek number `w` hai.

- Ghere me 3 se `n` tak alag bachche, aur har do padosi dost.
- Ek bachcha **leader** hai. Leader wale do edges nahi gine jaate.
- Baaki saare edges ke numbers ka sum `k` se divisible ho.

Vaada hai ki `m > k · (n - 1)`, to ghera hamesha milta hai. Koi bhi sahi ghera chalega.

`circleWithLeader(n, k, edges)` likho (Python aur C me: `circle_with_leader`) jo ghere ke bachche kram se lautaye, leader se shuru karke.
