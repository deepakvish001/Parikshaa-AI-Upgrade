## Samasya

**Un sprinters ko gino jinki jagah har haal me same rehti hai, asli times jo bhi hon.**

```text
Input   Output
4       2
16 1
10 1
30 3
15 2
```

Ranges 13 se 17 aur 15 se 17 overlap karti hain, to unka order tay nahi. Ranges 9 se 11 aur 27 se 33 akeli hain, isliye jawab 2 hai.

## Samasya samjho

- Har sprinter `t - e` se `t + e` tak ki ek closed range hai.
- Ek common point se tie ya koi bhi order mumkin hai, to jagah badal sakti hai.
- Left ends negative bhi ho sakte hain.

> **Note:** Agar kisi range ka kisi aur se koi common point nahi, to har doosra sprinter pakka tez hai ya pakka dheema.

## Hal tak pahuncho

### Example 1: ek lambi range jo chhoti range ke peeche chhup jaati hai

Ranges 1 se 20, 3 se 4, 8 se 9 aur 25 se 26 lo. Pehli range ke baad sabse door right end 20 hai, to 3 se 4 aur 8 se 9 akeli nahi hain, chahe wo aapas me na milti hon. Sirf 25 se 26, 20 ke baad shuru hoti hai, to jawab 1 hai.

**Kyun ye example?** Range 8 se 9 akeli lagti hai agar use sirf padosi se milaao.

### Brute force

Har do ranges ko compare karo aur bina overlap wale sprinters rakho. 40000 sprinters par ye lagbhag 1.6 billion comparisons hain, bahut slow.

### Optimal

Left end se sort karo. Current range se pehle wali sab pehle shuru hoti hain, to unme se koi overlap tabhi karti hai jab unka sabse bada right end iske left end tak pahunche. Baad wali ranges der se shuru hoti hain, aur unme pehli sabse jaldi, to us taraf sirf agla left end dekhna hai.

## Code likho

Input padho, `certainPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:certain-places-with-blurry-rac-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf pichhli range se compare karna, ya `<=` lagana jisse chhoone wali ranges alag gini jayein.

**Left end se sort karne ke baad right ends ka running maximum left ki saari baat yaad rakhta hai.**
