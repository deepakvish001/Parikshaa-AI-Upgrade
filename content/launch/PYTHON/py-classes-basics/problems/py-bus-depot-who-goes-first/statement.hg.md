Aisi bus class likho jiska `<` order `heapq`, `sorted`, `min` aur `max` ke saath chale.

**Class `Bus` likho** jisme `Bus(no, late, riders)` ho: bus number `no`, `late` minutes aur uska wait karte `riders`. Attribute `no` ho, aur `a < b` ka matlab ho "`a` ko `b` se pehle nikalna hai":

1. Jo bus **zyada** late hai wo pehle nikalti hai.
2. Barabar late hon to **zyada** riders wali pehle.
3. Dono barabar hon to **chhota** number pehle.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `add no late riders`: bus depot me aati hai. `ok` print hota hai. Do waiting buses ka number same nahi hota.
- `go`: pehli bus nikalti hai (`heappop`). Uska number print hota hai.
- `list`: saari waiting buses ke numbers, pehli se aakhri tak (`sorted`).
- `first` aur `last`: us bus ka number jo sabse pehle (`min`) ya sabse baad (`max`) niklegi.

Koi bus wait na kare to `go`, `list`, `first` aur `last` `none` print karte hain.
