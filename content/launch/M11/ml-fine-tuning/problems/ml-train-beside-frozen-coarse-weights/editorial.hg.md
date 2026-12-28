## Samasya

**Ek matrix ko block dar block table par gol karo, phir bagal ke do patle factors par ek training step lo.**

```text
Input                                                                                                                    Output
1                                                                                                                        0.08000000 0.62500000 0.29300000
2 2 1 1 2 1 0.200                                                                                                        0.80000000 1.00000000
-1.0000 -0.7000 -0.5200 -0.3900 -0.2800 -0.1800 -0.0900 0.0000 0.0800 0.1600 0.2500 0.3400 0.4400 0.5600 0.7300 1.0000   0.10000000
1.00 0.45                                                                                                                0.80000000
-2.00 0.60
1.00 1.00
0.00
1.00
1.00 0.00
1.50 -2.00
```

Sabse badi chook 0.60 ki jagah 0.68 hai. Residuals -0.5 aur 1 hain, isliye loss 1.25 / 2 = 0.625 hai, aur step ke baad 0.293.

## Samasya samjho

- Chaar bits 16 levels mein se ek ka naam batate hain; har block apna scale bhi rakhta hai.
- Chhote blocks weights ke zyada paas rehte hain par scales zyada lagte hain.
- Factors rounding error ka ek hissa theek karna bhi seekh lete hain.

> **Note:** Rounding ke andar se koi derivative nahi liya jaata. Gol matrix loss mein bas ek constant hai.

## Hal tak pahuncho

### Example 1: ek weight, ek example

Maano stored weight 1 hai, A = 2, B = 1, alpha = 1, r = 1, x = 1 aur y = 1. Output 1 + 2 = 3, residual 2, loss 4. G 2 · 2 · 1 = 4 hai, isliye B ko 4 · 2 = 8 aur A ko 1 · 4 = 4 milta hai. lr 0.1 ke saath: A = 1.6, B = 0.2, output 1.32 aur loss 0.1024.

**Kyun ye example?** Dono gradients purani values lete hain: 8 A = 2 se aata hai, 1.6 se nahi.

### Brute force

Har weight ke liye 16 levels scan karo aur examples, outputs, ranks aur inputs ke chaar nested loops mein slopes jodo.

### Optimal

List ko bharo, har block ko ek row do, row ke scale se divide karo aur pehla wo level lo jiska distance sabse chhote distance se tie limit ke andar hai. Step ke liye R residuals hain aur `G = s * 2 / (k m) * R.T @ X`. Tab A ka gradient `B.T @ G` hai aur B ka `G @ A.T`.

## Code likho

Input padho, `coarse_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k m n) hai aur extra space O(k m + m n) hai.

Aam galti: Pehle A badalna aur B ke liye naya A lena. Wo doosra tareeka hai aur uske numbers alag hain.

**Rounding memory bachati hai, seekhne ka kaam patle factors karte hain.**
