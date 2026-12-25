## Samasya

**Text ka ek prefix stamp chuno taaki banwane aur haath se paint ka kharcha sabse kam ho.**

```text
Input        Output
10 1 2       5 5
abxababxab
```

`abxab` dabbe 1 aur 6 par fit hota hai aur dason dabbe dhakta hai, to sirf 5 letters ka paisa lagta hai.

## Samasya samjho

- Stamp text ki shuruaat hai; jahan text uske barabar ho wahan lag sakta hai.
- Do baar dhaka dabba extra kharcha nahi karta.
- Length 0 ka matlab saare `n` dabbe paint karna.

> **Note:** Kharcha lagbhag 3·10^11 tak jaata hai, to 64-bit numbers use karo.

## Hal tak pahuncho

### Example 1: aisa stamp jo end ko paint ke liye chhodta hai

`abcabczz` me `a = 1`, `b = 3` par stamp `abc` dabbe 1 aur 4 par fit hota hai. Do dabbe bachte hain, to kharcha 3 + 6 = 9. Sab paint karna 24 ka hai.

**Kyun ye example?** Best stamp ka text ke end par hona zaroori nahi.

### Brute force

`n` lengths me se har ek ki positions dhundo aur dhake dabbe mark karo. Ye kam se kam `n²` hai, yahan lagbhag 9·10^10.

### Optimal

Position `i` par length `L` ka stamp tab lagta hai jab `z[i] ≥ L`, aur `z[0] = n`. `n` par ek end marker jodo. Ek position aur agli ke beech `g` dabbon ki doori ho to theek `max(0, g - L)` dabbe khaali rehte hain. Sab positions se shuru karo, saare gaps 1. `L - 1` se `L` par jaate waqt `L` ke barabar gaps ginti se bahar ho jaate hain, aur `z[i] = L - 1` wali har position linked list se hatti hai, do gaps jud jaate hain. `L` se upar wale gaps ki ginti `c` aur sum `w` rakho to khaali dabbe turant `w - c·L` hain.

## Code likho

Input padho, `cheapestStamp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signboard-rubber-stamp-cheapes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf text ke borders try karna, ya aakhri position ke baad ke khaali dabbe bhoolna.

**Jab length badhne par set sirf chhota hota hai, to padosiyon ko linked list me rakho aur gaps update karo.**
