## Samasya

**Machine ke mudne ke niyam follow karo aur saaf cells aur rukne wali cell batao.**

```text
Input   Output
3 4     10 2 1
....
.#..
....
```

Machine upar wali row saaf karti hai, right column se neeche aati hai, neeche wali row se wapas aati hai aur ek baar upar jaati hai. Us cell par koi side khuli nahi.

## Samasya samjho

- Preferred side sirf tab badalti hai jab machine mudti hai.
- Doosri side use karne ke baad preferred side sach me use hui side ka ulta hoti hai.
- Saaf cell bhi boxes ki tarah raasta rokti hai.

> **Note:** Ye seedha spiral nahi hai. Khuli jagah me jab dono side free hon, to preferred side aage ka poora raasta tay karti hai.

## Hal tak pahuncho

### Example 1: majboori wala turn

Preferred side right hai. Maan lo right side band hai, to machine left mudti hai. Nayi preferred side phir right hai, kyunki wo left ka ulta hai. Purani value flip karne par left aata, jo galat hai.

**Kyun ye example?** Sirf fallback turn par hi niyam ke do matlab alag hote hain.

### Brute force

Saaf cells ek list me rakho aur har baar dhoondo. 200000 cells par karib 10^10 comparisons.

### Optimal

Position, direction 0 se 3 aur preferred turn rakho. Pehle seedha, phir preferred side, phir doosri side try karo. Right turn direction me 1 jodta hai aur left turn 3, modulo 4. Har move ek nayi cell saaf karta hai, to loop zyada se zyada r·c baar chalta hai. Cell ko grid me mark karne se har check constant hai.

## Code likho

Input padho, `scrub` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:floor-scrubber-alternate-turns-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: turn ke baad preferred side bina soche flip karna, ya spiral ki tarah hamesha right rakhna.

**Simulation me poori state kuch variables me rakho aur har ek ko theek waise badlo jaise sentence kehta hai.**
