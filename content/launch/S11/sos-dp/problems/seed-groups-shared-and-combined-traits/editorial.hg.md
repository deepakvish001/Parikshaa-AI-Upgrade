## Samasya

**Har order ke liye non-empty groups gino jinka AND theek x aur OR theek y ho.**

```text
Input   Output
3 4 2   2 1 1 1
1 3 2
0 3
1 3
3 3
1 1
```

Packets 1, 3 aur 2 hain. Shared 0 aur combined 3 ke liye dono nutrients kahin na kahin chahiye aur koi har jagah nahi. Packets 1 aur 2 ye karte hain, aur teeno saath bhi.

## Samasya samjho

- `x` group ka AND hai aur `y` uska OR.
- Group me kam se kam ek packet chahiye.
- Ginti modulo 1000000007 me hai, par 2 ki power asli packets ki ginti se banti hai.

> **Note:** Jab x me y ke bahar koi bit ho, to koi group match nahi karta.

## Hal tak pahuncho

### Example 1: ek nutrient aur teen packets

Packets 1, 1, 0 lo. Saare groups: 7. Jisme kisi packet me nutrient nahi: 1. Jisme sab me hai: 3. To mixed groups 7 - 1 - 3 = 3.

**Kyun ye example?** Yahi ek ghatana poora solution har nutrient ke liye dohrata hai.

### Brute force

Packets ka har group try karo. 100000 packets par ye namumkin hai. Har order ke liye alag inclusion exclusion bhi 3^12 per order leta hai.

### Optimal

Har nutrient ke liye match karne wala group teen states me se ek me hai: none, all, mixed. None ya all wala pattern aasaan hai: group tab fit hai jab har packet fit ho, to packets c gino aur 2^c - 1 lo. None, all aur free ke saare 3^m patterns ka c banao, none aur all ko free me jodkar. Phir har free digit ko mixed banao, none aur all ghata kar. Har order ek lookup hai.

## Code likho

Input padho, `exactGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seed-groups-shared-and-combine-run]]

Time complexity O(3^m · m + n + q) hai aur extra space O(3^m) hai.

Aam galti: sirf none wale groups ghatana, aur sab me nutrient wale groups chhod dena.

**AND aur OR dono fix hon to har bit ki teen states hain, to base 3 me socho.**
