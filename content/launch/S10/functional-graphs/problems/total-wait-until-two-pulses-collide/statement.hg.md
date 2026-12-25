Board ke paas `n` transformer hain. Transformer `i` se ek line bahar jaati hai, transformer `to[i]` tak (ye khud `i` bhi ho sakta hai).

Do alag transformers `x` aur `y` lo. Minute `0` par ek pulse `x` se aur doosra `y` se shuru hota hai. Har minute dono ek line aage badhte hain. Jodi **takraati** hai agar kisi minute par dono pulse ek hi transformer par hon. Aisa pehla minute uska **collision minute** hai.

**Alag transformers ki har unordered jodi dekho. Batao kitni jodiyan takraati hain, aur un jodiyon ke collision minutes ka sum.**

Function `collisionSums(n, to)` likho (Python aur C me: `collision_sums`) jo ye do numbers lautaye.
