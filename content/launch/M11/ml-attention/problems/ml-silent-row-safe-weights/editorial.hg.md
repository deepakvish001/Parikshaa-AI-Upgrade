## Samasya

**Masked softmax ko theek karo taaki bahut bade scores, chhupi jagahon ka kachra aur khaali rows, sabme sahi weights aur sum ka sahi log mile.**

```text
Input                  Output
1                      0.500000 0.500000 0.000000 0.693147181
3 3                    0.500000 0.000000 0.500000 1.69314718
0.0000 0.0000 5.0000   0.000000 0.000000 0.000000 silent
1.0000 nan 1.0000
2.0000 3.0000 4.0000
1 1 0
1 0 1
0 0 0
```

Row 1 zor wale 5 ko chhupati hai, isliye do zero weight baant lete hain aur unke exponentials ka sum 2 hai. Row 3 ke paas sunne ko koi nahi, isliye weights 0 hain aur khaali sum ka log silent likha jaata hai.

## Samasya samjho

- Weights ke liye sirf kept scores ke beech ka antar maayne rakhta hai.
- Chhupa `nan` 0 se multiply karke nahi hatta, kyunki `nan` guna 0 bhi `nan` hai.
- `L` scores ke saath chalta hai: har score mein 10 jodo to `L` mein bhi 10 judta hai.

> **Note:** Language model mein yahi sum ka log scores ko loss mein badalta hai, isliye use bhi surakshit hona chahiye.

## Hal tak pahuncho

### Example 1: scores 1002 aur 1000 wali row

Sabse bada score 1002 hai. Antar 0 aur -2 hain, exponentials 1 aur 0.1353, unka sum 1.1353. Weights 0.8808 aur 0.1192 hain. L = 1002 + log 1.1353 = 1002.1269.

**Kyun ye example?** Asli scores ka koi bhi exponential float mein nahi aata, phir bhi is hisaab ka har number chhota hai.

### Brute force

Har row ke kept scores list mein lo, unka sabse bada value ghatao aur jodo. Ye sahi hai, dheema sirf isliye ki Python har jagah par chalta hai.

### Optimal

Chhupi jagahon par minus infinity chunaav se rakho, multiply se nahi. Har row ka sabse bada value lo; wo minus infinity sirf silent rows mein hota hai, wahan 0 rakh do. Ghatao, exp lo aur sum karo. Silent rows ka divisor 1 rakho. L sabse bada score jama sum ka log hai, aur silent rows ke liye minus infinity.

## Code likho

Input padho, `safe_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m) hai aur extra space O(n m) hai.

Aam galti: Chhupi jagahon par -1e9 likhna. Ye saalon chalta hai aur phir koi kept score usse bhi neeche aa jaata hai.

**Pehle sabse bada kept score ghatao, phir row mein kuch bhi overflow nahi ho sakta.**
