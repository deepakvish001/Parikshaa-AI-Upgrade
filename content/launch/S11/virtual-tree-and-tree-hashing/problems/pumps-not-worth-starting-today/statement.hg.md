`n` junctions `n - 1` tracks se judkar ek tree banate hain, aur paani tracks ke saath 1 minute me 1 metre chalta hai. Din ke plan me pump wale `k` junctions hote hain; junction `v` ka pump minute `t` par chalana hai.

**Har plan ke liye un pumps ko gino jo zaroori nahi hain.** Listed pump **zaroori nahi** hai agar **kisi doosre listed pump** ka paani uske junction par minute `t` tak ya pehle pahunch jaaye: doosre pump ka start `s` aur doori `d` ho to `s + d ≤ t`. Paani har junction se bina ruke guzarta hai. Plans ek doosre par asar nahi daalte.

Function `countIdle(n, tracks, queries)` likho (Python aur C me: `count_idle`) jo har plan ke liye ek count lautaye.
