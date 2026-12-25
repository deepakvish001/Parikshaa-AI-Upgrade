## Samasya

**Har shift me board t baar badhta hai, har bulb ke badlaav ki cost jodo.**

```text
Input      Output
3 2        113
1 10 100   111
2 3
7 1
```

2 se board 3, 4 aur 5 dikhata hai. Bulb 0 teen baar, bulb 1 ek baar aur bulb 2 ek baar badalta hai, yaani 3 + 10 + 100 = 113.

## Samasya samjho

- Cost har badlaav par lagti hai, to jo bulb jal kar phir bujhe wo do baar deta hai.
- Sabse bade number ke baad board 0 par jaata hai aur ginti chalti rehti hai.
- `t` board ki kul pictures se bahut bada ho sakta hai.

> **Note:** Har shift ka jawab alag se hai; agli shift me kuch nahi jaata.

## Hal tak pahuncho

### Example 1: wrap hone wali shift

2 bulbs lo jinki cost 4 aur 9 hai, 3 se shuru karke 3 baar badhao: 0, 1, 2. Bulb 0 har step par badalta hai, 3 baar. Bulb 1, 0 aur 2 par badalta hai, 2 baar. Total 3·4 + 2·9 = 30. Formula se a+t = 6, to bulb 0 ko 6 - 3 = 3 aur bulb 1 ko 3 - 1 = 2.

**Kyun ye example?** Ye 0 par wapas jaane wale step se guzarta hai, jahan kai solutions badlaav kho dete hain.

### Brute force

Number ko ek ek step badhao aur dono pictures milaao. t jab 4·10^15 tak ho to ye kabhi khatam nahi hota.

### Optimal

Bulb 0 har step par badalta hai. Bulb 1 tab badalta hai jab number even bane. Aam taur par bulb `i` theek tab badalta hai jab naya number `2^i` ka multiple ho, aur 0 par wapas jaate waqt bhi ye sach hai, kyunki `2^B` aise har power ka multiple hai. `a+1` se `a+t` tak `2^i` ke multiples `((a+t) >> i) - (a >> i)` hain. Ise `cost[i]` se guna karke saare bulbs par jodo. Total 64-bit rakho.

## Code likho

Input padho, `bulbUnits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-bulbs-battery-units-run]]

Time complexity O(q · B) hai aur extra space O(1) hai.

Aam galti: sirf pehli aur aakhri picture milaana, ya ginne se pehle `a+t` ko board tak kaat dena.

**Har bit ko alag gino, poori range par ek saath.**
