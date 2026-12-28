## Samasya

**Har rang ke liye wo ek number nikalo jo uski copy ko sabse achha batata hai, aur batao ki phir bhi kitna farq hai.**

```text
Input   Output
1       3.000000 0.000000
2 3     2.000000 0.000000
2 1     2.000000 1.414214
0 3
1 1
1 0
1 -1
```

(1, -1) ki copy (1, -3) hai. Copy dot rang 4 hai, rang dot rang 2, isliye number 2 hai aur farq (-1, -1) bachta hai.

## Samasya samjho

- Dono arrays mein `V` ki har row ke liye ek entry hai.
- Gap 0 ka matlab hai ki rang apni line par rehta hai.
- Copy zero na ho tab bhi sabse achha number 0 ho sakta hai: tab copy right angle par khadi hai.

> **Note:** Is number ko Rayleigh quotient kehte hain. Ye eigenvector ke mote andaaze se eigenvalue ka bahut achha andaaza bana deta hai.

## Hal tak pahuncho

### Example 1: ek rang haath se

Table ki rows 1, 2 aur 2, 1, rang (2, 1). Copy (4, 5) hai. Copy dot rang 13, rang dot rang 5, isliye number 2.6. Farq (-1.2, 2.4) hai, length lagbhag 2.683.

**Kyun ye example?** Koi akeli jagah 2.6 nahi kehti: ratios 2 aur 5 hain.

### Brute force

Gap ka square parabola hai. Use teen labels par nikalo aur sabse neecha point padh lo, ek ek rang karke.

### Optimal

Gap ka square c - 2 b mu + a mu mu hai, jahan a rang dot khud, b copy dot rang aur c copy dot khud hai. Sabse neecha point b / a hai. Rang rows hain, isliye saari copies `V @ A.T` hain. Jagah jagah ke guna ko har row mein jodne se a aur b mil jaate hain, bina m by m table ke.

## Code likho

Input padho, `best_numbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n^2) hai aur extra space O(m n) hai.

Aam galti: `V @ A` likhna. Number phir bhi sahi hai, kyunki dono kram ka sum ek hi hai, par gap galat hai.

**Sabse achha akela number, rang ki apni line par copy ki parchhai hai.**
