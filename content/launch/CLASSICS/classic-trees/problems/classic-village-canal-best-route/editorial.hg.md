## Samasya

**Kisi bhi do gharon ke beech ke path ka sabse bada total nikaalo.**

```text
Input    Output
5        13
-6 2 3
4 0 0
8 4 5
5 0 0
-2 0 0
```

Ghar 4 par 5 aur ghar 3 par 8 hai, total 13. Ghar 5 negative hai, to wahan nahi jaate. Ghar 1 tak upar jaane me 6 ka nuksaan hai aur fayda sirf 4 ka.

## Samasya samjho

- Path upar jaakar neeche ja sakta hai, par sirf ek baar mudta hai, apne sabse unche ghar par.
- Path me kam se kam ek ghar hota hai.

> **Note:** Child number 0 ka downward total 0 hai, yaani use chhod dena.

## Hal tak pahuncho

### Example 1: faydemand mod

Ek ghar lo jiski value -1 hai aur do children hain, dono 10. Har child ka downward total 10 hai. Top par path 10 - 1 + 10 = 19 hai. Uska apna downward total 9 hai, sirf ek side.

**Kyun ye example?** Jawab dono sides leta hai, par parent sirf ek le sakta hai. Ye do alag numbers hain.

### Brute force

Har ghar se walk shuru karo aur bina wapas mude saari lanes par chalo. Sahi hai, par 40000 gharon par ye karib 1.6 billion steps hain.

### Optimal

Har path ka ek sabse uncha ghar hota hai. Us ghar ke liye path uski value plus har child ka best downward path hai, sirf agar wo positive ho. Child ka number parent se bada hota hai, to ghar n se ghar 1 tak chalo. Tab dono children taiyaar milte hain. `down` rakho, yaani ghar se neeche jaane wala best path, aur best candidate yaad rakho. Ek pass, O(n), bina recursion.

## Code likho

Input padho, `bestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-village-canal-best-rou-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono sides parent ko de dena, ya jawab 0 se shuru karna.

**Do numbers alag rakho: yahan ka jawab aur upar bhejne wali value.**
