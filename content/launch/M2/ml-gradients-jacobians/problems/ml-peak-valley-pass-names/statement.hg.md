Har `k` points par gradient aur Hessian se point ka naam aur uske extreme eigenvalues do.

Har point ka gradient $g$ (`d` pehli slopes) aur Hessian $H$ (`d` × `d`) hai. $H_{ij}$ aur $H_{ji}$ alag ho sakte hain, to hamesha ye use karo:

$$S_{ij} = \frac{H_{ij} + H_{ji}}{2}$$

$S$ ke **eigenvalues** batate hain ki zameen kaise mudti hai: positive upar, negative neeche. Number zero maana jaata hai jab size $10^{-6}$ tak ho. Pehla fit hone wala rule lo:

1. `moving`: $g$ ki koi entry zero nahi.
2. `valley`: har eigenvalue positive.
3. `peak`: har eigenvalue negative.
4. `pass`: kam se kam ek positive aur kam se kam ek negative.
5. `flat`: baaki sab.

**`name_points(G, H)` likho.** `G` ki shape `(k, d)`, `H` ki `(k, d, d)`.

**$k$ words ki list, har point ke $S$ ke sabse chhote eigenvalue ka array, aur sabse bade ka array return karo.** `moving` points ke liye bhi dono numbers do. Inputs ko mat badalna.
