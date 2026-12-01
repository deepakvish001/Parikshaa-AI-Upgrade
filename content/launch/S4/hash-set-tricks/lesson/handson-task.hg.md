Kerala ke ek shehar ne apne map par integer points (x, y) par n lamp posts lagaye hain. List me kuch posts 2 baar hain, kyunki 2 teams ne ek hi post gina. Phir ek survey team q points jaanchti hai. **Alag-alag lamp posts ki ginti, aur un jaanche gaye points ki ginti print karo jin par lamp post hai.**

Pehli line me `n` (1 ≤ n ≤ 10^5) hai, aur agli n lines me ek post ka `x y`. Phir ek line me `q` (1 ≤ q ≤ 10^5) hai, aur agli q lines me ek jaanche gaye point ka `x y`. Har coordinate -10^9 se 10^9 tak hai. 2 lines print karo: alag posts ki ginti, phir un jaanche gaye points ki ginti jo posts hain. Jo jaancha gaya point 2 baar aata hai wo 2 baar gina jaata hai.

Posts (2, 3), (-1, 4), (2, 3), (0, 0), (5, -2) aur checks (2, 3), (3, 2), (0, 0), (5, 2) ke liye 4 aur 2 print karo: (3, 2) aur (5, 2) posts nahi hain. Posts (1, 0) aur (0, 1000000000) aur checks (1, 0), (0, 1), (1000000000, 0) ke liye 2 aur 1 print karo. Key `x * 1000000000 + y` dono posts ko ek hi number deti.

Har point ko 1 `long` key me badlo jo kabhi na takraaye: x aur y ko 10^9 se khiskao taaki wo kam se kam 0 hon, phir `M = 2000000001` ke saath `(x + OFF) * M + (y + OFF)` use karo. `HashSet<Long>` use karo, aur pakka karo ki har key `long` ho. Starter input padhta hai aur 2 numbers print karta hai; beech ka hissa bharo.
