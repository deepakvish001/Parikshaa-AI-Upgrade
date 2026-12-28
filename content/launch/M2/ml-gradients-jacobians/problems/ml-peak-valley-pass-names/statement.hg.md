Munnar ke paas ek survey team ne $d$ directions wali zameen ke $k$ points par nishaan lagaye hain. Har point par unhone gradient $g$ ($d$ pehle slopes) aur Hessian $H$ (second derivatives ka $d \times d$ table) naapa hai. Unhe har point ke liye ek shabd chahiye.

Naape hue tables mein chhoti galtiyan hain, isliye $H_{ij}$ aur $H_{ji}$ alag ho sakte hain. Hamesha us table $S$ se kaam karo jisme har jagah dono ka average hai:

$$S_{ij} = \frac{H_{ij} + H_{ji}}{2}$$

$S$ ke **eigenvalues** $d$ numbers hain. Ye batate hain ki table ki apni $d$ directions mein zameen kitni mudti hai: positive upar ki taraf mudta hai, negative neeche ki taraf. Jis number ka size zyada se zyada $10^{-6}$ ho, use zero maano. Jo rule pehle fit ho, wahi lagao:

1. `moving`: $g$ ka koi number zero nahi hai, yaani point dhalaan par hai.
2. `valley`: har eigenvalue positive hai.
3. `peak`: har eigenvalue negative hai.
4. `pass`: kam se kam ek positive hai aur kam se kam ek negative.
5. `flat`: baaki sab, yaani sirf in numbers se faisla nahi ho sakta.

**`name_points(G, H)` likho.** `G` ka shape `(k, d)` hai aur `H` ka shape `(k, d, d)`. $k$ shabdon ki list, har point ke $S$ ke sabse chhote eigenvalue ka array, aur sabse bade ka array return karo. Ye dono numbers `moving` points ke liye bhi chahiye. Inputs ko mat badalna.
