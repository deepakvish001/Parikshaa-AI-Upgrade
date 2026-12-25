## Samasya

**`B` rupayon me deewar ke saath poori sides wala sabse bada plot fence karo, aur sabse chhota best `x` batao.**

```text
Input    Output
1        25 5
20 2 1
```

Paisa `2x + 2y <= 20` hai, yaani `x + y <= 10`, aur product 5 aur 5 par sabse bada hota hai.

## Samasya samjho

- `x` wo ek lambi side hai jis par fence lagta hai, `y` har chhoti side.
- Do chhoti sides ke liye `y` ke har metre par `2q` lagta hai.
- `0 0` ka matlab 1 by 1 plot bhi bahut mehenga hai.

> **Note:** `B` 6 billion tak hai, isliye har `x` try karna slow hai.

## Hal tak pahuncho

### Example 1: alag alag daam

`B = 30`, `p = 3`, `q = 2` lo. To `3x + 4y <= 30`. `x = 4` par `y = 4`, area 16. `x = 5` par `y = 3`, area 15. `x = 6` par `y = 3`, area 18. `x = 7` par `y = 2`, area 14. Best `x = 6` hai.

**Kyun ye example?** Beech `x = 5` hai, phir bhi `x = 6` jeetta hai kyunki paisa waste nahi hota.

### Brute force

Har `x` try karo, sabse bada `y` lo, best rakho. Sasta fence ho to billions of steps.

### Optimal

`Q = 2q` likho. Fraction allowed ho to `px` aur `Qy` ka sum `B` tak hai, aur product tab sabse bada jab dono `B/2` hon, yaani `x0 = B/(2p)`. Poore metres me kuch paisa waste hota hai, jo badalta rehta hai. Par `x` aur `x - Q` ek jitna waste karte hain: `y` theek `p` badhta hai. Naya area purane me `px - Qy - pQ` jodne se milta hai, jo `x > x0 + Q` par positive hai. `x < x0 - Q` par upar ki taraf yahi step kaam karta hai. To har best `x`, `x0` ke `Q` andar hai, aur hum sirf wahi try karte hain, zyada se zyada lagbhag 4000.

## Code likho

Input padho, `bestPlot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-biggest-plot-along-canal-run]]

Time complexity O(q) for one farmer hai aur extra space O(1) hai.

Aam galti: sirf `x0` ke bagal ke do numbers dekhna, ya 32 bits me multiply karna.

**Real number wala jawab batata hai kahan dekhna hai; chhota sa proof batata hai kitni door tak.**
