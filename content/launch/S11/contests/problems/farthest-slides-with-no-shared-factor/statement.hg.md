`n` slides ek tay order me hain, aur slide `i` par number `a[i]` hai. Ek pehli slide aur uske baad wali aakhri slide chuno jinke numbers ka **1 se bada koi common divisor nahi** ho (greatest common divisor `1`), aur wo **jitni door ho sakein** utni door hon.

**`i < j` aur `gcd(a[i], a[j]) = 1` wale sabhi pairs me sabse badi distance `j - i` nikalo, aur sabse chhota `i` jo ye distance deta hai.** Positions `1` se gini jaati hain.

Function `farthestPair(a)` likho (Python aur C me: `farthest_pair`) jo distance aur `i` lautaye.
