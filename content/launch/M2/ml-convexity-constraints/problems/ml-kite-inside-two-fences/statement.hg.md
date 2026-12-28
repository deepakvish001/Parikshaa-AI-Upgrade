Ek program patangon ki positions plan karta hai, har row ek position, `d` coordinates ke saath. Kai planned positions allowed nahi hain. Do alag rules hain, aur hume dekhna hai ki har rule **akela** kya karta hai.

- **Maidan.** Coordinate $j$ ko $\text{lo}_j$ se $\text{hi}_j$ tak hona chahiye, dono shaamil. Is allowed hisse ko **box** kehte hain.
- **Dor.** Patang udaane wale ke haath se zyada se zyada $r$ door ho sakti hai, aur haath point $c$ par hai. Doori aam seedhi doori hai, $\|p - c\| = \sqrt{\sum_j (p_j - c_j)^2}$. Is allowed hisse ko **ball** kehte hain; uska kinara aur andar dono usme aate hain.

Har rule ke liye har planned position $p$ ko us allowed point par le jao jo aam seedhi doori mein $p$ ke **sabse paas** hai. Aisa point hamesha theek ek hota hai. Jo position pehle se allowed hai wo nahi hilti.

**`bring_inside(P, lo, hi, c, r)` likho.** `P` float array hai, shape `(n, d)`; `lo`, `hi` aur `c` float arrays hain, length `d`; `r` ek float hai, 0 ya zyada. Chaar arrays return karo:

1. box ke sabse paas wale points, shape `(n, d)`;
2. iske liye har row kitni hili, shape `(n,)`;
3. ball ke sabse paas wale points, shape `(n, d)`;
4. iske liye har row kitni hili, shape `(n,)`.

Dono rules usi `P` se shuru hote hain; ek ke baad doosra mat lagao. `P` mein 1000000 se zyada rows ho sakti hain, isliye rows par Python loop bahut dheema hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
