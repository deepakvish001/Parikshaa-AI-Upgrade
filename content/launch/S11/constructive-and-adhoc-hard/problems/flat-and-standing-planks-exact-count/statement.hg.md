`n` by `m` kamre me pillar ko chhodkar har square ko do-square planks se dhako, theek `h` lete planks ke saath, ya batao ki aisa floor nahi.

- **Pillar** row `r`, column `c` par hai.
- **Leta** plank ek row ke do saath wale squares dhakta hai. **Khada** plank do upar-neeche wale.
- Planks overlap nahi karte, bahar nahi jaate, pillar nahi dhakte.
- Theek `h` planks lete hain; baaki sab khade.

Pillar `#`, lete plank ka square `-`, khade ka `|` draw karo. Isliye row me `-` ki har lagataar line aur column me `|` ki har line ki lambai even hogi. Koi bhi sahi drawing chalegi.

Function `layPlanks(n, m, h, r, c)` likho (Python aur C me: `lay_planks`). **`n` rows return karo, ya aisa floor na ho to empty list (C me: `NULL`).**
