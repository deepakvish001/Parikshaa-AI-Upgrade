## Samasya

**Program ko theek karo taaki wo har guess aur uske apne sach ke difference ke squares ka average return kare.**

```text
Input      Output
2          2.666667
3          9.000000
40 52 65
42 50 65
1
7
10
```

Guess -2, 2 aur 0 se chooke. Squares ka jod 8 hai, aur 8 / 3 = 2.666667.

## Samasya samjho

- `guess` ka shape `(n, 1)` hai: ek column ki table.
- `truth` ka shape `(n,)` hai: seedhi list.
- Har class ka jawab ek hi number hai.

> **Note:** Ye bug mashhoor hai kyunki kuch tootta nahi. Model train hota hai, number hilta hai, bas uska size galat hota hai. Pehle shapes dekh lo to ek minute mein mil jaata hai.

## Hal tak pahuncho

### Example 1: chhote numbers wale do bachche

Guess 1 aur 5, sach 1 aur 5. Sahi squares 0 aur 0 hain, isliye error 0 hai. Kharab program 1 - 5 aur 5 - 1 bhi banata hai, jinke squares 16 aur 16 hain. Uska average 32 / 4 = 8 hai.

**Kyun ye example?** Guess ekdum sahi hain, isliye poora 8 un jodon se aata hai jinhe milna hi nahi chahiye tha.

### Brute force

Bachchon par ek loop, jo har bachche ke apne difference ka square jodta hai. Ye sahi aur seedha hai, aur tez version ko check karne ka achha tareeka hai.

### Optimal

Broadcasting shapes ko daayein se milata hai. `(n, 1)` aur `(n,)` mein 1 ke saamne `n` aata hai, isliye column phail jaata hai aur result ka shape `(n, n)` ho jaata hai. `guess[:, 0]` se wo akela column nikaal lo. Ab dono shapes `(n,)` hain, aur minus jagah-jagah chalta hai.

## Code likho

Input padho, `mean_squared_error` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Difference ki jagah average badalna. Kisi aur number se divide karne par wo jode nahi hatte jo hone hi nahi chahiye.

**Ghatane se pehle dono shapes zor se bolo.**
