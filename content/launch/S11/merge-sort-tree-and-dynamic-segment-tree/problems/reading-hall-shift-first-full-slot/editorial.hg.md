## Samasya

**Slot l se shuru hone wali har shift ke liye pehla slot batao jahan uska counter c tak pahunche.**

```text
Input           Output
6 5             3
3 -1 4 -2 5 1   -1
2 1 6           5
2 4 5           3
1 4 2
2 4 5
2 1 6
```

Pehli shift 3, 2, 6 ginti hai aur slot 3 par rukti hai. Doosri slot 4 se shuru hoti hai aur -2, 3, 4 dekhti hai, to jawab -1 hai. Slot 4 me 2 aane ke baad wahi shift 2, 7 dekhti hai aur slot 5 par rukti hai.

## Samasya samjho

- Counter ek shift ka apna hai aur slot `l` par 0 se shuru hota hai.
- Sirf wo pehla slot matter karta hai jahan wo `c` tak pahunche, chahe baad me phir gir jaaye.
- Type 1 events register badalte hain aur kuch print nahi karte.

> **Note:** Counter neeche bhi ja sakta hai, isliye `l..r` ke sums badhte kram me nahi hote.

## Hal tak pahuncho

### Example 1: ek block jo beech me uthta hai

Ek block me 4, -1, 5, -9 hain. Uska total -1 hai. Uski shuruaaton ke total 4, 3, 8, -1 hain, to best 8 hai. Jo shift count 2 lekar aati hai aur use 11 chahiye, wo block chhod deti hai, kyunki 2 + 8 sirf 10 hai, aur count 1 lekar nikalti hai. Jise 10 chahiye use andar jaana padta hai.

**Kyun ye example?** Sirf total dekhte to block ke beech ka 8 wala peak chhup jaata.

### Brute force

Har shift me slots ek ek karke jodo. 30000 slots par 30000 shifts yaani karib 900 million steps.

### Optimal

Counter kisi block ke andar c tak tabhi pahunchta hai jab block se pehle ka count plus block ka best prefix kam se kam c ho. Segment tree har node ka total aur best rakhta hai; parent ka best, left ke best aur left total plus right best me se bada hai. l se n tak ko cover karne wale O(log n) blocks left se right lo. Jo c tak nahi pahuncha sakta use chhodo aur total jodo. Pehle layak block me neeche utro: left child pahuncha sakta hai to left, warna uska total jodkar right.

## Code likho

Input padho, `firstFullSlot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reading-hall-shift-first-full-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: range sum par binary search se end dhoondhna, jo maanta hai ki sum sirf badhta hai.

**Pehli crossing dhoondhne ke liye har block ka sabse ooncha point rakho, sirf uska ant nahi.**
