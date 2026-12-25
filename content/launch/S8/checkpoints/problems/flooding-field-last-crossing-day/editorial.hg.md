## Samasya

**Wo aakhri din batao jab left se right tak zyada se zyada w flooded squares wala rasta hai.**

```text
Input   Output
2 3 1   5
3 6 2
8 4 6
```

`w = 1` ke saath din 5 ki crossing neeche wali row se jaati hai, jahan sirf 4 wala square dooba hai. Din 6 par har raaste me do flooded squares aate hain.

## Samasya samjho

- Dooba hua square dooba hi rehta hai.
- Jis bhi square par khade ho wo gina jaata hai, pehla bhi.
- `-1` matlab crossing kabhi namumkin nahi hoti.

> **Note:** `w` columns ki ginti ke barabar ya zyada ho to seedhi chaal hamesha allowed hai.

## Hal tak pahuncho

### Example 1: ek patli patti

Ek row me din 5, 2, 8 aur `w = 1`. Din 4 par sirf beech wala square dooba hai, to kharcha 1. Din 5 par do squares doobe hain, to 2. Jawab 4.

**Kyun ye example?** Rasta sirf wahi row hai, to jawab haath se check karna aasaan hai.

### Brute force

Din ek-ek karke aazmao aur har ek par grid search karo. 40000 alag dino par ye ek billion se zyada squares hain.

### Optimal

Paani sirf failta hai, to din d chalta hai to har pehla din bhi chalta hai. Sorted flooding dino par binary search karo. Ek din ke liye crossing ke sabse kam flooded squares nikaalo: flooded square me jaana 1, sookhe me 0. Left column ke saare squares se ek saath shuru karo. Do-sire wali queue saste moves pehle deti hai. Jo pehla din fail ho wahin search rukta hai, aur jawab usse ek kam hai.

## Code likho

Input padho, `lastDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flooding-field-last-crossing-d-run]]

Time complexity O(r · c · log(r · c)) hai aur extra space O(r · c) hai.

Aam galti: shuru wale square ko ginna bhoolna, ya pehla fail hone wala din hi lauta dena.

**Jab cheezein waqt ke saath sirf mushkil hon, to waqt par search karo.**
