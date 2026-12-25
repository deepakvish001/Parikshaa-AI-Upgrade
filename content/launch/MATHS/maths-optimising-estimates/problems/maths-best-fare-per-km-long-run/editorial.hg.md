## Samasya

**Kam se kam `L` trips ke stretch ka sabse bada rupaye per kilometre nikaalo.**

```text
Input         Output
4 2           16 3
10 30 50 20
5 5 10 10
```

`L = 2` par trip 2 aur 3 me 15 km par 80 rupaye aate hain. Ye 16/3 hai, baaki har stretch se zyada.

## Samasya samjho

- Rate total rupaye bata total kilometre hai, single rates ka average nahi.
- Stretch `L` se lamba ho sakta hai, aur lamba wala behtar ho sakta hai.
- Jawab exact fraction hai, isliye decimal use nahi hote.

> **Note:** `n · L` karib 2 million hai, par saare stretches ek billion se zyada hain.

## Hal tak pahuncho

### Example 1: lamba stretch kyun jeet sakta hai

`L = 2` lo aur har 10 km par rupaye 100, 50, 100. Pehli do trips 20 km par 150 deti hain, yaani 7.5. Teeno 30 km par 250 deti hain, karib 8.33. Best stretch me 3 = 2L − 1 trips hain.

**Kyun ye example?** Yahi sabse lambi length hai jo kabhi chahiye, aur ek kam par rukne se ye chhoot jaati.

### Brute force

Har start aur har end try karo aur best fraction rakho. 50000 trips par karib 1.25 billion stretches hain.

### Optimal

`2L` ya zyada trips ka stretch lo. Use do hisson me kaato, dono me kam se kam `L` trips, totals a, b aur c, d. Poora rate (a+c)/(b+d), a/b aur c/d ka weighted mix hai, to dono se bada nahi ho sakta. Yaani behtar hissa utna hi accha hai, aur ye tab tak dohrao jab tak length `2L` se kam na ho. Har start se `2L − 1` tak ki length try karo. `money · bottom > top · road` 64-bit me compare karo, aur gcd se sirf ant me divide karo.

## Code likho

Input padho, `bestRate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-best-fare-per-km-long-ru-run]]

Time complexity O(n · L) hai aur extra space O(1) hai.

Aam galti: sirf theek `L` trips wale stretch dekhna, ya paas paas ke rates ko floating number se compare karna.

**Jude hue ratio ki value uske do hisson me se bade wale se badi nahi hoti.**
