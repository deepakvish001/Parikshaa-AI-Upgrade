Late buses depot par wait karti hain. Har bus ka number `no` hai, `late` minutes hain, aur `riders` jo uska wait kar rahe hain.

**Class `Bus` likho** jisme `Bus(no, late, riders)`, attribute `no`, aur aisa order ho ki `a < b` ka matlab ho "`a` ko `b` se pehle nikalna hai":

1. Jo bus **zyada** late hai wo pehle nikalti hai.
2. Barabar late hon to **zyada** riders wali pehle.
3. Dono barabar hon to **chhota** number pehle.

Class ke aas paas ka program likha hua hai. Wo `<` ko `heapq`, `sorted`, `min` aur `max` se use karta hai, aur `q` commands chalata hai:

- `add no late riders`: bus depot mein aati hai. `ok` print hota hai. Do waiting buses ka number same nahi hota.
- `go`: pehli bus nikalti hai (`heappop`). Uska number print hota hai.
- `list`: saari waiting buses ke numbers, pehli se aakhri tak (`sorted`).
- `first` aur `last`: us bus ka number jo sabse pehle (`min`) ya sabse baad (`max`) niklegi.

Koi bus wait na kare to `go`, `list`, `first` aur `last` `none` print karte hain.
