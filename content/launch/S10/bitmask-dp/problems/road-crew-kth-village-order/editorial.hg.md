## Samasya

**Saare sahi jodne ke kram dictionary order me likhe hon, to number k wala batao.**

```text
Input   Output
4 3 3   3 2 4
1 2
1 3
2 4
```

Sahi kram 2 3 4, 2 4 3 aur 3 2 4 hain, to number 3 wala 3 2 4 hai.

## Samasya samjho

- Gaon tab allowed hai jab uska kisi bhi jude gaon tak track ho, sirf aakhri wale tak nahi.
- Agar koi gaon town se pahuncha hi nahi ja sakta, to koi plan nahi.
- Saare tracks hon to 18! plans hain, karib 6 quadrillion.

> **Note:** k plans ki ginti se bahut bada ho sakta hai; tab jawab -1 hai.

## Hal tak pahuncho

### Example 1: town aur uske aas-paas teen gaon

Town ko gaon 2, 3 aur 4 se jodo aur plan 4 maango. 2 se shuru karne par baaki do gaon kisi bhi kram me: 2 plan. 4 bada hai, to unhe chhodo aur k = 2 rakho. 3 se shuru hone wale bhi 2 plan hain, aur k = 2 isme aata hai. Ab gaon 2 ka 1 plan hai, to use chhodo aur k = 1 rakho. Gaon 4 aata hai, phir gaon 2. Plan 3 4 2 hai.

**Kyun ye example?** Isme dikhta hai ki plans ke poore block bina likhe chhod diye jaate hain.

### Brute force

Plans kram se banao aur k tak gino. Ye 10^15 se zyada plans ho sakte hain.

### Optimal

Aage kya ho sakta hai ye sirf is par depend karta hai ki kaunse gaon jude hain. Isliye `ways[set]` har allowed v ke `ways[set + v]` ka jod hai, aur poore set ka ek tareeka hai. Sets sirf 2^19 hain. Phir plan mahina-mahina banao: allowed gaon chhote se bade dekho; agar k, v ke block se bada hai to block ghatao, warna v lo.

## Code likho

Input padho, `kthPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:road-crew-kth-village-order-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: ye maan lena ki har choice ke completions barabar hain. Tracks ki wajah se blocks ka size bahut alag hota hai.

**k-wan object dhoondhne ke liye gino ki har shuruaat se kitne bante hain, aur blocks kood jao.**
