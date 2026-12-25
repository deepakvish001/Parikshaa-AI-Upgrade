## Samasya

**Wo stretches gino jinki sabse dheemi reading theek lo aur sabse tez theek hi ho.**

```text
Input         Output
6 1 5         12
3 1 5 2 1 5
```

lo 1 aur hi 5 ke saath, index 2 se 5 wale daayen sire 2, 2, 3 aur 5 sahi shuruaat dete hain, jinka jod 12 hai.

## Samasya samjho

- Stretch paas-paas ki lagataar readings hain.
- Usme `lo` aur `hi` hone chahiye, aur range se bahar kuch nahi.
- Alag jagah ki ek jaisi readings alag stretches banati hain.

> **Note:** 100000 barabar readings me jawab karib 5 billion hota hai, to total 64-bit rakho.

## Hal tak pahuncho

### Example 1: ek chhoti line jisme ek reading bahut dheemi hai

Readings 4, 1, 2, 6, 2 lo, lo 2 aur hi 6 ke saath. Index 1 wali reading 1 kharab hai. Index 3 par aakhri 2 index 2 par aur aakhri 6 index 3 par hai, to shuruaat sirf index 2 hai: 1 tareeka. Index 4 par aakhri 2 index 4 par aur aakhri 6 index 3 par hai, to shuruaat 2 aur 3 hain: 2 tareeke. Total 3 hai.

**Kyun ye example?** Ek kharab reading dono bounds se pehle baithi hai, to wo had lagati hai ki shuruaat kitni baayen ja sakti hai.

### Brute force

Har index se shuru karo aur daayen badhte hue sabse chhoti aur badi value rakho. 100000 readings ke liye ye karib 5 billion steps hain.

### Optimal

Index `i` par khatam hone wale saare stretches dekho. Shuruaat sahi tab hai jab andar range se bahar koi reading na ho, yaani wo aakhri kharab index ke baad ho. Usme ek `lo` aur ek `hi` bhi chahiye, to wo un dono ki aakhri positions me se pehle wali tak ho. Sahi shuruaatein ek range hain, size `max(0, min(atLo, atHi) - bad)`. Har `i` ke liye ise jodo.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-exact-low-high-stretch-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki `lo` se chhoti reading bhi kharab hai, ya else-if lagana jisse ek value dono bounds na ban sake.

**Daayan sira fix karo, aur yaad rakhi teen positions har sahi baayan sira bata deti hain.**
