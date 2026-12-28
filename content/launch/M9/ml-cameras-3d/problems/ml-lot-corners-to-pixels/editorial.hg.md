## Samasya

**Lot ke har point ke liye batao ki wo camera ke peeche hai, picture ke bahar hai ya dikhta hai, aur kis pixel par.**

```text
Input         Output
1             2 130.000000 40.000000
4 160 120 1   2 130.000000 40.000000
100 0 80      1 180.000000 60.000000
0 100 60      0 0.000000 0.000000
0 0 1
1 0 0
0 -1 0
0 0 -1
0 0 10
5 2 0 1
-10 -4 0 -2
10 0 0 1
0 0 12 1
```

Pehli do rows ek hi jagah hain, (5, 2, 0), pixel (130, 40) par; teesri picture se bahar hai aur chauthi camera ke upar.

## Samasya samjho

- `R` lot ke axes ko right, down aur forward mein badalta hai.
- Direction ki koi depth nahi jise `near` se compare karein; use bas aage ki taraf hona chahiye.
- Bahar wala point bhi apna pixel batata hai, jo saamne nahi hai wo zero batata hai.

> **Note:** Formula camera ke peeche ki jagah ko bhi pixel de deta hai, centre ke paar ulta. Isliye depth pehle dekhte hain.

## Hal tak pahuncho

### Example 1: 2 ki height par camera, sadak ki taraf dekhta hua

Camera coordinates (X, Y, Z) hain aur Y neeche ki taraf hai. Sadak par 4 aage pada patthar (0, 2, 4) hai: v = 100 · 2 / 4 = beech se 50 neeche. 8 aage par 25 neeche, 20 aage par 10 neeche. Sadak ki direction (0, 0, 1) hai: 0 neeche, yaani horizon.

**Kyun ye example?** Patthar direction wale pixel ki taraf khisakta hai, isliye w = 0 door ki jagahon ki limit hai.

### Brute force

Jagah aur direction ki alag branch wala loop sahi hai, par bahut points par plain Python mein dheema.

### Optimal

Saari rows ke liye (x, y, z) - w·C lo, phir `R` se multiply karo. Jagah ke liye ye asli vector ka w guna hai. Pixel ek quotient hai, isliye wahan w kat jaata hai. Depth teesra number divided by w hai. Depth se masks banao, sirf saamne wale points par divide karo, phir edges se compare karo.

## Code likho

Input padho, `lot_to_pixels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Negative w se divide kiye bina teesre number ka sign dekh lena.

**Factor w pixel mein kat jaata hai, depth mein kabhi nahi.**
