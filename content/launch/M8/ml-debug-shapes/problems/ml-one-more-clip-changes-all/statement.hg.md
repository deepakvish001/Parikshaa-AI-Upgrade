Ek model bus stand ke announcements sun kar har sound clip ke liye `c` bhashaon ko score deta hai. `n` clips ek batch mein saath chalti hain. `name_language` scores ko chances mein badalta hai aur phir bhasha ka naam batata hai.

Clip $i$ ke scores $z_{i0}, z_{i1}, \ldots$ hain, to bhasha $j$ ka chance hai

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_{l} \exp(z_{il})}$$

jahan $l$ saari `c` bhashaon par chalta hai. Clip ki **call** wo bhasha hai jiska chance sabse bada hai; kai barabar bade hon to sabse chhota bhasha number. Agar ye sabse bada chance `bar` se **kam** hai, to call `-1` hai: kisi insaan ko sunna padega.

Ek operator ne teen baatein dekhi. Akeli bheji gayi clip ko har bhasha ke liye chance `1.0` milta hai. Batch mein ek aur clip jude to pehli clip ke chances badal jaate hain, jabki uske scores wahi hain. Aur ek clip ke chances ka jod aksar 1 nahi hota.

Program bina error ke chalta hai. **Galti dhoondo aur `name_language(scores, bar)` ko theek karo.** `scores` ki shape `(n, c)` hai. Chances, shape `(n, c)`, aur calls, shape `(n,)` ka integer array, return karo. Scores 1000 tak bade ho sakte hain, aur tab bhi chances sahi aane chahiye. Inputs ko mat badalna. Function ke aas paas ka padhna aur print karna sahi hai.
