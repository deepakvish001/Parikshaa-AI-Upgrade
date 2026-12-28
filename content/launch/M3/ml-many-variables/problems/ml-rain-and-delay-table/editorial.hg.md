## Samasya

**Dinon ke counts ki ek table se joint table, dono shares ki lists, aur har baarish level ke andar deri ke hisse nikalo.**

```text
Input   Output
1       0.300000 0.150000 0.050000
2 3     0.100000 0.200000 0.200000
6 3 1   0.500000 0.500000
2 4 4   0.400000 0.350000 0.250000
        0.600000 0.300000 0.100000
        0.200000 0.400000 0.400000
```

Table mein 20 din hain, isliye 6 din poore ka 0.3 bante hain. Row 1 ke andar sirf 10 din hain, isliye wahi 6 din 0.6 ban jaate hain.

## Samasya samjho

- Joint table ke saare cells ka sum 1 hota hai.
- Aakhri table mein jo row dikhi hai, uska apna sum 1 hota hai.
- Bina dinon wali row mein divide karne ko koi group nahi, isliye rule use 0 rakhta hai.

> **Note:** Baarish pata ho to deri, aur deri pata ho to baarish, ek cheez nahi hain. Pehla rows se divide karta hai, doosra columns se.

## Hal tak pahuncho

### Example 1: chhote stop ka ek hafta

Sookhe din ke counts 1, 2 hain aur geele din ke 3, 1. Total 7 hai. Geele aur time wale din ka joint cell 3/7 hai, lagbhag 0.43. Geeli row mein 4 din hain, isliye geela din pata ho to ye 3/4 = 0.75 hai.

**Kyun ye example?** Wahi 3 din do alag jawab dete hain, jisse dikhta hai ki sawaal neeche wale number mein chhupa hai.

### Brute force

Har cell ke liye poori table par chalo aur uske group ke din gino. 30,000 cells par ye 900 million steps hain.

### Optimal

Grand total se ek division joint table deta hai. Use columns ke paar jodo to row shares, aur rows ke neeche jodo to column shares milte hain. Aakhri table ke liye row totals ko column ki tarah rakho, har 0 ki jagah 1 rakho aur counts ko divide karo.

## Code likho

Input padho, `rain_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r c) hai aur extra space O(r c) hai.

Aam galti: Square table par bina us extra axis ke row totals phir bhi fit ho jaate hain, par wo columns se jud jaate hain. Koi error nahi aata aur numbers galat hote hain.

**Pehle poochho "kaunse dinon mein se?", phir divide karo.**
