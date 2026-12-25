Sunar Devan apni sone ki chains `n` khoontiyon ki ek line par latkaata hai. Khoonti `i` abhi `a[i]` millimetre ki height par hai. Height ek beech ki line se naapi jaati hai, isliye negative bhi ho sakti hai.

Wo chahta hai ki har khoonti apne se pehli wali se ek control wale step par ho: har `i ≥ 2` ke liye, khoonti `i` ki nayi height minus khoonti `i - 1` ki nayi height **kam se kam `lo` aur zyada se zyada `hi`** honi chahiye. (Negative step matlab khoonti neeche hai.)

Wo koi bhi khoontiyan, kisi bhi poore number wali height par le ja sakta hai. Khoonti ko **upar** le jaane me har millimetre ke `up` rupaye lagte hain. **Neeche** le jaane me har millimetre ke `down` rupaye.

**Saare steps sahi karne ka sabse kam total kharcha batao.**

Function `cheapestFix(n, lo, hi, up, down, a)` likho (Python aur C me: `cheapest_fix`) jo ye kharcha lautaye.
