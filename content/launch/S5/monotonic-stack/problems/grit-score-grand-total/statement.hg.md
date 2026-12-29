Tumhe roz ki distances `a[1], ..., a[n]` di hain. Lagaatar dino ke **stretch** `l..r` (`l ≤ r`) ke liye:

**grit(l..r) = (stretch ki sabse chhoti distance) · (stretch ki kul distance)**

**Saare stretches ke grit(l..r) ka sum, modulo `1000000007`, print karo.**

`totalGrit(a)` function likho (Python aur C me: `total_grit`) jo ye number lautaaye. Stretch ek din ka bhi ho sakta hai. Do dino ki distance sabse chhoti ho to bhi stretch ka ek hi grit score hai. `10^5` dino me lagbhag `5 · 10^9` stretches hain, isliye ek ek jodna bahut slow hai: stack aur prefix sums se har din ka hissa gino.
