## Samasya

**Columns ko baayein se daayein lambai 1 ki dishaon mein badlo jo right angle par hon, aur jo columns kuch naya nahi laate unhe chhod do.**

```text
Input   Output
2       2 0 2
2 3     0.600000 -0.800000
3 6 1   0.800000 0.600000
4 8 7   1 1
1 2     -1.000000
0 -5
```

Column 0 (3, 4) hai, lambai 5, isliye wo (0.6, 0.8) banta hai. Column 1 usi line par hai aur kuch nahi bachta. Column 2 se (-2.72, 2.04) bachta hai, aur 3.4 se divide karke (-0.8, 0.6).

## Samasya samjho

- Har step par saaf columns wahi sab bana sakte hain jo pehle ke columns bana sakte the.
- Sign bache hisse wala hai, isliye sahi jawab ek hi hai.
- `m` rows hon to zyada se zyada `m` columns rakhe ja sakte hain.

> **Note:** Ye **Gram-Schmidt** ka tareeka hai. Jo numbers hataye jaate hain aur bache hisson ki lambaiyan milkar ek triangular table R banati hain, aur rakhe hue columns A = Q R hain.

## Hal tak pahuncho

### Example 1: do kinare

Columns (0, 2) aur (3, 5). Pehla (0, 1) banta hai. Doosre ke saath dot product 5 hai, isliye 5 · (0, 1) hatta hai aur (3, 0) bachta hai. Uski lambai 3 hai, aur saaf kinara (1, 0).

**Kyun ye example?** Doosra column pehle se lamba hai, par matlab sirf uske bache hisse ka hai.

### Brute force

Exact fractions bina rounding ke yahi jawab dete hain, par har column ke saath fractions lambe hote jaate hain.

### Optimal

Saaf columns ko ek array Q mein rakho. Naye column ki sab par parchhaiyan Q(Qᵀa) hain: do chhote products. Bache hisse par yahi ek baar aur karo taaki rounding mit jaaye. Phir column ki apni lambai se compare karo aur scale karo.

## Code likho

Input padho, `square_up` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n^2) hai aur extra space O(m · n) hai.

Aam galti: Saare columns ke liye ek hi fixed limit. 10⁹ lambai wale column ki rounding ki galti 10⁻⁸ lambai wale asli kinare se badi hoti hai.

**Parchhaiyan ghatao, bache hisse ko uske apne column se jaancho, phir scale karo.**
