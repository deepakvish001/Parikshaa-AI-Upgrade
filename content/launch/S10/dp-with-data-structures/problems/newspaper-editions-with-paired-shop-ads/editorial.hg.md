## Samasya

**List ko editions me aise kaato ki theek do advertisements wale shop-edition pairs sabse zyada hon.**

```text
Input         Output
6             3
1 2 1 2 1 1
```

Cut 1 2 1 2 | 1 1 pehle 2 point aur phir 1 point deta hai.

## Samasya samjho

- Har advertisement theek ek edition me hai.
- Kisi edition me teen ya zyada advertisements wali shop point nahi deti.
- Ek shop kai editions me point de sakti hai.

> **Note:** Edition bada hone par value gir sakti hai, to na lamba hamesha achha hai na chhota.

## Hal tak pahuncho

### Example 1: teesra advertisement

2 2 2 lo. Teeno ka ek edition 0 deta hai, par doosre ke baad kaatne par 1 milta hai.

**Kyun ye example?** Isse dikhta hai ki teesra advertisement point le jaata hai.

### Brute force

best[i] har start try karta hai aur peeche chalte hue shops ginta hai. 10^5 advertisements par ye karib 5 billion steps hai.

### Optimal

Slot j me best[j] plus edition j+1..i ki value rakho. Advertisement i aaye aur uski shop ki pichhli jagah p1, p2, p3 hon, to p1 se aage ke cuts ek hi copy dekhte hain, kuch nahi badalta. Cuts [p2, p1) ab do dekhte hain, to 1 jodo. Cuts [p3, p2) ab teen dekhte hain, to 1 ghatao. Neeche wale cuts pehle hi kam se kam teen dekh rahe the. best[i] sab slots ka maximum hai.

## Code likho

Input padho, `maxPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newspaper-editions-with-paired-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ghatana bhool jaana, ya range ka end ek se khiska dena.

**Har segment ki value nahi, naya element har cut point ki value kaise badalta hai wo dekho.**
