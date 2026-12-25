## Samasya

**Numbered ghere ke wo tareeke gino jisme koi nuksaan wala pair padosi na ho.**

```text
Input   Output
5 2     20
1 2
2 3
```

Pairs ke sets khaali, {1-2}, {2-3} aur dono hain. Wo 120, 60, 60 aur 20 rings dete hain, to jawab 120 - 120 + 20 = 20.

## Samasya samjho

- Jagahon par number hain, to rotations alag ginte hain.
- Pairs zyada se zyada 18 hain, par paudhe 100000 tak.
- Pair sirf padosi hone par bura hai.

> **Note:** Inclusion-exclusion: jin rings me chune pairs saare padosi hain unhe sign (-1)^size ke saath jodo.

## Hal tak pahuncho

### Example 1: ek chain banane wale do pairs

n = 6 aur pairs 1-2, 2-3 dono chune hon to paudhe 1, 2, 3 ek block hain, order 123 ya 321. 4 blocks hain, to 6 · 3! = 36 jagah, guna 2 = 72 rings.

**Kyun ye example?** Do pairs wali chain ke 2 orders hain, 4 nahi.

### Brute force

Saare n! orders. n = 12 par hi lagbhag aadha arab.

### Optimal

Chune set S me har paudhe ke zyada se zyada do chune saathi ho sakte hain, warna S namumkin. Band loop namumkin hai jab tak usme saare n paudhe na hon; tab 2n rings hain. Warna S chains banata hai. j = |S| par n - j blocks hain, jinme c chains do ya zyada paudhon ki. Blocks numbered ghere me n · (n - j - 1)! tareekon se bharte hain aur har chain ke 2 direction hain. Subsets par recursion se chalo, union find ke saath jo wapas ho sake, to har step sasta hai.

## Code likho

Input padho, `countRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flower-ring-quarrelling-neighb-run]]

Time complexity O(n + 2^m) hai aur extra space O(n + m) hai.

Aam galti: har chain ki jagah har pair ke liye 2 se guna karna.

**Rokein kam hon to ye ginno ki kaunsi tooti hain.**
