Ek aam ka farm har crate ka weight ek **binary search tree** me likhta hai: kisi node ke left subtree ke saare weights us node se chhote hain, aur right subtree ke saare bade. Do crates ka weight same nahi hota. Ek chhote truck ko **theek do alag crates** le jaane hain jinka total weight `k` ho.

**Do alag crates dhoondo jinke weights ka sum `k` ho.** Agar kai jodiyan hain to wo jodi lo jisme halka crate sabse halka ho.

Function `twoCrates(n, val, left, right, k)` likho (Python aur C me: `two_crates`) jo dono weights lautaye, halka pehle, ya koi jodi na ho to `0 0`.
