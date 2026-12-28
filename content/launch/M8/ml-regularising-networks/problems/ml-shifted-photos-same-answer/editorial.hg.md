## Samasya

**Har photo se khiske aur palte hue views kaato aur un par model ke chances ka average lo.**

```text
Input         Output
1             0 0 0 2 3 0
1 2 3 1 2 2   3 2 1 6 5 4
1 2 3 4 5 6   0.25899310 0.74100690
0 2 0 1 1 1
0 0 0 0 0 0
0 0 0 1 0 0
0 -2
```

Pehle view mein upar zeros ki row hai aur class 1 ka chance 0.5 hai. Doosra 0.982014 deta hai, aur average 0.741007 hai.

## Samasya samjho

- Start `pad, pad` photo khud hai; chhota `top` tasveer ko neeche khiskaata hai.
- Flip sabse ant mein hota hai, window par, padded photo par nahi.
- Har photo ki views ki apni list hai.

> **Note:** Training mein har photo ka ek random view lete hain. Kai views ka average prediction ke waqt ke liye hai.

## Hal tak pahuncho

### Example 1: ek chhoti row

Photo ek hi row 1 2 3 hai, aur border 1 column ki hai. Padded row 0 1 2 3 0 hai. Left 2 par window mein columns 2, 3 aur 4 hain: 2 3 0. Flip ho to column numbers 4, 3, 2 ban jaate hain aur view 0 3 2 hai.

**Kyun ye example?** Pehle padded row palatne se 0 3 2 1 0 aur phir 2 1 0 milta, jo galat view hai.

### Brute force

Chaar loops, photos, views, rows aur columns par. 60,000 view pixels aur das classes par har batch mein 600,000 dheeme steps lagte hain.

### Optimal

Row numbers start mein 0, 1, 2 waghairah jodne se bante hain. Column numbers bhi waise hi, flip ho to ulte. Broadcasting unhe jodta hai aur indexing ka ek step saare views utha leta hai. Ek product sabko score karta hai. `exp` se pehle sabse bada score ghatao taaki overflow na ho, aur chances ka average lo.

## Code likho

Input padho, `photo_views` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · views · height · width · classes) hai aur extra space O(n · views · height · width) hai.

Aam galti: Scores ka average lekar ek softmax lena. Tab bahut bade score wala ek view baaki sabko daba deta hai.

**Khiskaana ya palatna bas un numbers ka badlaav hai jinse tum index karte ho.**
