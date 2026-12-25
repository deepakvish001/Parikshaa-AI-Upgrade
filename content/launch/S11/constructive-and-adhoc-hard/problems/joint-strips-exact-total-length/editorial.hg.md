## Samasya

**Panels ko aise lagao ki jodon par chhoti heights ka jod theek S ho.**

```text
Input   Output
1       5 1 4 3 2
5 7
```

5 1 4 3 2 me panel 1 do jod deta hai, panels 3 aur 2 ek ek, aur 5 aur 4 koi nahi: 2 + 3 + 2 = 7.

## Samasya samjho

- Sirf kram matter karta hai, aur har jod ki keemat uski chhoti taraf hai.
- Ek row me theek `n−1` jod hain.
- `S` 32 bits se bada ho sakta hai.

> **Note:** Ye socho ki har jod kaunsa panel bharta hai, ye nahi ki kaunse panels saath khade hain.

## Hal tak pahuncho

### Example 1: chhe panels

n = 6 aur S = 10 lo. Sabse bada total 15 hai, to 5 bachana hai. Pehla pair: panel 1 do jod deta hai aur panel 5 koi nahi, 4 bache. Ek unit baaki: panel 2 do deta hai aur panel 3 koi nahi. Ab bade se chhote banao: 6 chain shuru karta hai, 5 doosri, 4 aakhri chain badhata hai, 3 teesri shuru karta hai. Panel 2 aakhri do chains jodta hai, aur panel 1 bachi hui ko. Row 6 1 5 4 2 3 ki strips 1+1+4+2+2 = 10 hain.

**Kyun ye example?** Isme ek poora pair aur ek chhota pair lagta hai, loop ke dono cases.

### Brute force

Saare n! kram try karo.

### Optimal

Har jod uske chhote panel ko do: panel 0, 1 ya 2 rakhta hai. k sabse unche panels ke beech zyada se zyada k−1 jod hote hain, aur panels ko bade se chhote jodne par yahi ek limit hai: 0 wala nayi chain shuru karta hai, 1 wala chain badhata hai, 2 wala do chains jodta hai. Sabse bade total n(n−1)/2 me sabse unche ko chhodkar har panel ek rakhta hai. Panel u se chhote panel w ko strip dene par u−w bachta hai. Sabse zyada tab bachta hai jab h = (n−1)/2 sabse chhote panels do rakhein aur n ke neeche ke h sabse unche koi nahi. Kisi bhi chhoti bachat D ke liye w = 1, 2, ... ke pairs lo, har ek n−2w bachata hai, aur aakhri ke liye u = w + D. To beech ka har total banta hai.

## Code likho

Input padho, `jointStrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:joint-strips-exact-total-lengt-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf ek strip khiskana, ya sochna ki kuch hi totals bante hain.

**Gino ki har value kitni baar minimum banti hai, uski limit nikaalo, phir row bade se chhote banao.**
