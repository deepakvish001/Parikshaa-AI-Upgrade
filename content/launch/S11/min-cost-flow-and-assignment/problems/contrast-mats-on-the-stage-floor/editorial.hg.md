## Samasya

**Grid par theek k mats bichhao taaki total contrast sabse bada ho.**

```text
Input     Output
2 4 4     32
9 9 1 1
1 1 9 9
```

Har khadi jodi 9 ke upar 1 ya ulta hai, to chaar khade mats 8 8 score karte hain, kul 32.

## Samasya samjho

- Mat aisi do tiles hain jinki side saanjhi ho.
- Score jodi ka hota hai, kisi ek tile ka nahi.
- Theek k mats chahiye, to -1 ka matlab hai k tiles ke aadhe se zyada hai.

> **Note:** Grid ko chess board jaisa rang sakte hain, aur tab ek rang ki do tiles kabhi nahi chhooti.

## Hal tak pahuncho

### Example 1: chaar tiles ki ek line

Brightness 0, 6, 16, 10 aur do mats lo. Beech wali jodi 10 score karti hai, sabse zyada. Par phir sirf kinare ki tiles bachti hain jo chhooti nahi. Do bahari mats 6 aur 6 dete hain, total 12. Flow ka doosra path beech wala mat hata kar yahan pahunchta hai.

**Kyun ye example?** Sabse achha akela mat sabse achhe do mats ka hissa nahi hai, isliye choices palatne layak honi chahiye.

### Brute force

Tile dar tile chalo aur koi mat nahi, right wala mat ya neeche wala mat try karo. 10 by 10 floor par ye naamumkin hai.

### Optimal

Source ko har kaali tile se aur har safed tile ko sink se jodo, sabki capacity 1. Har kaali tile ko uske safed padosiyon se jodo, cost minus contrast. i sabse saste augmenting paths ke baad flow best i mats hota hai. Isliye theek k paths jodo. r times c tiles wale grid me hamesha r * c / 2 mats aate hain, usse zyada nahi.

## Code likho

Input padho, `bestMats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:contrast-mats-on-the-stage-flo-run]]

Time complexity O(k · V · E) with V, E the size of the grid graph hai aur extra space O(r · c) hai.

Aam galti: sabse bada contrast pehle rakhna, ya even rows ko ek rang maanna.

**Grid par theek k jodiyan matlab do rangon par k augmentations.**
