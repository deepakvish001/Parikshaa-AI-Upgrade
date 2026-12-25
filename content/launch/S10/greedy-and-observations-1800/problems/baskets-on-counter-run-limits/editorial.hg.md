## Samasya

**Saari baskets ki ek line banao jisme koi kind apni limit se zyada lagataar na aaye.**

```text
Input   Output
2       1 1 2 1 1 2
4 2
2 1
```

Kind 1 ki 4 aur kind 2 ki 2 baskets hain. Line 1 1 2 1 1 2 me runs 2 aur 1 se bade nahi hain.

## Samasya samjho

- Har kind ki apni limit hai.
- Koi bhi sahi line maani jaati hai.
- `-1` ka matlab hai ki kisi kind ko kaafi alag nahi kiya ja sakta.

> **Note:** Sawaal ke do hisse hain: kab possible hai, aur banayein kaise.

## Hal tak pahuncho

### Example 1: do doosron ke beech ek kind ke teen

Counts 3 aur 2, limits 1 aur 1 lo. Kind 1 pehle aana chahiye: 1 2 1 2 1. Kind 2 se shuru karoge to kind 1 ki teen baskets bachti hain aur unhe alag karne ko sirf ek basket.

**Kyun ye example?** Ek choice abhi sahi dikh kar bhi aage dead end de sakti hai.

### Brute force

Bachi counts yaad rakh kar saari lines search karo. 100000 baskets par states ki ginti bahut badi hai.

### Optimal

Agar o doosri baskets hain, to wo kind i ko zyada se zyada o + 1 groups me todti hain, isliye `c[i] ≤ lim[i] · (o + 1)` zaroori hai aur kaafi bhi. Line ek ek basket se banao. Jab kind x ka `now` lambaai ka run chal raha ho, to uska room `lim[x] · (o + 1) − now` hai. Choice tabhi safe hai jab har kind apne room me fit ho. Shuruaat possible thi to safe choice hamesha milti hai, isliye koi step wapas nahi lena padta.

## Code likho

Input padho, `buildRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:baskets-on-counter-run-limits-run]]

Time complexity O(N · m²), N is the number of baskets hai aur extra space O(N) hai.

Aam galti: baaki ko check kiye bina koi bhi allowed kind rakh dena. Tab aakhir me ek aisi kind bachti hai jise alag nahi kiya ja sakta.

**Pehle exact bound nikaalo, phir har step ke baad use sahi rakho.**
