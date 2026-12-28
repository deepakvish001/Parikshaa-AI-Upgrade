## Samasya

**Model ke misses ko square ya plain costs mein badlo, rows ko weight do, aur sab costs, unka sum ya weighted mean return karo.**

```text
Input           Output
2               4.750000
3 square mean   1.000000 6.000000 0.000000
4 10 6
5 7 6
1 2 1
3 plain none
4 10 6
5 7 6
1 2 1
```

Misses 1, -3 aur 0 ke squares 1, 9 aur 0 hain. Weights 1, 2 aur 1 ke saath kul cost 19 hai, aur weights ka sum 4 hai, isliye mean 4.75 hai.

## Samasya samjho

- `guess` ek column hai jiska shape `(n, 1)` hai, baaki dono arrays flat hain.
- Weight taiyaar cost se guna hota hai, miss se nahi.
- `none` har row ka ek number rakhta hai.

> **Note:** Square ek bade miss ko kai chhote misses se kahin zyada saza deta hai. Plain miss barabar raftaar se badhta hai, isliye ek ajeeb pot poore bill par kabza nahi kar sakta.

## Hal tak pahuncho

### Example 1: do pots, ek zaroori

Targets 10 aur 20, guesses 12 aur 25, weights 3 aur 1. Misses 2 aur 5 hain. Square costs 12 aur 25 hain, sum 37 aur mean 37 / 4 = 9.25. Plain costs 6 aur 5 hain, sum 11 aur mean 2.75.

**Kyun ye example?** Door wala pot square bill mein zyada aur plain bill mein kam cost karta hai, jabki uska weight dono mein same hai.

### Brute force

Rows par loop chalao aur har weighted cost aur har weight jodte jao. Ye sahi hai aur `n` steps leta hai, lekin har step slow Python mein chalta hai.

### Optimal

Pehle guesses ko flatten karo, taaki har row ka miss ek number ho. Phir uska square lo ya sign hatao, aur weights se guna karo. Yehi weighted costs `none` ka jawab hain. `sum` ke liye unhe jodo, aur `mean` ke liye total weight se divide karo, ya total 0 ho to 0 return karo.

## Code likho

Input padho, `miss_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `(n, 1)` mein se `(n,)` ghatana. NumPy koi error nahi deta: wo `n` by `n` table banata hai jisme har guess har target se milta hai, aur uska mean normal loss jaisa dikhta hai.

**Shapes milao, costs row by row nikaalo, aur unhe bilkul ant mein jodo.**
