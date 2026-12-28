## Samasya

**Columns ke har pair ke liye wo jod nikalo jo baaki saare columns fix hone par bachta hai.**

```text
Input         Output
1             1.000000 0.333333 -0.333333
3 3 1.0       0.333333 1.000000 -0.333333
1.0 2.0 9.0   -0.333333 -0.333333 1.000000
2.0 4.0 8.0
3.0 6.0 7.0
```

Saare columns saath chalte hain, isliye har saada jod 1 ya -1 hai. Teesra column fix ho to columns 1 aur 2 ki saajhi baat ka ek hissa pehle hi samajh aa chuka hai, aur 1/3 bachta hai.

## Samasya samjho

- Columns pehle ek scale par aate hain, isliye units se farq nahi padta.
- Sapaat column $U$ mein poora zero hai aur uska kisi se jod nahi.
- Number $\lambda$ scaled matrix ke diagonal par judta hai.

> **Note:** Column fix karne se jod ban bhi sakta hai, jaise sample 2 mein, jahan teesra column ek sum hai.

## Hal tak pahuncho

### Example 1: baarish, chhate, deri

Maano $\lambda$ ke bina scaled matrix mein jod 0.8 (baarish, chhate), 0.5 (baarish, deri) aur 0.4 (chhate, deri) hain. Baarish fix ho to $B_{12} = 0.4 - 0.8 \cdot 0.5 = 0$. 0.4 ka saada jod sirf baarish ka tha.

**Kyun ye example?** Ye statement ki poori kahani teen numbers mein hai.

### Brute force

Har pair ke liye blocks kaat kar solve karo. Ye 248 unknowns wale 31,125 systems hain, minuton ka kaam.

### Optimal

Columns ko aise rakho ki pair pehle aaye. Tab $K^{-1}$ ka upar baayein wala block $B^{-1}$ hai. 2 by 2 matrix ke inverse mein diagonal ke bahar $-B_{12}$ hota hai aur $B_{11}$ aur $B_{22}$ jagah badalte hain, sab ek hi determinant se bhaag. Isliye $P = K^{-1}$ ke liye jod $-P_{ij} / \sqrt{P_{ii} P_{jj}}$ hai. Columns ka kram entries ko nahi badalta, isliye ek inverse har pair ke kaam aata hai.

## Code likho

Input padho, `links_left` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d + d^2) hai.

Aam galti: Minus sign bhool jaana. Positive bacha hua jod inverse mein negative entry hota hai.

**Covariance wo jod dikhata hai jab kuch fix nahi, uska inverse wo jod jab baaki sab fix hai.**
