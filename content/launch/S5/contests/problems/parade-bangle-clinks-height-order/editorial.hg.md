## Samasya

**Height order tak jaate hue jo pair ek doosre ko paar karte hain, un sab ka `b[i] * b[j]` jodo.**

```text
Input   Output
3       9
5 2 4
3 2 1
```

Sample 1 me sirf sabse lamba dancer galat jagah hai aur peeche ke dono ko paar karta hai.

## Samasya samjho

- Jis pair me lamba aage hai use paar karna hi padega.
- Jo pair order me hai, ya barabar height ka hai, use kabhi nahi.
- Kam se kam moves me har galat pair theek ek baar paar karta hai.

> **Note:** Total lagbhag 2.5 * 10^15 tak ja sakta hai, to 64-bit number lo.

## Hal tak pahuncho

### Example 1: do-do dancers ki do halves

Heights `4 6 | 3 5`, chudiyan `2 1 | 3 2`. Height 3 pehle jaata hai aur dono left dancers ko paar karta hai: `3 * (2 + 1) = 9`. Phir 4. Height 5 sirf 6 ko paar karta hai: `2 * 1 = 2`. Halves ke andar kuch galat nahi, to total 11.

**Kyun ye example?** Isse dikhta hai ki ek right dancer ko kai left dancers ke saath sum se ek hi baar me nipta sakte hain.

### Brute force

Har pair check karo. 70000 dancers par ye lagbhag 2.5 billion pairs hain.

### Optimal

Har galat order wala pair theek ek baar paar karta hai, aur sirf galat padosiyon ko swap karne se yahi hota hai. Height se merge sort karo aur abhi tak na rakhe gaye left dancers ki chudiyon ka sum rakho. Right dancer unse pehle rakha jaaye to uski chudiyan times wo sum jodo. Barabar height par left wala lo.

## Code likho

Input padho, `totalClinks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parade-bangle-clinks-height-or-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar height ko bhi paar karne wala pair ginna.

**Weighted ulte pair: merge sort karo aur count nahi, sum saath rakho.**
