## Samasya

**Paise ko har likhawat mein padho, aur theek wahi rows batao jahan panne ka jod galat hai.**

```text
Input
1
{"opening": "₹1,200.00 Dr", "rows": [{"amount": "Rs.1,25,000.50", "balance": "126,200.50"}, {"amount": "(200.50)", "balance": "1,26,000 Dr"}, {"amount": "26,000 Cr", "balance": "₹ 1,00,100.00"}]}

Output
{"moved": 9880000, "wrong": [3]}
```

Pehle do balance sahi baithte hain. Teesra 100 rupees zyada hai, aur sirf wahi row batayi jaati hai.

## Samasya samjho

- Commas, `₹`, `Rs.` aur `/-` ki koi value nahi hai.
- Teen nishaan minus kehte hain, aur unme se ek kaafi hai.
- Galat row agli row ko galat nahi banati.

> **Note:** India mein `Cr` ka matlab crore bhi hota hai, jaise `1.2 Cr`. Ledger ke panne par wo credit hai. Har file ke liye pehle din ek baar pooch lo.

## Hal tak pahuncho

### Example 1: opening `50`, phir `(20) Cr` aur chhapa `70`, phir `Rs.5/-` aur chhapa `75`

Pehla amount minus 20 hai, isliye balance 30 hona chahiye. Panna 70 kehta hai: row 1 galat hai. Doosri row 70 se shuru hoti hai, aur 70 plus 5 hota hai 75, isliye sahi hai. `moved` minus 15 rupees hai, yaani -1500 paise.

**Kyun ye example?** Isme double minus hai, `/-` wala ant hai, aur galat row ke baad ek sahi row.

### Brute force

Nishaan ek-ek karke hatao, baaki exact decimals se padho, saare balances ki list banao aur har paas wala joda dekho.

### Optimal

Pehle `/-` hatao, phir minus ka sawaal `or` se ek hi baar poocho. Number ko uske pehle digit se dhoondo, taaki `Rs.` ka dot andar na aaye, aur paise ko do digits tak bharo. Aakhri chhape balance ke saath ek chakkar jaanch kar deta hai.

## Code likho

Input padho, `check_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · c) per page, r rows of c letters hai aur extra space O(1) besides the answer hai.

Aam galti: Har nishaan par sign palatna. Tab `(450.00) Cr` plus 450 ban jaata hai, aur panna 900 se galat hota hai.

**Poocho ki number minus hai ya nahi, ye nahi ki kitni baar.**
