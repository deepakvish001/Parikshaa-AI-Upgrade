## Samasya

**Har inspector ke liye wo pehla din nikaalo jab din s se uska count need tak pahunche.**

```text
Input       Output
4 3 3       2
1 2 5       2
2 4 1       -1
3 3 7
2 3 1 7
4 4 2 1
1 1 1 100
```

Beats 2 aur 3 ko din 1 par 5 complaints aur din 2 par 2 aur milti hain, to inspector 1 din 2 par 7 tak pahunchta hai.

## Samasya samjho

- Event apni range ke har beat me `w` jodta hai, to beats ki range ko `w` guna overlap milta hai.
- `s` se pehle ke din ginti me nahi.
- Din `m` par bhi kam ho to -1.

> **Note:** Totals sirf badhte hain, to "din d tak kaafi hai kya" pehle false phir true hota hai.

## Hal tak pahuncho

### Example 1: der se aane wala

Ek beat, events 10, 3, 3. Din 2 se join karne wale inspector ko need 6: din 2 se pehle total 10 hai, to use total 16 chahiye. Wo din 3 par milta hai.

**Kyun ye example?** Isse dikhta hai ki history sirf target badalti hai, aur kuch nahi.

### Brute force

Har inspector ke liye days alag replay karo. Ye 8000 guna 8000 steps hain, slow languages ke liye bahut zyada.

### Optimal

`F(d)` = din `d` tak inspector ke beats ka total. Uska count `F(d) - F(s-1)` hai, to use `F(d) >= need + F(s-1)` ka intezaar hai. Pehla sweep sabke liye `F(s-1)` nikaalta hai. Phir saare inspectors ko saath binary search karo: har round me har koi apne middle day ke baare me poochta hai; days ek baar do Fenwick trees se range add aur range sum ke saath replay hote hain; har din ke baad us din wale inspectors test hote hain. Lagbhag 13 rounds kaafi hain.

## Code likho

Input padho, `reachDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-joins-and-counts-com-run]]

Time complexity O((m + q) log n log m) hai aur extra space O(n + m + q) hai.

Aam galti: `F(s-1)` bhool jaana, ya use din `s` jodne ke baad lena.

**Late start ko bade target me badlo, phir sabko saath search karo.**
