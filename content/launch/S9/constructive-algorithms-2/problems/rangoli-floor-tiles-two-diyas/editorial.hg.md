## Samasya

**Dono diyon ko chhod kar saare khane 2 khane wali tiles se dhako.**

```text
Input   Output
2 5     YES
1 1     **RLD
1 2     RLRLU
```

Farsh me 10 khane hain, 8 khali, aur diye padosi hain, to unke rang alag hain.

## Samasya samjho

- Ek tile chess colouring ka hamesha ek kala aur ek safed khana dhakti hai.
- To khali khane aadhe kale aur aadhe safed hone chahiye.
- Ek row ya column me ghoomne ka raasta nahi, to uska alag check hai.

> **Note:** Jab dono side kam se kam 2 aur total even ho, ek band raasta har khane se guzarta hai.

## Hal tak pahuncho

### Example 1: do by teen ka farsh

Farsh 2×3, diye (1,2) aur (1,3) par. Band raasta hai (1,1), (1,2), (1,3), (2,3), (2,2), (2,1). (1,3) wale diye ke baad khali khane kram me (2,3), (2,2), (2,1), (1,1) hain. Do do karke jodo.

**Kyun ye example?** Raasta doosre diye se bhi guzarta hai, aur dono tukde even nikalte hain.

### Brute force

Har placement par backtrack karo. Time exponential hai, sirf chhote farsh par chalta hai.

### Optimal

Rows even rakho (warna farsh ghumao): row 1 par chalo, column 1 chhod kar baaki me saanp ki tarah ghoomo, aur column 1 se upar lauto. Is cycle ko ek diye ke baad kaato. Doosra diya bache hisse ko do paths me baantta hai jinke siron ke rang theek hain, to dono even. Raaste par padosiyon ko jodo. Ek line me diyon se pehle, beech aur baad ke tukde teeno even hone chahiye.

## Code likho

Input padho, `layTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-floor-tiles-two-diyas-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: ek row par sirf rang ginna. Wahan odd tukde ek doosre ki madad nahi kar sakte.

**Band raasta do-dimension tiling ko line par jodne me badal deta hai.**
