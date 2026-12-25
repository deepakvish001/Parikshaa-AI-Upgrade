## Samasya

**Poori releases chuno taaki tank ke rules maane jaayein aur unke squares ka jod sabse chhota ho.**

```text
Input     Output
4 2       22
6 1 1 0
```

Din 1 ko 4 units chhodne hi hain, jiska nuksaan 16 hai. Baaki 4 units 1, 1 aur 2 karke jaate hain, nuksaan 6. Milakar 22.

## Samasya samjho

- Din `i` tak zyada se zyada utna hi paani chhoda ja sakta hai jitna aaya.
- Kam se kam us paani me se `C` ghata kar chhodna zaroori hai.
- Aakhri din dono values saare paani ke barabar hain.

> **Note:** Din `i` tak ki kul release ko `X_i` likho. Rules sirf itna kehte hain: `L_i ≤ X_i ≤ U_i`, yaani do deewarein.

## Hal tak pahuncho

### Example 1: der se aayi baadh

C = 3 lo aur paani 2, 2, 0, 9, 0. Din 4 ke baad kam se kam 13 - 3 = 10 units ja chuke hone chahiye. Pehle teen dino me sirf 4 units aaye, to saare 4 baadh se pehle jaane chahiye, 1, 1, 2 karke. Phir din 4, 6 chhodta hai aur din 5, 3 chhodta hai. Nuksaan 1 + 1 + 4 + 36 + 9 = 51 hai.

**Kyun ye example?** Din 3 ki upar wali deewar aur din 4 ki neeche wali deewar dono line ko modti hain.

### Brute force

Tank me bachi maatra par table ko har din levels ke saare pairs chahiye, 10^5 dino ke liye namumkin.

### Optimal

Agar do padosi releases me 2 ya zyada ka farak hai aur ek unit chhoti wali ki taraf ja sakta hai, to nuksaan ghatta hai. To `X_i` ki line upar sirf upar wali deewar par mudti hai aur neeche sirf neeche wali par: ek kheenchi hui dori. Aakhri pakka corner, aur wahan se neeche wali deewar ka hull aur upar wali ka hull rakho. Jab ek deewar ka naya point doosre hull ke pehle edge ke bahar gire, to corner us hull par aage badhta hai. Har point ek baar aata aur ek baar jaata hai. `d` dino aur `w` units wale seedhe hisse me `w mod d` din baaki se ek unit zyada chhodte hain.

## Code likho

Input padho, `leastDamage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:plantation-tank-calmest-releas-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: average chhodna aur sirf deewar aane par sambhalna.

**Convex cost ke saath "jitna barabar ho sake" ek kheenchi hui dori hai.**
