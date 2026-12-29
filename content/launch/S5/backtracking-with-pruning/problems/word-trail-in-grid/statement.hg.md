Har word ke liye check karo ki use letter grid ke padosi cells se trace kar sakte ho ya nahi.

Grid me `r` rows aur `c` columns, har cell me ek lowercase letter. Word **mil gaya** agar use trail ki tarah trace kar sako:

- pehle letter wale kisi bhi cell se shuru karo;
- agla letter pichle cell ke **side padosi** (upar, neeche, left, right) me ho; diagonal nahi ginte;
- ek trail me **koi cell do baar nahi**.

Jaise is board par

```text
chai
pohe
dosa
```

`poha` milta hai (beech wali row me `p`, `o`, `h`, phir upar `a`). `hoho` nahi: doosra `o` ya to pehla `o` hi hoga, ya aakhri `h` ka corner padosi.

**Har word ke liye `YES` ya `NO` print karo.** Har word original grid par check hota hai.

Recursive `traceFrom(grid, word, k, i, j)` likho (Python aur C me: `trace_from`; exact parameters starter me): kya `word[k..]` cell `(i, j)` se trace ho sakta hai? Cell grid se bahar ho ya `word[k]` na ho to false. `word[k + 1]` ke liye 4 padosi try karne se pehle **cell me `#` likho**, aur baad me **letter wapas likho**. Doosra function `hasTrail(grid, word, have)` (Python aur C me: `has_trail`) pehle check kare ki grid me word ka har letter kaafi baar hai (`have` grid ke letters ginta hai), phir har start cell try kare.
