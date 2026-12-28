## Samasya

**Numbers ki do lists ke beech ka cosine aur degrees mein angle nikaalo.**

```text
Input        Output
2            0.960000 16.260205
2            -1.000000 180.000000
3.00 4.00
4.00 3.00
2
1.50 0.00
-2.00 0.00
```

Case 1 mein dot product 12 + 12 = 24 hai aur dono lambai 5. Isliye cosine 24/25 = 0.96 hai, jo kareeb 16.26 degrees ka hai.

## Samasya samjho

- Numbers ka kram zaroori hai: ek list ki jagah `i` doosri list ki jagah `i` se milti hai.
- List ko zor se bajao to dot product aur lambai ek hi guna badhte hain, isliye cosine wahi rehta hai.
- Sirf zero wali list ki disha nahi hoti, use tay jawab milta hai.

> **Note:** Machine learning mein ye number texts, gaane aur chehre compare karta hai, kyonki ise vectors ki lambai se farq nahi padta.

## Hal tak pahuncho

### Example 1: do chhoti dhunen

(1, 1) aur (0, 2) lo. Dot product 2 hai. Lambai 2 ka root aur 2 hain. Cosine 2 / 2.828 = 0.707 hai, isliye angle 45 degrees hai.

**Kyun ye example?** Dono lists ki lambai alag hai, phir bhi cosine saaf angle deta hai.

### Brute force

Jagahon ke har jode ko dekho aur unke area ke squares jodo. Isse angle bina cosine ke milta hai, par 20,000 numbers mein 200 million jode hain.

### Optimal

Teen dot products nikaalo. Lambaiyon ka product 0 ho to tay jawab return karo. Warna divide karo, result ko -1 aur 1 ke beech rakho, aur angle ko radians se degrees mein badlo.

## Code likho

Input padho, `tune_angle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Cosine ko waisa hi chhod dena. List khud se compare ho to 1 se zara zyada aa sakta hai, aur angle nan ban jaata hai.

**Dono lambai se divide karo, clip karo, phir angle poocho.**
