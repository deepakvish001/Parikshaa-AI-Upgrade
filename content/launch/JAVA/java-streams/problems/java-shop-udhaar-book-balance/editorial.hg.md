## Samasya

**Har customer ke amounts jodo, non-zero balances naam ke order mein likho, phir total.**

```text
Input       Output
5           asha 120
asha 200    chetan 30
binu 50     total 150
asha -80
chetan 30
binu -50
```

`asha` ke `200` aur `-80` hain, to `120`. `binu` ke `50` aur `-50` hain, to kuch print nahi hota. `chetan` ka `30` rehta hai. Total `150` hai.

## Samasya samjho

- Ek customer kai parchiyon par aa sakta hai.
- Negative balance bhi balance hai aur print hota hai; sirf zero chhodte hain.
- Ek billion ke tees hazaar amounts ke liye `long` chahiye.

> **Note:** merge rule ke bina `toMap` pehle repeated naam par exception deta hai.

## Hal tak pahuncho

### Example 1: lautaya aur phir udhaar liya

Parchiyan `uma 9`, `dev 4`, `uma -9`, `uma 2`. Map `uma` se teen baar milta hai aur merge karta hai: `9`, phir `0`, phir `2`. `TreeMap` pehle `dev` deta hai, phir `uma`. Total `6` hai.

**Kyun ye example?** balance zero se hokar guzarta hai aur phir bhi print hona hai.

### Brute force

Har parchi ke liye naamon ki list mein dhoondo. 30000 alag naam hon to karodon comparisons hote hain, aur sorting phir bhi baaki rehti hai.

### Optimal

`toMap` ko key function, value function, merge function aur map banane wala dete hain. Value pehle `long` banti hai, `Long::sum` same naam ke amounts jodta hai, aur `TreeMap::new` naam sorted rakhta hai. Entries par ek baar chalne se total aur lines mil jaati hain, zero chhod kar.

## Code likho

Input padho, `ledger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `int` values ko `Integer::sum` se jodna, jo balance do billion paar karte hi chupchaap ulta ho jaata hai.

**Merge rule same keys ko jodta hai, aur `TreeMap` unhe order mein lautata hai.**
