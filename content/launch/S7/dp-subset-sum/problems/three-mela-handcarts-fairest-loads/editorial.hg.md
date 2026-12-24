## Samasya

**Saari boriyan teen thelon par aise rakho ki sabse bhaari aur sabse halke ka antar sabse kam ho.**

```text
Input       Output
5           3
8 7 6 5 3
```

8, 7, 6, 5 aur 3 ke liye best load 8, 10 aur 11 hain, antar 3.

## Samasya samjho

- Har bori load honi hai.
- Thela khaali reh sakta hai.
- Sirf sabse bhaari aur sabse halke ka antar print karna hai.

> **Note:** Do groups me ek number kaafi tha. Teen groups me do numbers chahiye, teesra total se nikalta hai.

## Hal tak pahuncho

### Example 1: aisa case jahan halke thele ko pehle bharna fail hota hai

Boriyan 5, 5, 4, 4, 3, 3, 3 lo, total 27. Agli sabse bhaari bori sabse halke thele ko do to load 11, 8, 8 bante hain, antar 3. Par 5 + 4, 5 + 4 aur 3 + 3 + 3 se 9, 9, 9 banta hai, antar 0.

**Kyun ye example?** Isse dikhta hai ki greedy choice load ko jaldi phasa sakta hai.

### Brute force

40 boriyon me har ek ke liye teen thele, yaani 3^40 loadings.

### Optimal

Pehle do thelon ke kaun se pairs `(a, b)` possible hain, rakho. `(0, 0)` se shuru karo. `x` kg ki bori teesre thele par jaaye to pair wahi, pehle par jaaye to `(a + x, b)`, doosre par to `(a, b + x)`. Saari boriyon ke baad teesra load total minus `a` minus `b` hai. Har possible pair dekho aur sabse chhota antar rakho. Total zyada se zyada 1200 hai, to table me karib 14 lakh jagah hain. Har `a` ke liye bits ki row ise tez karti hai.

## Code likho

Input padho, `smallestSpread` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-mela-handcarts-fairest-l-run]]

Time complexity O(n · S²), S is the total weight hai aur extra space O(S²) hai.

Aam galti: pehle ek thele ko total ke teesre hisse ke paas fix karna, phir baaki baantna.

**Teen groups me do load track karo aur teesra total se lo.**
