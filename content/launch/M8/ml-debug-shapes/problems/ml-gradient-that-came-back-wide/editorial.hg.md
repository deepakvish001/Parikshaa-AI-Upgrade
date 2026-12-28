## Samasya

**Us function ko theek karo jo chaude gradient ko uske array ki shape mein wapas laata hai.**

```text
Input         Output
1             2 2 1 7.00000000 9.00000000
2 2 1         1 3 1.00000000 6.00000000 4.00000000
1 2           0 7.00000000
1 3
1 2 3
0
5
1 0 2 0 3 1
```

`a` mein har row ke liye ek entry hai, isliye uski slopes `G * b` ke row totals hain: 7 aur 9.

## Samasya samjho

- Ek chhoti entry `y` ki kai entries ko feed kar sakti hai, aur loss un sab ko mehsoos karta hai.
- Gradient ki shape hamesha uske apne array wali hoti hai.
- Shapes daayein sire se milti hain, isliye kami wali axes baayein hoti hain.

> **Note:** Sahi shape aur sahi total kamzor saboot hain. Ek entry ko hilana mazboot saboot hai.

## Hal tak pahuncho

### Example 1: 2 rows aur 2 columns ki table

Chauda array 1, 2 ke neeche 5, 6 hai aur shape (2, 1) hai. Rows ka jod 3 aur 11 hai. Mila hua program memory ko (1, 2) aur (5, 6) mein kaatta hai, dono ko khada karta hai aur jodta hai: 1 + 5 = 6 aur 2 + 6 = 8. Ye columns ke totals hain.

**Kyun ye example?** Rows aur columns ke totals alag hain, isliye gadbad saaf dikhti hai.

### Brute force

`y` ki har entry par jao, dekho usne `a`, `b` aur `c` ki kaunsi entry use ki, aur uska hissa wahan jodo. Ye seedha formula hai, par Python ka dheema loop hai.

### Optimal

Mila hua reshape tabhi chalta hai jab saari phaili axes baayein hon, kyunki tab memory mein poori copies ek ke baad ek padi hoti hain. Aam taur par phaili axes ki list banao: jo hain hi nahi, aur jinka size 1 hai. Axes rakhte hue un par jodo. Jo bachta hai uski shape chhoti wali hai, aage kuch 1 ke saath, aur aakhri reshape unhe hata deta hai bina koi number hilaye.

## Code likho

Input padho, `fit_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size of y) hai aur extra space O(size of y) hai.

Aam galti: Phaili axes par mean lena. Tab copies ki ginti ke saath slope sikudti jaati hai.

**Aage copy karna matlab peeche jodna, theek unhi axes par.**
