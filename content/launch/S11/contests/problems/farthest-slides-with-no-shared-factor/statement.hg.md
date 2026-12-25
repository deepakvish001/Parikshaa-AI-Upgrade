Planetarium ke paas `n` glass slides ki ek tray hai, ek tay order me. Slide `i` par number `a[i]` likha hai.

Show ek slide se shuru hoga aur uske baad wali kisi slide par khatam hoga. Dono numbers ka **1 se bada koi common divisor nahi** hona chahiye (unka greatest common divisor `1` ho). Host chahta hai ki dono slides **ek doosre se jitni door ho sakein** utni door hon.

**`i < j` aur `gcd(a[i], a[j]) = 1` wale sabhi pairs me sabse badi distance `j - i` nikalo, aur sabse chhota `i` jo ye distance deta hai.** Positions `1` se gini jaati hain.

Function `farthestPair(a)` likho (Python aur C me: `farthest_pair`) jo distance aur `i` lautaye.
