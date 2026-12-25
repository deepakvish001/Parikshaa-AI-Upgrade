Ek kirana dukaan apna stock dictionary `stock` mein item se quantity ki tarah rakhti hai. Har order ek item ki kuch quantity maangta hai.

**Class `OutOfStock` (ek exception) aur function `sell(stock, item, qty)` likho.**

- `OutOfStock(item, wanted, left)` ke attributes `item`, `wanted` aur `left` hain, aur `str(error)` bilkul `item: wanted W, left L` hai.
- `sell` stock se `qty` nikalta hai aur us item ka bacha hua return karta hai.
- Agar dukaan mein `qty` se kam hai (anjaan item ka 0 hai), to `sell` `OutOfStock` raise karta hai aur kuch nahi badalta.

Bahar ka program likha hua hai. Wo har order ki ek line print karta hai. Wo har error sambhal kar rakhta hai, aur sab orders ke baad har ek ko uske shortfall `wanted - left` ke saath dobara print karta hai.
