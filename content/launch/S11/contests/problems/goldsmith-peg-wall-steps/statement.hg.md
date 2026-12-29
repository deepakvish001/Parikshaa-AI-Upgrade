`n` khoontiyan ek line me hain; khoonti `i` `a[i]` millimetre ki height par hai (beech ki line se naapi, isliye negative bhi ho sakti hai). **Saare steps sahi karne ka sabse kam total kharcha batao.**

- Har `i ≥ 2` ke liye, khoonti `i` ki nayi height minus khoonti `i - 1` ki nayi height **kam se kam `lo` aur zyada se zyada `hi`** honi chahiye. (Negative step matlab khoonti neeche hai.)
- Koi bhi khoontiyan, kisi bhi poore number wali height par le ja sakte ho.
- Khoonti **upar** le jaane me har millimetre ke `up` rupaye lagte hain; **neeche** le jaane me `down` rupaye.

Function `cheapestFix(n, lo, hi, up, down, a)` likho (Python aur C me: `cheapest_fix`) jo ye kharcha lautaye.
