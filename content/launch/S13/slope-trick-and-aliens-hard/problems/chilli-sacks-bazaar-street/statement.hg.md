**Har shop me allowed ginti ki boriyan laane ka sabse kam total cost batao, ya `-1`.** `n` shops ek row me. Shop `i` me `stock[i]` boriyan hain aur shaam tak kam se kam `low[i]` aur zyada se zyada `high[i]` chahiye.

Porter sirf padosi shops ke beech le jaate hain. Shop `i` se `i+1` ek bori `right[i]` rupaye; `i+1` se `i` `left[i]`. Bori kai shops paar kar sakti hai, aur din me shop kitni bhi rakh sakti hai. Koi bori gali me aati-jaati nahi.

`cheapestMoves(n, stock, low, high, right, left)` likho (Python aur C me: `cheapest_moves`) jo ye cost lautaye.
