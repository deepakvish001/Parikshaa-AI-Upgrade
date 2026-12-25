## Samasya

**Har trip ke liye wo sabse chhoti shuruaati load batao jisse end me kam se kam t eentein bachein.**

```text
Input       Output
3 4         0
5 -3 4      0
10 10 6     4
1 2
2 3
2 1 3 6
2 3 1 6
1 2 -8 10
2 1 3 5
```

Sample 1 me khaali truck yard 1 se 3 tak 5, 2, 6 hota hai, jo 6 tak pahunch jaata hai.

## Samasya samjho

- Yard pehle chadhata ya utaarta hai, phir load ko apni limit tak kaatta hai.
- Truck me kabhi negative eentein nahi hoti.
- Badlaav saare aane wale trips ke liye rehta hai.

> **Note:** Shuru me zyada eentein hone se end me kam kabhi nahi hoti.

## Hal tak pahuncho

### Example 1: floor wale do yards

Yard A me a = −9, h = 50, yard B me a = 3, h = 50 hai. 4 se shuru karo: A ke baad 0, B ke baad 3. 12 se shuru karo: A ke baad 3, B ke baad 6. To raasta x − 6 hai jiska floor 3 aur ceiling 50 hai.

**Kyun ye example?** Floor dikhata hai ki raasta sirf changes ka jod nahi hai.

### Brute force

Raaste par chalo aur start par binary search karo. Lambi line par 20000 trips me ye billions steps hai.

### Optimal

Ek yard x + a hai jo [0, h] me clamp hota hai. Aise do clamped shift ek ke baad ek phir ek clamped shift hote hain: shifts jodo aur pehle ke floor aur ceiling ko doosre se guzaro. Isliye segment tree har stretch rakh sakta hai, ek baar upar se neeche aur ek baar neeche se upar. Heavy-light decomposition har raaste ko O(log n) stretches deta hai; unhe driving kram me jodo. Phir f(x) ≥ t: hi < t ho to -1, lo ≥ t ho to 0, warna max(0, t − a).

## Code likho

Input padho, `answerTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:truck-bed-yards-smallest-start-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: upar jaane wale hisse ko neeche wale kram me jodna.

**Shift ka clamp phir shift ka clamp hi rehta hai, isliye poora path teen numbers me aa jaata hai.**
