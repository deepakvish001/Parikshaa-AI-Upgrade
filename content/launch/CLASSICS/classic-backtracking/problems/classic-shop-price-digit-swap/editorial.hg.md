## Samasya

**Zyada se zyada ek do-digit swap se board ka number sabse bada banao.**

```text
Input   Output
2736    7236
```

`2736` me pehla digit 2 apne baad wale 7 se chhota hai, to 7 ko aage lana sabse achhi shuruaat hai.

## Samasya samjho

- Zyada se zyada ek swap, to koi swap na karna bhi allowed hai.
- Sabse left digit ka vazan sabse zyada hai, to jitni pehli position ho sake use sudhaaro.
- Aage laane wala digit repeat ho to kaunsi copy lete ho, isse jawab badalta hai.

> **Note:** Number string me diya hai kyunki usme 100000 digits tak ho sakte hain.

## Hal tak pahuncho

### Example 1: repeat hota sabse bada digit

`3434` ke liye: pehle 3 ke baad 4 hai. Do 4 jagah 1 aur 3 par hain. Aakhri wala lo to `4433` milta hai, pehla lo to sirf `4334`.

**Kyun ye example?** Isse dikhta hai ki sabse right copy kyun jeetti hai.

### Brute force

Saari position jodiyan try karke strings milao. 100000 digits par karib paanch billion jodiyan hain.

### Optimal

Right se left chalo aur ab tak ke sabse bade digit ki jagah rakho; barabari par pehle wali hi rakho, wahi sabse right hai. Jab koi digit us sabse bade se chhota ho, to jodi yaad rakho. Aakhri yaad rakhi jodi ki position sabse left hoti hai. Use swap karo.

## Code likho

Input padho, `bestPrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shop-price-digit-swap-run]]

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: sabse bade digit ki pehli copy lena, ya sirf pehli tile check karna.

**Sabse left kamzor digit ko sabse door wale best digit se theek karo.**
