## Samasya

**Kai gaon ke liye do booth se barabar Manhattan distance wale ghar gino.**

```text
Input         Output
2             9
4 4 1 1 3 3   4
6 3 1 0 5 2
```

Pehle gaon me dono farak 2 hain. Booths ke beech diagonal (2, 2) deta hai, (1, 3) aur (3, 1) uske sire hain, aur har sire ke aage sire samet poora 2 by 2 corner block tied hai. Kul 1 + 4 + 4 = 9 bante hain.

## Samasya samjho

- Distance galiyon par naapa jaata hai, seedhi line me nahi.
- Sirf gaon ke andar ke ghar gine jaate hain.
- Jawab 10^18 ke paas tak ja sakta hai.

> **Note:** 64-bit integers lo; JavaScript me products ke liye BigInt chahiye.

## Hal tak pahuncho

### Example 1: tirchhe booths ki jodi

w = 8, h = 4 aur booth (1, 1) aur (5, 3) lo, to dx = 4 aur dy = 2. Sum 6 even hai. y ka farak -2 se 2 tak hai, to sirf column 2, 3 aur 4 use kaat sakte hain. Column 3 me y = 2 chahiye: ek ghar. Column 4 me y 0 se 1: 2 ghar. Column 2 me y 3 se 4: 2 ghar. Ginti 1 + 2 + 2 = 5 hai.

**Kyun ye example?** Isse shape dikhta hai: ek chhota diagonal aur dono siron par seedhi poonch.

### Brute force

Har ghar check karo. Gaon me 10^18 ghar ho sakte hain, to sirf chhote gaon chalte hain.

### Optimal

Shart ko f(x) = -g(y) likho, jahan f(x) = |x - ax| - |x - bx| aur g y ke liye waisa hi hai. Dono booths ke bahar flat hain aur beech me har step par 2 badhte hain. Axes swap karo taaki dx ≥ dy ho, aur mirror karo taaki dono badhte hon. dx + dy odd ho to 0. dy 0 ho to ek poora column tied hai. Warna dy - 1 diagonal ghar hain. dx > dy ho to ay + 1 aur h - by + 1 gharon ki do seedhi poonch jodo; dx = dy ho to unki jagah inhi heights aur ax + 1 aur w - bx + 1 width ke do corner rectangles jodo.

## Code likho

Input padho, `tiedHouses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:houses-equally-far-from-two-bo-run]]

Time complexity O(1) per village hai aur extra space O(1) hai.

Aam galti: ye bhool jaana ki barabar farak par sirf line nahi, poore area tied hote hain.

**Ginne se pehle symmetric cases ko ek me mod do.**
