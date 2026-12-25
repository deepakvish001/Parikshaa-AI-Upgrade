## Samasya

**Batao ki kya koi daayein-neeche raasta tokri ginti ko zero se neeche nahi jaane deta aur zero par khatam hota hai.**

```text
Input   Output
1       YES
2 3
(()
)()
```

Daayein, daayein, neeche wala raasta `(`, `(`, `)`, `)` padhta hai. Ginti 1, 2, 1, 0 hai aur kabhi negative nahi.

## Samasya samjho

- `(` ek tokri jodta hai aur `)` ek hatata hai.
- Pehla aur aakhri stall bhi ginte hain.
- Ginti ek kadam ke liye bhi negative nahi honi chahiye.

> **Note:** Bahut se raaste alag ginti ke saath ek hi stall par aate hain, aur unme se koi bhi achha khatam ho sakta hai.

## Hal tak pahuncho

### Example 1: ek stall tak do raaste

Ek stall par baayein se ginti 1 aur upar se ginti 3 aati hai. Aage teen baar `)` ho to sirf 3 wali ginti khatam hoti hai. Sabse chhoti ginti rakhoge to ise kho doge.

**Kyun ye example?** Isse dikhta hai ki har stall par ek number kaafi nahi.

### Brute force

Har raasta ek ek karke aazmao aur gino. 100 by 100 maidan me 10^58 se zyada raaste hain, ye kabhi khatam nahi hoga.

### Optimal

Har stall ke liye un gintiyon ka set rakho jo kisi raaste se wahan ban sakti hain. Upar aur baayein wale sets jodo, phir 1 badhao ya 1 ghatao. Negative ginti hatao, aur wo bhi jo bache stalls se badi ho. Aakhri stall ka set jawab batata hai. Set me lagbhag 200 values tak hoti hain, to kaam lagbhag m · n · (m + n) hai. Rows ek hi array dobara use kar sakti hain.

## Code likho

Input padho, `balancedPath` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mela-tiles-bracket-wal-run]]

Time complexity O(m · n · (m + n)) hai aur extra space O(n · (m + n)) hai.

Aam galti: ginti ke bina stall ko visited mark karna. Doosra raasta aisi ginti ke saath aa sakta hai jo achhe se khatam ho.

**Jab raaste par chalti hui shart ho, to chalti value ko state ka hissa banao.**
