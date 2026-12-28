## Samasya

**Right angle par wo k directions dhoondho jinke saath readers sabse zyada badalte hain, unke variances aur tay sign ke saath.**

```text
Input   Output
1       50.000000 12.500000
5 2 2   0.600000 0.800000
0 0     0.800000 -0.600000
12 16
10 5
2 11
6 8
```

Average reader (6, 8) se dekhein to char readers (0.6, 0.8) ke saath 10 aur -10 par, aur (0.8, -0.6) ke saath 5 aur -5 par hain. Isse 50 aur 12.5 milte hain.

## Samasya samjho

- Har direction jawab ki ek row hai aur uski length 1 hai.
- Variances sabse bade se shuru hote hain.
- Sign rule sabse badi absolute value dekhta hai, pehli entry nahi.

> **Note:** Do programs dono sahi hokar bhi ulte signs print kar sakte hain. Tay rule se ek saal ka result agle saal se compare ho sakta hai.

## Hal tak pahuncho

### Example 1: ek line par teen readers

Loans (1, 1), (2, 3), (3, 5). Average (2, 3) hai aur centred rows (-1, -2), (0, 0), (1, 2) hain. Covariance table 1, 2 aur neeche 2, 4 hai. Direction (1, 2) ko 2.236 se divide karke (0.447, 0.894) milta hai, aur uska variance 5 hai.

**Kyun ye example?** Poora variance, 1 + 4 = 5, ek hi direction par hai, kyunki teeno readers ek line par khade hain.

### Brute force

Readers aur shelves ke pairs par loops se covariance banao, phir axes ke pairs ghumao jab tak table diagonal na ho jaaye. 200 shelves aur 500 readers par sirf pehla hissa hi plain Python mein 20 million products hai.

### Optimal

w ke saath variance w guna S guna w hai, jahan S covariance table hai. Length 1 wali saari directions mein iski sabse badi value sabse bada eigenvalue hai, jo uske eigenvector par milti hai; baaki right angle par aati hain. `eigh` symmetric tables ke liye hi bana hai. Uska badhta kram ulta karo, columns lo, aur jis direction ki sabse badi entry negative ho use palat do.

## Code likho

Input padho, `main_directions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d + d^2) hai.

Aam galti: `vectors[0]` ko pehla eigenvector samajhna. Wo row hai; eigenvector column `vectors[:, 0]` hai, aur wo sabse chhote eigenvalue ka hai.

**Covariance table ko har direction ka variance pata hai; uske eigenvectors sabse kinare wale hain.**
