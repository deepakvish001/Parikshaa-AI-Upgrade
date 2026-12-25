## Samasya

**Daalne aur nikaalne ke wo plans gino jo pouch ko 0 aur `c` ke beech rakhen aur theek `t` rupaye par khatam hon.**

```text
Input     Output
4 5 3     2
2 1 2 2
```

Envelopes 2, 1, 2 aur 2 hain, limit 5. Din 1 par daalna hi hoga. Aage ke dono choices follow karo to sirf do plans range me rehte hain aur 3 par khatam hote hain.

## Samasya samjho

- Har envelope use hona hai, daalne ya nikaalne me.
- Limit har din ke baad lagti hai, sirf aakhir me nahi.
- Jawab bahut bada ho sakta hai, isliye modulo `1000000007` lete hain.

> **Note:** Dinon ka order tay hai, aur usse jawab badalta hai. Sirf envelopes ke set ko dekhne wala formula beech ki limits nahi dekh sakta.

## Hal tak pahuncho

### Example 1: teen din wala chhota pouch

Limit 4 aur envelopes 3, 2, 1 lo. Shuru me 0 rakhne ka ek tareeka. 3 ke baad sirf daalna chalta hai, to 3 par ek tareeka. 2 par daalne se 5 ho jata, isliye sirf nikaalna: 1 par ek tareeka. 1 ke baad 2 par ek aur 0 par ek tareeka hai.

**Kyun ye example?** Isse dikhta hai ki limit ek branch ko turant kaat deti hai.

### Brute force

Har din dono choices try karo. 200 dinon par ye 2^200 plans hain.

### Optimal

Do alag past jo utna hi paisa chhodte hain, unka future ek jaisa hai. To har amount ke liye sirf ye chahiye ki usme kitne past pahunchte hain. Har din nayi row banao. `v` par nayi value hai `v - x` ki purani value (usne `x` daala) plus `v + x` ki purani value (usne `x` nikaala). 0 se `c` ke bahar wali jagah chhod do. Jod ka modulo lo. Aakhri din ke baad position `t` padho.

## Code likho

Input padho, `pouchWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:travel-pouch-envelopes-in-orde-run]]

Time complexity O(n · c) hai aur extra space O(c) hai.

Aam galti: usi row ko in place update karna. Tab ek envelope do baar lag jata hai. Doosri galti sirf aakhir me limit check karna.

**Jab total har step ke baad check hota hai, to total ko hi state banao.**
