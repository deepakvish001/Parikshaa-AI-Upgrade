## Samasya

**n tak ke wo starts s gino jinke k lagataar tickets ka digit total m se divide hota hai.**

```text
Input      Output
6500 2 7   931
```

k = 2 aur m = 7 par book tab lucky hai jab s aur s + 1 ke digit sums ka jod 7 ka multiple ho. 6500 me se 931 starts par aisa hota hai.

## Samasya samjho

- Book `k` lagataar tickets hai, aur sirf uska start `n` tak hona chahiye.
- Total digits jodta hai, ticket numbers nahi.
- Books overlap karti hain, to har start alag gina jaata hai.

> **Note:** `k ≤ 1000` hai, isliye book ek hazaar ke block se agle block me zyada se zyada ek baar jaati hai.

## Hal tak pahuncho

### Example 1: hazaar paar karne wali book

s = 9998 aur k = 4 lo. Tickets 9998 se 10001 hain. Yahan h = 9 aur l = 998. Do tickets h = 9 wale hain, do h + 1 = 10 wale. h ka digit sum 9 se 1 ho jaata hai, yaani 1 - 9 · 1.

**Kyun ye example?** Isse dikhta hai ki agla high part kitna alag hoga, ye sirf ant ke 9 tay karte hain.

### Brute force

Saare tickets par window khiskao. n 10^18 ke paas ho to ye kabhi khatam nahi hota.

### Optimal

s = 1000h + l likho. Agar c tickets agle hazaar me girte hain, to total k · S(h), plus low parts ka sum, plus c · (1 - 9t) hai. Aakhri do sirf l aur t par depend karte hain. Har t ke liye limit se chhote h ko S(h) mod m se gino, digit strings ki table se. Phir classes ko l ki 1000 values ke histogram se jodo. Aakhri adhoora block seedha check karo.

## Code likho

Input padho, `luckyBooks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-ticket-books-digit-tot-run]]

Time complexity O(18 · (180 · m + 1000)) hai aur extra space O(18 · m + 1000) hai.

Aam galti: agle high part ka digit sum S(h) + 1 maan lena. h ke ant me 9 ho to ye galat hai.

**Bade range par chhoti window ek chhote low part aur ek sirf gine jaane wale high part me toot jaati hai.**
