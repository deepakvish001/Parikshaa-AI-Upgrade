## Samasya

**Line ko saath khade 2 ya 3 students ke kamron me aise kaato ki (sabse late minus sabse jaldi) ka jod sabse chhota ho.**

```text
Input            Output
5                58
20 50 52 53 80
```

Paanch students me ek kamra 2 ka aur ek 3 ka hota hai. Pair pehle rakho to cost 58, teen wala pehle rakho to 59.

## Samasya samjho

- Kamra line me saath khade students ka block hai, to sirf kaatne ki jagah chunni hai.
- Kamre ki trouble sirf uske sabse bade aur sabse chhote time par depend karti hai.
- Sirf ek student ko kamra nahi mil sakta, isliye `-1` sirf `n = 1` par aata hai.

> **Note:** 2 se upar har n ko 2 aur 3 ke jod me likha ja sakta hai.

## Hal tak pahuncho

### Example 1: chhe students

Times 7, 7, 30, 31, 31, 60 lo. best[0] = 0 aur best[1] impossible. best[2] = 0. best[3] = 23, teen ka ek kamra. best[4] = 1, do pairs. best[5] = best[3] + 0 aur best[2] + 1 me se sasta, yaani 1. best[6] = best[4] + 29 = 30 aur best[3] + 29 = 52 me se sasta, yaani 30.

**Kyun ye example?** Kisi kamre ka sasta hona is par depend karta hai ki wo peeche kya chhodta hai, aur table har length par dono choices dikhati hai.

### Brute force

Pehle kamre ke liye 2 ya 3 try karo, phir baaki ko usi tarah solve karo. Tareekon ki ginti exponential badhti hai, to 100000 students par ye bekaar hai.

### Optimal

Aakhri kamre ko dekho. Usme students `i-1, i` ya `i-2, i-1, i` hain. Uske pehle ek chhoti line hai jiska best jawab hame pata hai. To `best[i]` hai `best[i-2]` plus pair ki trouble aur `best[i-3]` plus teen ki trouble me se chhota. Table left se right bharo.

## Code likho

Input padho, `tripRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-trip-rooms-smallest-bed-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: left se greedy kamre chunna. Abhi ka sasta kamra aage mehenga kamra karwa sakta hai. Totals 64-bit me bhi rakho.

**Jab line ko chhote blocks me kaatna ho, to pucho ki aakhri block kya hai.**
