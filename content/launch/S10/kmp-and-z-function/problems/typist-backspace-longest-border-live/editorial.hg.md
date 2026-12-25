## Samasya

**Har key ke baad us sabse lambe proper hisse ki lambai batao jo page ka shuru bhi ho aur ant bhi.**

```text
Input    Output
abab<a   0 0 1 2 1 1
```

`abab` ke baad `ab` dono sire par hai, to 2. Backspace `aba` chhodta hai jiski reading 1 hai, aur `abaa` bhi 1 padhta hai.

## Samasya samjho

- Reading current page ke prefix function ki aakhri value hai.
- Backspace sirf ant mitata hai, to purani values sahi rehti hain.
- Khaali page par backspace kuch nahi badalta, par reading phir bhi deni hai.

> **Note:** Aam loop isliye tez hai kyunki uska kul kaam bandha hua hai. Backspace wo bandhan tod deta hai.

## Hal tak pahuncho

### Example 1: wahi mehenga letter baar baar

`aaaa` type karo, phir `b`. Loop 4, 3, 2, 1, 0 tak girta hai aur 0 paata hai. `<` dabao aur phir `b`, to wahi raasta dobara chalta hai. 50000 letters aur aise 25000 jodon me ye ek billion se zyada steps hain.

**Kyun ye example?** Page lagbhag nahi badalta, phir bhi har dohraav poora daam chukata hai.

### Brute force

Har key ke baad har lambai try karo. Stack wala seedha prefix function bhi upar wali keys par quadratic hai.

### Optimal

Automaton rakho. Position `i` ki row batati hai ki `i` letters match hon aur koi letter aaye to match kitna lamba hoga. Ye position `pi[i]` ki row hai, ek badlaav ke saath: page ka apna letter `i + 1` par le jaata hai. Letter `c` type ho to row banao, cell badalne se pehle copy se `pi[i + 1]` padho, aur dono rakho. Backspace page ki lambai ghataata hai; upar ki rows baad me overwrite ho jaati hain. Har key par zyada se zyada 26 steps lagte hain.

## Code likho

Input padho, `meterReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-backspace-longest-borde-run]]

Time complexity O(26 · q) hai aur extra space O(26 · q) hai.

Aam galti: mite hue letter ki row ko hi rakhe rehna, ya sirf ek baar fall back karna.

**Ausat kharch ki guarantee undo ke saamne nahi tikti; har step ko khud sasta banao.**
