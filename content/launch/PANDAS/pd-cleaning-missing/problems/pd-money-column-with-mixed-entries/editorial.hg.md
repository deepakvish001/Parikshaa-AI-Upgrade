## Samasya

**Readable amounts ka total kya hai, aur kitne cells padhe nahi ja sakte?**

```text
Input                      Output
1                          3500 1
4
Rs300 lost 1,200 Rs2,000
```

Sample 1 mein teen readable cells 300, 1200 aur 2000 hain, total 3500. Word lost ek unreadable cell hai.

## Samasya samjho

- Number cell hamesha readable hai.
- Sirf commas aur shuru ka ek Rs hataya ja sakta hai.
- Jo bache wo sirf digits hona chahiye.

> **Note:** Column ka dtype object hai, isliye har cell apna type rakhta hai.

## Hal tak pahuncho

### Example 1: text ke saath number

Cells 80, Rs1,000 aur 9kg lo. Text mein wahi 80, Rs1,000 aur 9kg hain. Saaf karke: 80, 1000 aur 9kg. Total 1080 hai aur ek cell unreadable hai.

**Kyun ye example?** Isme asli number, saaf hone wala text aur junk teeno hain.

### Brute force

Har cell ke characters par loop chalao. Sahi hai par lamba; pandas har step poore column par karta hai.

### Optimal

Pehle astype(str), taaki numbers bhi text ban jaayen. Phir commas hatao aur Rs ke liye removeprefix lagao. Digits wala fullmatch readable cells batata hai. Sirf unhe integer banao, jodo, aur baaki gino.

## Code likho

Input padho, `total_amount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) per case hai aur extra space O(n) hai.

Aam galti: Mixed column par seedha .str lagane se har number cell bina error ke missing ban jaata hai.

**Saaf karne se pehle types ek jaise karo.**
