## Samasya

**Kaunsa wrapper kisi function ke arguments kai calls mein jama karke, kaafi hote hi use chalata hai?**

```text
Input   Output
3 5     wait
0 1 5   wait
1 1 2   12
2 1 1   wait
1 1 7   22
3 1 1
```

Function 1 ke paas sirf number 5 hai. Wo do baar use hota hai, pehle 2 ke saath aur baad mein 7 ke saath, aur dono shakhayein ek doosre ko nahi dekhti.

## Samasya samjho

- `fn.length` batata hai ki `fn` ke kitne parameters hain, isliye wrapper ko alag number nahi chahiye.
- `wait` print hone ka matlab function lauta; wo store hota hai aur baad mein kabhi bhi call ho sakta hai.

> **Note:** ek call zero, ek, ya zaroorat se zyada arguments la sakti hai.

## Hal tak pahuncho

### Example 1: ek shuruaat se do order

`k = 3` lo aur pehla tukda 4. Intezaar karte function A ke paas `[4]` hai. A ko 1 dene se B milta hai jiske paas `[4, 1]` hai. A ko 9 dene se C milta hai jiske paas `[4, 9]` hai; A ke paas ab bhi `[4]` hai. C ko 2 dene par `fn` chalta hai: `4 + 18 + 6 = 28`.

**Kyun ye example?** agar A apni hi list mein push karta, to C ke paas `[4, 1, 9]` hota aur wo jaldi jawab de deta.

### Brute force

Bahar argument lists ki table rakho aur har call par row haath se copy karo. Chal jaata hai, par row numbers har jagah dhone padte hain; closure ye kaam khud karta hai.

### Optimal

Helper `collect(got)` naye arguments wala function lautata hai. Wo function `all = got.concat(more)` banata hai. Agar `all.length >= fn.length` to `fn(...all)` lautata hai, warna `collect(all)`. `curry(fn)` bas `collect([])` hai. Har intezaar karta function naya closure hai jiska apna `got` hai, jise koi nahi badalta, isliye dobara use safe hai.

## Code likho

Input padho, `curry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(q * k) hai.

Aam galti: `push` se ek shared array mein jama karna; pehla use sahi lagta hai aur usi function ka doosra use galat hota hai.

**Jis closure ko koi dobara call kar sakta hai, uski rakhi cheez mat badlo.**
