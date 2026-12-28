## Samasya

**Gaussian baadal ke har point ke liye log density aur wo disha do jisme wo sabse tezi se badhti hai.**

```text
Input   Output
1       -3.387183 -1.000000 0.000000
2 2     -2.387183 0.000000 0.000000
1 2
2 1
1 2
3 3
1 2
```

Pehla point (2, 1) door hai. `[[2, 1], [1, 2]] v = (2, 1)` solve karne par (1, 0) milta hai, isliye teer (-1, 0) hai. Quadratic form 2 hai, aur determinant 3 ke saath log density -3.387183 hai.

## Samasya samjho

- Gradient point ke hisaab se hai, centre ke hisaab se nahi, warna sign ulta ho jaata.
- Normalising constant log density ko badalta hai par teer ko nahi.
- Jahan baadal patla hai wahan teer lamba hai.

> **Note:** Is teer ko score kehte hain. Ise normalising constant nahi chahiye, isiliye generative models density ki jagah ise seekhte hain.

## Hal tak pahuncho

### Example 1: syaahi ka ek chapta dhabba

Centre (0, 0), variances 4 aur 1, koi link nahi, point (2, 2). Solution (0.5, 2) hai, isliye teer (-0.5, -2). Quadratic form 2 guna 0.5 plus 2 guna 2, yaani 5 hai.

**Kyun ye example?** Dono coordinates barabar door hain, phir bhi patli disha mein teer chaar guna tez hai.

### Brute force

Har point ke liye elimination phir se chalao. Har row par `d` ka cube lagta hai, jabki matrix kabhi badalta nahi.

### Optimal

Log density ek constant minus aadha quadratic form hai, aur symmetric matrix ke saath us form ka gradient do guna matrix guna doori hai. Isliye teer `cov v = x - mu` ke solution ka minus hai. Saari dooriyan columns bana kar ek baar solve karo. Har row ki doori guna uska solution, jod kar, quadratic form hai. 60 dimensions mein variance 0.000001 ke aas paas ho to determinant lagbhag ten to the minus 360 hai, jise float 0 likh deta hai, isliye seedha uska log maango.

## Code likho

Input padho, `crowd_arrows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^3 + n d^2) hai aur extra space O(n d + d^2) hai.

Aam galti: Aise determinant ka log lena jo pehle hi 0 ya infinity ban chuka hai.

**Solve karo, invert nahi, aur determinant ko shuru se log mein rakho.**
