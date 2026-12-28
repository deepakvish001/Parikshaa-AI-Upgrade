Ek post office ke paas har jaane hue gaon ke naam ka seekha hua vector hai. Aaj aisi chitthiyan aayi hain jinke naam usne kabhi nahi dekhe. Naye naam ke **pieces** purane naamon se milte hain, isliye use bhi vector mil sakta hai.

**Pieces.** Naam se pehle `<` aur baad mein `>` lagao. Saath saath wale characters ka har tukda lo jiski length `lo` se `hi` tak ho, dono shaamil, har shuruaat se. Jo tukda do baar aaye wo do baar gina jaata hai. Poora marked naam bhi ek piece hai agar uski length sahi baithe.

**Buckets.** Har piece ki table `buckets` mein ek row hai, aur table mein $B$ rows hain. Taiyaar function `bucket_of(piece, B)` row number deta hai. Do pieces ki row ek hi ho sakti hai.

**Naam ka vector.** Maan lo $k$ uske pieces ki ginti hai, $r_1, \ldots, r_k$ unki rows hain aur $o$ naam ka own vector hai.

$$v = \frac{r_1 + \ldots + r_k + o}{k + 1} \quad \text{(known name)} \qquad v = \frac{r_1 + \ldots + r_k}{k} \quad \text{(new name)}$$

Jis naye naam ka $k = 0$ ho, use saare zero milte hain.

**Sabse paas ka naam.** $v$ ko jaane hue naamon ke vectors se milao, jo **isi rule se bane** hon. Cosine lo:

$$\cos(v, w) = \frac{v \cdot w}{\|v\| \, \|w\|}$$

Kisi ek ki length 0 ho to ye 0 hai. Jaana hua naam khud se kabhi nahi milaya jaata. Jo cosine sabse bade se `0.000000001` ke andar hon wo barabar hain; tab sabse chhoti jagah wala jaana hua naam jeetta hai.

**`read_names(names, own, buckets, lo, hi, queries)` likho.** `names` $V$ alag words ki list hai, `own` $V \times d$ hai, `buckets` $B \times d$ hai, `queries` $Q$ words ki list hai. Chaar arrays return karo: vectors ($Q \times d$), pieces ki ginti, sabse paas ke jaane hue naam ki jagah (0 se) aur uska cosine. Inputs ko mat badalna.
