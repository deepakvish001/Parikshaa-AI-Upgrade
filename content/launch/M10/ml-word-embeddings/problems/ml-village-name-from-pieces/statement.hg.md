Kisi bhi gaon ke naam ka vector uski spelling ke **pieces** se banao (fastText style), chahe naam pehle kabhi na dekha ho, aur sabse paas wala known naam dhoondo.

**Pieces.** Naam ke pehle `<` aur baad me `>` lagao. Har start se `lo` se `hi` tak (dono shamil) length wale saath saath ke characters ka har tukda lo. Do baar aaya tukda do baar gina jaata hai. Length theek ho to poora marked naam bhi ek piece hai.

**Buckets.** Har piece table `buckets` ki ek row ka maalik hai, jisme $B$ rows hain. Taiyaar function `bucket_of(piece, B)` row number deta hai. Do pieces ek row share kar sakte hain.

**Naam ka vector.** $k$ uske pieces ki ginti, $r_1, \ldots, r_k$ unki rows aur $o$ naam ka apna vector ho.

$$v = \frac{r_1 + \ldots + r_k + o}{k + 1} \quad \text{(known name)} \qquad v = \frac{r_1 + \ldots + r_k}{k} \quad \text{(new name)}$$

$k = 0$ wale naye naam ko saare zeros milte hain.

**Nearest naam.** $v$ ko known naamon ke vectors se compare karo, jo **usi rule se bane hain**. Cosine lo

$$\cos(v, w) = \frac{v \cdot w}{\|v\| \, \|w\|}$$

Koi length 0 ho to ye 0 hai. Known naam ko apne aap se kabhi compare nahi karte. Sabse bade se `0.000000001` ke andar wale cosines barabar hain; tab sabse chhoti jagah wala known naam jeetta hai.

**`read_names(names, own, buckets, lo, hi, queries)` likho.** `names` $V$ alag shabdon ki list hai, `own` $V \times d$, `buckets` $B \times d$, `queries` $Q$ shabdon ki list. **Chaar arrays return karo:** vectors ($Q \times d$), piece counts, sabse paas wale known naam ki jagah (0 se) aur uska cosine. Inputs ko mat badalna.
