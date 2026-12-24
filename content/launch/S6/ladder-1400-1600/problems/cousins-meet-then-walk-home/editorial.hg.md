## Samasya

**Cousins milein aur phir gate tak saath pahunchein, iske kam se kam minute batao.**

```text
Input   Output
1 5 3   6
A.G.B
```

A aur B dono gate se 2 moves door hain, to 3 minute per move se dono minute 6 par pahunchte hain. Kahin aur milna tez nahi.

## Samasya samjho

- Akele ek move `k` minute ka hai; saath me 1 ka.
- Dono ek saath chalte hain, to milne me zyada moves wale jitna time lagta hai.
- Rukna allowed hai, to jaldi pahunchne ka koi extra kharcha nahi.

> **Note:** Milne ki cell tum chunte ho. `k` barabar 1 ho to gate bhi utni hi achhi jagah hai.

## Hal tak pahuncho

### Example 1: ek common gali

Ek row `A.B..G` lo aur `k` barabar 4. A gate se 5 moves door hai aur B 3. Gate par milna 4 guna 5, yani 20 leta hai. B ki cell par milein to A ko 2 moves, 8 minute, phir 3 minute saath, kul 11. Beech me milein, dono ka ek ek move, to 4 plus 4, yani 8.

**Kyun ye example?** Isse dikhta hai ki akele chalna dheema ho to jaldi milna fayde ka hai.

### Brute force

Har khuli cell ko meeting jagah maan kar wahan se search karo. 90000 cells par 90000 searches, har ek 90000 cells ki.

### Optimal

Raasta ulta bhi chala ja sakta hai, to cell se A tak ke moves A se cell tak ke moves ke barabar hain. A se ek, B se ek aur gate se ek search. Ab har cell ke teen numbers hain. Koi ek na ho to wo cell kaam ki nahi. Warna kharcha `k` guna pehle do ka bada, plus teesra hai. Saari cells me sabse chhota lo, ya teeno wali koi cell na ho to -1. Sabse bada kharcha bhi 32-bit limit se bahut neeche rehta hai.

## Code likho

Input padho, `leaveTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cousins-meet-then-walk-home-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: dono cousins ko seedha gate bhej dena, jisse saath chalne ki tezi chhoot jaati hai.

**Har fixed point se ek search, phir har cell ko constant time me parkho.**
