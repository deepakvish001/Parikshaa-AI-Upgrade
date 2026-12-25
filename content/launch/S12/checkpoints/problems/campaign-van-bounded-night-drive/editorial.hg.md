## Samasya

**Raat ki drive limits ke andar har din van ki jagah chuno taaki rallies se weighted doori sabse kam ho.**

```text
Input       Output
5           7
0 5
10 1 -2 3
4 2 -2 3
4 1 -2 3
4 3 -2 3
```

Pehli rally bhaari hai, to van 0 se shuru karke jitna ho sake chalti hai: 3, phir 4 par rehti hai. Sirf din 2 par 7 lagte hain.

## Samasya samjho

- Drive limit do dino ke farak par hai.
- Negative `lo` ya `hi` matlab peeche chalna.
- Shuruaat free hai.

> **Note:** Aaj ki best jagah aage aane wali rallies par depend karti hai.

## Hal tak pahuncho

### Example 1: bhaari doosra din

Rallies (0, weight 1) aur (10, weight 5), drive -2 se 2. Din 2 par 10 aur din 1 par 8 par khade hone ka loss 8 hai. Pehle 0 par khade hote to 5 · 8 = 40 lagta.

**Kyun ye example?** Isse dikhta hai ki aaj ki rally ke peeche bhaagna galat hai.

### Brute force

Har jagah ka best cost rakho. Jagahen crore kilometres me faili hain, to ye nahi chalega.

### Optimal

g(x) = x par khatam hone ka best cost. Ye convex aur piecewise linear hai. Raat ise window ke minimum me badalti hai, jisse minimum ke baayein wale break points lo se aur daayein wale hi se khisakte hain. Dono sides ko apne-apne shift wale heaps me rakho. w·|x - a| jodne par zyada se zyada w units weight minimum ke paar jaata hai, aur har move weight guna gap jawab me jodta hai.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campaign-van-bounded-night-dri-run]]

Time complexity O(n · w · log n) hai aur extra space O(n) hai.

Aam galti: jab weight kai break points tak pahunche tab sirf ek ko hilana.

**Chalti window wala convex cost = do heaps aur do shifts.**
