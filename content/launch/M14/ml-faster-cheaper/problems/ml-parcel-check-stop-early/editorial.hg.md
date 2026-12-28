## Samasya

**Har parcel ke liye tay karo ki score kam se kam 0 hai ya nahi, diye gaye kram mein jitne kam sawaal ho sakein utne poocho, aur unhe gino.**

```text
Input      Output
1          1 0 1
3 3 3 -1   1 1 2
0 1 1
-5 5 0
2 -4 0
0 1 1
1 0 0
1 2 0
```

Sawaal 1 ka spread sabse bada hai, isliye wo pehle aata hai. Parcel 0 ko usse 5 milte hain, score 4 hota hai, aur baaki do use zyada se zyada 4 ghata sakte hain. Ant kam se kam 0 hai, isliye ek sawaal ke baad decision 1 hai.

## Samasya samjho

- Bache sawaalon ki limit unke apne sabse chhote aur sabse bade points hain, dono taraf ke liye ek number nahi.
- Kram ke liye spread zaroori hai, size nahi: jo sawaal hamesha 900 deta hai wo kuch nahi batata.
- `answers` table mein columns sawaal ke index se hain.

> **Note:** Decision hamesha wahi hota hai jo saare sawaalon se hota. Sirf mehnat bachti hai, quality nahi ghatti.

## Hal tak pahuncho

### Example 1: do sawaal

Start 1, sawaal 0 se -2 ya 2, sawaal 1 se 0 ya 1. Poochne se pehle ant -1 se 4 tak hai. Sawaal 0 se 2 mile: score 3 hai aur ant 3 se 4 tak. Ek ke baad 1 ke saath ruko.

**Kyun ye example?** Doosra sawaal sirf jod sakta hai, isliye yahan neeche wali limit hi kaam ki hai.

### Brute force

Har parcel ke har step par limits ke liye saare bache sawaal dobara dekho: score nikalne se `m` guna zyada kaam.

### Optimal

Limits saare parcels ke liye ek hi hain, isliye unhe ek baar banao: ghatte spread se sort karo aur sabse chhote aur sabse bade points ka peeche se running sum lo, ant mein 0. Saare parcels ke running score `m + 1` columns ki table hain, pehla column start hai. Columns mein limits jodo, jahan range ek hi taraf ho wahan nishaan lagao, aur har row ka pehla nishaan lo. Aakhri column mein nishaan hamesha hota hai.

## Code likho

Input padho, `settle_early` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m k + m log m + n m) hai aur extra space O(n m) hai.

Aam galti: Pehle sawaal ke baad se check shuru karna. Akela start hi sab tay kar sakta hai.

**Pata ho ki baaki zyada se zyada kya kar sakte hain, to pata hota hai ki wo kab bekaar hain.**
