## Samasya

**Sahare aise lagao ki har span L se R ka ho, sabse kam kharche me aur phir sabse kam spans me.**

```text
Input       Output
6 2 3       2 2
1 5 2 4 1
```

Metre 3 ka sahara 2 rupaye ka hai aur 6 metre ko do legal span me baantta hai.

## Samasya samjho

- Dono sire tay aur muft hain.
- Span ki nichli aur upari dono seema hai.
- Doosra lakshya sirf barabar kharche wale plans ke beech matter karta hai.

> **Note:** L, n ke aadhe se bada ho to sirf ek span chal sakta hai, ya kuch nahi.

## Hal tak pahuncho

### Example 1: muft sahare

n = 9, L = 2, R = 4 aur saare kharche 0 lo. Spans 4, 4, 1 nichli seema todte hain. Spans 4, 3, 2 chalte hain aur 3 span dete hain. Do span zyada se zyada 8 dhakte hain, to 3 sabse kam hai.

**Kyun ye example?** Isse dikhta hai ki kharcha barabar ho to tie niyam jawab tay karta hai.

### Brute force

Andar ke metres ka har subset try karo. Ye 2 ki power n plans hain.

### Optimal

Metre i par khatam hone wala best plan, i − R se i − L ki window me khatam hone wale kisi best plan ko badhata hai. Plans ko pair ki tarah compare karo: pehle kharcha, phir spans. i badhne par window me ek position aati hai aur ek ja sakti hai. Positions ki queue rakho jiske pairs aage se peeche badhte hon. Nayi position peeche ki har us entry ko hataati hai jo usse behtar nahi. Aage wali entry is window ka jawab hai.

## Code likho

Input padho, `buildBridge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-supports-within-span-li-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf kharcha compare karna. Tab zyada spans wala plan bach sakta hai.

**Sirf aage khisakne wali window ka minimum queue se har step constant time me milta hai.**
