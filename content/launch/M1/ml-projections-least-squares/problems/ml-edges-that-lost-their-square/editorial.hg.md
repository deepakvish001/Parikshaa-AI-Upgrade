## Samasya

**Columns ko orthonormal banane wale program ko theek karo, taaki wo lagbhag parallel columns par bhi chale.**

```text
Input   Output
1       0.000000000000000 1.000000000000000
2 2     1.000000000000000 0.000000000000000
0 5
2 -1
```

(5, -1) se parchhai (0, -1) hatane par (5, 0) bachta hai, ek lamba hissa. Yahan kuch cancel nahi hota, isliye toota program bhi sahi hai.

## Samasya samjho

- Formula theek hai; digits nahi.
- Chhota bacha hissa normal hai aur use rakhna hai, chhodna nahi.
- Sign wala rule result ko ek hi table bana deta hai, aakhri digits chhod kar.

> **Note:** Ek round ko classical Gram-Schmidt kehte hain. Uski galti columns ke parallel hone ke square ke hisaab se badhti hai; ek ek parchhai hatane par sirf seedhe anupaat mein.

## Hal tak pahuncho

### Example 1: chhoti galti kaise badhti hai

Lambai 1 ke column ka 0.00000001 lambai ka hissa bachta hai. Ghatav mein lagbhag 1e-16 ki galti hai, jo kuch nahi lagti. 1e-8 se divide karne par bacha hissa 100 million guna lamba hota hai, aur galti 1e-8 ban jaati hai. Agle columns isi tedhe arrow ko use karke galti aur badhate hain.

**Kyun ye example?** Isse dikhta hai ki nuksaan divide karne se hota hai, ghatane se nahi.

### Brute force

70 digits ke saath kaam karo. Angles sahi aate hain, par har step saikdon guna dheema hai.

### Optimal

Pehle round ke baad bacha hissa chhota hai, aur usme chhupi parchhaiyan bhi. In parchhaiyon ko bache hisse se nikaalo aur hata do. Is baar lagbhag kuch cancel nahi hota, isliye nayi galti bache hisse ki hi lagbhag 1e-16 hai. Jab tak columns mein rounding ki dhool se zyada bachta hai, do rounds kaafi hain.

## Code likho

Input padho, `square_corners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n^2) hai aur extra space O(m · n) hai.

Aam galti: Doosra round A ke column se karna. Wo bachi hui chhoti parchhaiyon ki jagah poori parchhaiyan ek baar aur hata deta hai.

**Jab number ka zyada hissa cancel ho jaaye, to kheenchne se pehle bache hisse ko dobara dekho.**
