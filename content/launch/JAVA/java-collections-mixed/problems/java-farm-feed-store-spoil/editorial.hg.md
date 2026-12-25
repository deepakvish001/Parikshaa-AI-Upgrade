## Samasya

**Purana feed pehle use karna aur kharab feed bina har item dekhe phenkna kaise?**

```text
Input        Output
6            3
in hay 5 4   3
in hay 3 2   3
use hay 3    0
stock hay
spoil 6
stock hay
```

`use hay 3` day 3 ki dono boriyan aur day 5 ki ek leta hai. `spoil 6` baaki teen hata deta hai.

## Samasya samjho

- "`day` se pehle" ka matlab strictly chhota.
- Ek item ke kai lots ho sakte hain, aur ek din mein kai items.

> **Note:** Jo lot khatam ho gaya use dono indexes se jaana chahiye.

## Hal tak pahuncho

### Example 1: do feed

`corn` ki 2 boriyan day 9 ke liye aur `bran` ki 1 bori day 4 ke liye lao. Day index hai 4: bran, 9: corn. `spoil 5` 5 se chhote dino ka view dekhta hai, jisme sirf day 4 hai. Wo bran ki bori hataata hai aur view clear karta hai, to day 4 index se bhi jaata hai. Corn ko chhua hi nahi.

**Kyun ye example?** sirf purana hissa chhua gaya.

### Brute force

Har `spoil` par saare items chalo aur unke purane lots hatao. 30000 items aur 30000 spoils ke saath 900 million visits, lagbhag sab bekaar.

### Optimal

Har item ke liye day se boriyon ka `TreeMap` rakho, to `firstKey()` use hone wala lot hai. Ek `TreeMap` day se un items ka bhi rakho jinka us din lot hai. `headMap(day)` pehle ke dino par ek khidki hai: uski entries dekho, lots hatao, phir khidki `clear()` karo, jo asli map se delete karta hai. Har item ka chalta total `stock` ka jawab hai.

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `headMap(day, true)` lagana, jo aaj tak achha feed bhi phenk deta hai.

**Map ka view keys ke ek range par kaam karne deta hai.**
