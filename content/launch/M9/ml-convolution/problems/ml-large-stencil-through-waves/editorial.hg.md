## Samasya

**Sau pixels aur usse bade stencils ko border wali photo par khiskao, bina har jagah stencil ke har pixel ka kharch diye.**

```text
Input               Output
1                   1 2 2
1 3 3 1 2 2 0 2     7.000000
1 2 0 0 1 3 2 0 1   4.000000
1 0 2 1
0 0 1
0 1 0
```

Row 0, column 1 par chaar guna ka sum 7 hai; tez tareeke ko rounding tak yahi number dena hai.

## Samasya samjho

- Kuch bhi khisakne se pehle border photo ka hissa ban jaata hai.
- Har stencil ka har channel ke liye apna hissa hai, aur channels jode jaate hain.
- Stencil flip nahi hota.

> **Note:** Chhote kernels ke liye seedha tareeka hi achha hai: 3 by 3 par transforms bachat se zyada kharch karte hain.

## Hal tak pahuncho

### Example 1: chaar pixels aur do weights

`2 0 1 4` par `1 3` khiskao. Jagahein 2 + 0 = 2, 0 + 3 = 3 aur 1 + 12 = 13 deti hain. Size 4 ke transforms se chaar numbers milte hain: 2, 3, 13 aur 4 + 3·2 = 10. Aakhri wala ant ke paar padhta hai aur phir se pehle pixel se milta hai. Wahan stencil poora nahi baithta, isliye use chhod dete hain.

**Kyun ye example?** Isse dikhta hai ki ghoom kar aayi values kahan girti hain aur pehli jagahein kyun surakshit hain.

### Brute force

Har jagah par guna jodo. 81,000 stencil numbers aur har stencil ki 130,000 se zyada jagahon par ye 10 billion se zyada guna hain.

### Optimal

Photo ko border ke saath ek array mein rakho aur do dimension ka transform lo. Har stencil ko daayein aur neeche zeros se usi size tak bharo aur uska bhi transform lo. Photo ke transform ko stencil ke transform ke conjugate se guna karo, channels par jodo, aur har stencil ke liye ek baar wapas transform karo. Jahan stencil poora baithta hai wo saari jagahein upar baayein ke `oh` by `ow` block mein hain; ghoom kar aayi values uske bahar hain.

## Code likho

Input padho, `wide_stencils` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((C + M C + M) S log S) hai, jahan S = (H + 2 pad)(W + 2 pad), aur extra space O(M C S) hai.

Aam galti: Bina border wali photo ke size par transform karna. Tab daayein se bahar latakta stencil zeros ki jagah baayan sira padhta hai.

**Siron ke liye jagah ho to sliding waves ke beech ek guna ban jaati hai.**
