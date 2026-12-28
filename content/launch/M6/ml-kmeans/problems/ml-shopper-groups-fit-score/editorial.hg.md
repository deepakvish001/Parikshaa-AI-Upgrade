## Samasya

**Har shopper ki apne group tak mean distance ko sabse paas wale doosre group tak ki mean distance se compare karo.**

```text
Input   Output
1       0.516667
3 1     0.775000 0.000000
0
2
10
4 4 7
```

Do shoppers 2 ki doori par hain aur teesre se kareeb 9 door, isliye unka score 0.8 ke paas hai; akele teesre ka 0.

## Samasya samjho

- `a` khud shopper ko chhod deta hai, isliye uska divisor group size minus 1 hai.
- `b` poore groups ko dekhta hai, sabse paas wale ek shopper ko nahi.
- Group numbers sirf naam hain: wo bade ho sakte hain aur unmein gaps ho sakte hain.

> **Note:** Is score ko asli labels nahi chahiye. Isiliye isse unhi shoppers par groups ki alag alag ginti compare ki jaati hai.

## Hal tak pahuncho

### Example 1: border wala shopper

Group A 0 aur 4 par, group B 6 aur 8 par. 4 wale shopper ke liye: a = 4, b = (2 + 4) / 2 = 3. Score (3 - 4) / 4 = -0.25 hai, yaani B zyada paas hai. 0 wale shopper ke liye: a = 4, b = 7, score 3 / 7 = 0.43.

**Kyun ye example?** Ek hi group ke do shoppers ko ulte sign milte hain, jo group ka ek akela number chhupa deta.

### Brute force

Saare pairs par chalo aur distances group ke hisaab se jama karo. 3,000 shoppers par plain loop mein ye 9 million distances hain, bahut dheema.

### Optimal

NumPy se distance matrix nikaalo, uske columns ko group ke hisaab se sort karo aur columns ke har block ko jodo. Isse `n` by groups ki sums table milti hai. Apne column ko size minus 1 se aur baaki ko unke size se divide karo, apna column chhupao aur row ka minimum lo.

## Code likho

Input padho, `fit_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 d) hai aur extra space O(n^2) hai.

Aam galti: Akele shopper ko a = 0 ke saath chhod dena, jisse kuch saabit na karne wale group ko sabse achha score 1 mil jaata hai.

**Sums ki ek table, shopper by group, score ke dono hisse rakhti hai.**
