## Samasya

**Wo rooms gino jinke doors padosiyon ke average se zyada hain.**

```text
Input   Output
4 4     1
1 2
1 3
2 3
1 4
```

Room 1 ke 3 doors hain aur padosiyon ke 2, 2 aur 1, yaani average 5/3. To wo gina jaata hai. Rooms 2 aur 3 ke 2 doors hain aur average 2.5, aur room 4 ka 1 door hai aur average 3.

## Samasya samjho

- Room ke doors uski degree hain.
- Average sirf padosi rooms ka hota hai.
- Average ke barabar hona nahi ginta.

> **Note:** `d` padosi aur sum `s` ho to `d > s / d` aur `d * d > s` ek hi baat hai.

## Hal tak pahuncho

### Example 1: do leaves aur ek bridge wala graph

Corridors 1-2, 1-3 aur 3-4 lo. Doors 2, 1, 2, 1 hain. Room 1 ka padosi sum 1 + 2 = 3 hai, aur 2 * 2 = 4 bada hai, to gina jaata hai. Room 3 ka sum bhi 3 hai. Rooms 2 aur 4 me 1 * 1 ke saamne 2 hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki har room ka ek sum hai, jo har corridor ke dono siron se banta hai.

### Brute force

Har room ke padosi saare corridors me dhoondho aur unke doors ke liye phir dhoondho. Sabse bade size par ye arabon steps hain.

### Optimal

Pehla pass: doors gino. Doosra pass: har corridor `u v` ke liye `v` ke doors `u` ke sum me jodo aur ulta bhi. Phir har room ke liye `d * d > s` check karo. Bina door wale room me `0 > 0` hota hai, jo false hai. Square 10^10 tak ja sakta hai, to 64-bit numbers lo.

## Code likho

Input padho, `busyRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rooms-busier-than-their-neighb-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: average ke liye integer division lagana, ya `d * d` ko 32-bit int me rakhna.

**Average se exact compare karne ke liye cross-multiply karo.**
