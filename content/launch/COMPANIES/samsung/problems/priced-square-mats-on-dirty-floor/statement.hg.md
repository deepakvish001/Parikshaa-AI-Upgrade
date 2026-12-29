Floor `N × N` tiles ka hai: `x` daag wali, `.` saaf, `#` pillar. Tumhare paas side 1, 2 ya 3 ke square mats hain; side `k` ka ek mat `pk` rupaye ka hai (`p1`, `p2`, `p3`), aur jitne chaho khareed sakte ho. **Har daag wali tile dhakne ka sabse kam kul daam batao, ya -1 agar ho hi nahi sakta.**

- Daam 0 matlab wo size bikta nahi.
- Mat poora floor ke andar, tiles ke kinaron ke saath rakhna hai.
- Wo **saaf tiles dhak sakta hai**, par pillar ko nahi chhoo sakta.
- Do mats ek dusre par nahi chadh sakte.

Function `cheapestMats(floor, price)` likho (Python aur C me: `cheapest_mats`); `price` me `p1, p2, p3` hain.
