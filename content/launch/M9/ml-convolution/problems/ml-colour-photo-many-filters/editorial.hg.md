## Samasya

**Dher ki har photo ko layer ke har filter se guzaaro, jahan filter saare channels ek saath padhta hai aur uska ek hi bias hai.**

```text
Input               Output
1                   1 2 1 2
1 2 2 3 2 2 2 1 0   4.5000 1.5000
1 0 2               -1.0000 8.0000
0 1 1
2 1 0
1 0 3
1 0
0 1
0 1
1 0
1 1
1 1
-1 0
0 2
0.5 -1
```

Filter 1 ko pehli position par dono channels se 2 aur 2 milta hai aur 0.5 ek baar judta hai: 4.5. Ek position daayein channels se 1 aur 0 milta hai, isliye 1.5.

## Samasya samjho

- Output tables ki ginti filters ki ginti hai, input channels ki nahi.
- Channels ek hi sum mein judte hain; wo alag nahi rehte.
- Dher ki photos ek doosre ko kabhi nahi chhooti.

> **Note:** "2-D" shabd sirf ye batata hai ki filter kaise sarakta hai. Filter khud numbers ka ek block hai jiski gehraai $C$ hai.

## Hal tak pahuncho

### Example 1: ek pixel, teen channels

Pixel (4, 1, 3) hai aur kernels 1 by 1 hain. Filter 1 ke weights (1, 0, 2) aur bias 1: 4 + 0 + 6 + 1 = 11. Filter 2 ke weights (0, 5, -1) aur bias 0: 5 - 3 = 2. Teen channels aaye, do gaye.

**Kyun ye example?** Sarakna hata do to sirf channels ka sum aur bias dekhne ko bachta hai.

### Brute force

Saat loops, formula ke har akshar ke liye ek. Sabse bade case mein lagbhag 120 million products hain, plain Python itna samay mein nahi kar sakta.

### Optimal

Python loops sirf kernel ki jagahon `(i, j)` par rakho, zyada se zyada 49. Ek jagah ke liye saari photos ki saari positions padded dher ka ek step wala slice padhti hain, shape (N, C, A, B). Us jagah ke weights ka shape (O, C) hai. Saanjhe channel axis par sum karne se (N, O, A, B) milta hai, jo output mein judta hai. Output shuru se hi bias ke saath banta hai.

## Code likho

Input padho, `filter_photos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N O A B C kh kw) hai, poore arrays ke sums mein, aur extra space O(N C H W + N O A B) hai.

Aam galti: Bias ko channels wale loop ke andar jodna. 32 channels hon to wo 32 baar gin jaata hai.

**Ek filter saare channels padhta hai, ek table likhta hai, aur ek bias jodta hai.**
