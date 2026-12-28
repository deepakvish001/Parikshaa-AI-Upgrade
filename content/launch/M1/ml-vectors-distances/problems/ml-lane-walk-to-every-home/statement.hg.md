Ek nayi colony ke map par har gali ek hi direction mein seedhi chalti hai, aur koi plot ke beech se nahi nikal sakta. Map par ek jagah `d` numbers ki list hai, metres mein: jaise kitna east, kitna north aur kitna upar. Ek jagah se doosri jagah jaane ke liye har direction ka poora farq chalna padta hai, ek ke baad ek.

Aisi walk ki lambai ko **Manhattan distance** kehte hain. Shop $s$ se ghar number $i$ tak, jiske numbers $h_{i1}, \ldots, h_{id}$ hain, ye hai

$$w_i = \sum_{j=1}^{d} |h_{ij} - s_j|$$

Yahan $|h_{ij} - s_j|$ bina sign ke farq ka size hai, aur $j$ saari `d` directions par chalta hai.

**`lane_walks(shop, homes)` likho.** `shop` `d` lambai ka 1-D float array hai. `homes` 2-D float array hai jisme `n` rows aur `d` columns hain, **har row mein ek ghar**. `n` lambai ka 1-D array return karo: shop se har ghar tak ki walk, rows ke kram mein. Jo ghar shop par hi hai uski walk 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
