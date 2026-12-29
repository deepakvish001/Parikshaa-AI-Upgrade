Har point ke liye box ke andar ka sabse paas wala point, aur alag se ball ke andar ka, nikaalo.

`P` ki har row `d` coordinates wali ek kite position hai. Do niyam, har ek **alag se**:

- **Box:** coordinate $j$ $\text{lo}_j$ se $\text{hi}_j$ tak ho, dono shaamil.
- **Ball:** point centre $c$ se zyada se zyada $r$ door ho, doori $\|p - c\| = \sqrt{\sum_j (p_j - c_j)^2}$; kinara shaamil.

Har niyam ke liye har point $p$ ko **sabse paas** allowed point par le jao. Theek ek hota hai. Allowed point hilta nahi.

**`bring_inside(P, lo, hi, c, r)` likho.** `P` shape `(n, d)` ka float array hai; `lo`, `hi`, `c` lambai `d` ke float arrays; `r` float, 0 ya zyada.

**Chaar arrays return karo:**

1. box ke sabse paas points, shape `(n, d)`;
2. har row kitna hili, shape `(n,)`;
3. ball ke sabse paas points, shape `(n, d)`;
4. har row kitna hili, shape `(n,)`.

Dono niyam same `P` se shuru hote hain; ek ke baad doosra mat lagao. `P` me 1000000 se zyada rows ho sakti hain, to rows par Python loop bahut dheema hai. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
