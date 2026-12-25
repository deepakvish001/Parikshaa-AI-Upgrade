## Samasya

**Packs seemit hon to kam se kam n pens ka sabse kam kharcha batao.**

```text
Input          Output
3              90
11 10 4 30 5   100
11 10 4 30 1   41
9 5 4 18 3
```

11 pens, akela 10 ka aur 4 ka pack 30 ka: teen packs 90 ke. Stock me ek hi pack ho to 30 + 70 = 100.

## Samasya samjho

- Extra pens chalte hain, to poora zaroorat na ho tab bhi pack le sakte ho.
- Stock sirf packs par limit hai, akele pens par nahi.
- Paise 10^18 ke paas ja sakte hain.

> **Note:** Har extra poora pack kharche ko ek hi amount `b - m * a` se badalta hai.

## Hal tak pahuncho

### Example 1: apne pens se sasta pack

14 pens, akela 6 ka, 5 ka pack 25 ka aur 9 packs lo. Zero pack par 84. Do packs aur 4 akele pens par 74. Teen packs par 75. Jawab 74.

**Kyun ye example?** Extra pack bas zara sa mehenga hai, to compare karna sach me zaroori hai.

### Brute force

Packs ki har ginti try karo. 1 pen ke pack aur n = 10^9 par ek case me ek billion steps.

### Optimal

Jab tak har pack poora kaam aata hai, har pack kharche ko barabar badalta hai, to best kisi siray par hai: 0 ya `min(s, n // m)`. Uske aage sirf ek extra pack matter karta hai: `min(s, ceil(n / m))`. Teeno me sabse sasta lo.

## Code likho

Input padho, `cheapestPens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pens-with-few-packs-left-run]]

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: stock limit bhoolna, ya spare pens wala option bhoolna.

**Kharcha ek raftaar se badle to sirf sire check karo.**
