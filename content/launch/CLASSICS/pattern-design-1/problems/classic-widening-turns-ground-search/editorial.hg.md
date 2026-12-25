## Samasya

**Har tile us kram me likho jisme bahar ki taraf ghoomta walk us tak pehli baar pahunchta hai.**

```text
Input     Output
3 3 2 2   2 2
          2 3
          3 3
          3 2
          3 1
          2 1
          1 1
          1 2
          1 3
```

Sides ki length 1, 1, 2, 2 aur 3 hai. Pehli chaar beech wali tile ke chaaron taraf ek chakkar lagati hain, aur aakhri top row utha leti hai.

## Samasya samjho

- Walk right, down, left, up mudta hai, phir wahi dohraata hai.
- Har doosri side ke baad side ki length 1 badhti hai.
- Maidan ke bahar wali jagah print nahi hoti, par walk wahan se guzarta hai.

> **Note:** Koi side kisi pehle visit ki hui tile par dobara nahi aati, to kuch mark karne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: sirf ek row

3 tiles ki 1 row lo aur column 2 se shuru karo. Right 1 se column 3 milta hai. Down 1 aur left 2 row 1 ke bahar hain. Up 2 column 1 se guzarta hai aur apne doosre step par use paata hai. Kram hai columns 2, 3, 1.

**Kyun ye example?** Zyaadatar walk bahar hai, aur lambe patle maidan par time yahin barbaad hota hai.

### Brute force

Ek ek step chalo aur tile par khade ho to print karo. 1 by 100000 ke maidan par lagbhag 10 billion steps lagte hain, bahut slow.

### Optimal

Har side ek seedha segment hai. Agar uski row (ya column) maidan ke bahar hai to kuch nahi milta. Warna uski tiles ek range banati hain, jo kinaron ke saath `max` aur `min` se nikalti hai. Range ko chalne ki direction me likho, phir side ke end par chale jao. Lambi taraf ki har unit par lagbhag chaar hi sides hoti hain.

## Code likho

Input padho, `searchOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-widening-turns-ground-run]]

Time complexity O(r · c + max(r, c)) hai aur extra space O(r · c) hai.

Aam galti: side ki length maidan ki lambi side tak pahunchte hi walk rok dena. Kinare ke paas se shuru karne par lagbhag dugni lambi sides chahiye.

**Jab walk zyaadatar board ke bahar ho, to ek ek step nahi, poore segment sambhalo.**
