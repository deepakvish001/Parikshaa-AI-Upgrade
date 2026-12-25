Ek architect ka kamra `n` rows aur `m` columns ke unit squares ka grid hai. Row `r` aur column `c` wale ek square par **pillar** khada hai.

Wo **baaki har square** ko lakdi ke planks se dhakna chahti hai. Har plank theek do padosi squares dhakta hai. **Leta** plank ek row ke do saath saath wale squares dhakta hai. **Khada** plank ek column ke do upar neeche wale squares dhakta hai. Planks ek doosre par nahi chadh sakte, kamre se bahar nahi ja sakte, aur pillar ko nahi dhak sakte.

Floor achha dikhe isliye use **theek `h` lete planks** chahiye. Baaki sab khade honge.

**Aisa ek floor draw karo, ya batao ki aisa koi floor nahi.** Koi bhi sahi drawing chalegi.

Drawing me pillar `#` hai, lete plank ke neeche wala square `-`, aur khade plank ke neeche wala square `|`. Isliye har row me `-` ki har lagataar line, aur har column me `|` ki har lagataar line, ki lambai even honi chahiye.

Function `layPlanks(n, m, h, r, c)` likho (Python aur C me: `lay_planks`) jo drawing ki `n` rows lautaye, ya aisa floor na ho to empty list (C me: `NULL`).
