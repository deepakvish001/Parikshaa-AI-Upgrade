Khari Baoli ki ek gali me `n` masala dukaanein ek row me hain. Dukaan `i` ke paas abhi mirchi ki `stock[i]` boriyan hain. Shaam tak dukaan `i` ke paas kam se kam `low[i]` aur zyada se zyada `high[i]` boriyan honi chahiye.

Porter boriyan sirf bagal wali dukaanon ke beech le jaate hain. Ek bori dukaan `i` se dukaan `i+1` tak le jaane me `right[i]` rupaye lagte hain, aur ek bori dukaan `i+1` se dukaan `i` tak le jaane me `left[i]` rupaye. Ek bori kai dukaanon se aage le jaayi ja sakti hai, aur din me dukaan kitni bhi boriyan rakh sakti hai. Koi bori gali me na aati hai na bahar jaati hai.

**Har dukaan ko sahi karne ka sabse kam total cost nikaalo.** Agar ye ho hi nahi sakta, to jawab `-1` hai.

Function `cheapestMoves(n, stock, low, high, right, left)` likho (Python aur C me: `cheapest_moves`) jo ye cost lautaye.
