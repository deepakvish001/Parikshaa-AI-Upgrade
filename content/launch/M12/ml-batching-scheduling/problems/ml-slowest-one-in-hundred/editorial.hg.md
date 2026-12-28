## Samasya

**Counts ki tables se saare servers ki saari requests ke percentiles ek saath nikalo, aur galat program ko theek karo.**

```text
Input          Output
1              10 400 400
2 4 3
10 20 50 400
90 8 2 0
0 0 0 10
50 95 99
```

110 requests mein aakhri 10 ne 400 ms liye, isliye jagah 105 aur 109 dono par 400 hai.

## Samasya samjho

- Count batata hai ki kitni requests ne theek utna time liya.
- Rank upar round hota hai aur ginti 1 se hoti hai.
- Jawab wo time hai jo kisi request ne sach mein liya.

> **Note:** Teams P95 aur P99 dekhti hain kyunki mean dheeme jawab chhupa deta hai. Jo user din mein sau requests bhejta hai, use P99 lagbhag roz ek baar milta hai.

## Hal tak pahuncho

### Example 1: ek naya chhota server

Times 10 aur 80. Server A ke counts 30 aur 0, server B ke 5 aur 5. p = 90 par akela A 10 kehta hai aur akela B 80, isliye starter 45 print karta hai. Milakar 35 tez aur 5 dheemi requests hain: 40 mein rank 36 pehli dheemi hai, to jawab 80 hai.

**Kyun ye example?** Isme aisa jawab dikhta hai jitna kisi ne wait nahi kiya.

### Brute force

Har request likho, sort karo aur uthao. Counts ek billion tak hon to us list ke liye jagah hi nahi hai.

### Optimal

Saare servers ki barabar time wali requests saath hain, isliye counts ki rows jodo. Running sum batata hai ki har time tak kitni requests ho gayi. Rank ka jawab wo pehli value hai jiska running sum us tak pahunchta hai: `np.searchsorted` `side="left"` ke saath ise dhoondta hai. Rank `(p * N + 99) // 100` hai, sab whole numbers mein.

## Code likho

Input padho, `slow_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · m + q log m) hai aur extra space O(m) hai.

Aam galti: Mean ko weights se theek karna. Wo behtar dikhta hai, par ab bhi jawab milata hai aur aise times deta hai jo hain hi nahi.

**Counts jodo, percentiles kabhi nahi.**
