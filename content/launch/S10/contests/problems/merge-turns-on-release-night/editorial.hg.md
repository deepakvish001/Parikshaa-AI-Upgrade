## Samasya

**Wo pehli chaalein gino jinke baad saamne wala haarne wali position me ho.**

```text
Input     Output
4         1
7 9 8 2
2 4 3 5
```

Branch values 1, 4, 0 aur 2 hain aur xor 7 hai. Sirf value 4 wali branch neeche jaakar apna target 3 pa sakti hai; baaki bade target tak nahi pahunch sakti.

## Samasya samjho

- Har branch ki apni cap `b[i]` hai.
- Ek chaal ek hi branch se leti hai.
- Humein chaalein ginni hain, sirf ye nahi ki Asha jeetegi.

> **Note:** Ek chaal branch ki value badha bhi sakti hai, isliye plain Nim ki soch kaafi nahi.

## Hal tak pahuncho

### Example 1: value jo upar jaati hai

Ek branch lo jisme 5 commits aur cap 3 hai, aur doosri value 2 wali. Pehli ki value 1 hai. Xor 3 hai, to target 2. 3 commits merge karne par 2 bachte hain, aur 2 ki value 2 hai. To chaal hai, chahe 2, 1 se bada ho.

**Kyun ye example?** Isse wrap dikhta hai, jo is problem ka jaal hai.

### Brute force

Saari positions search karo aur yaad rakho kaunsi jeetti hai. Sahi hai, par sirf kuch chhoti branches ke liye.

### Optimal

Cap `b` wali ek branch tabhi haarne wali hai jab `a`, `b+1` ka multiple ho, aur uski value `g = a mod (b+1)` hai. Poore game ki value `X` hai, saare `g` ka xor. Winning chaal kisi branch ko value `t = g ^ X` deti hai. `g` se chhoti values seedhe milti hain. `g` se badi value ke liye `b+1` ka multiple paar karna padta hai: ye tab chalta hai jab `t ≤ b` aur `a > b`. Har value ek hi amount se milti hai, to har branch zyada se zyada 1 jodti hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:merge-turns-on-release-night-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: sirf `g` se chhote targets ginna.

**Cap wale game me pile ki value upar bhi ja sakti hai.**
