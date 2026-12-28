## Samasya

**Ek saath kai borders ke liye street ke andar wali rows ki cost nikalo, aur wo slope jo batati hai ki har border kaise sudhre.**

```text
Input           Output
1               0.583333333 0.166666667 0.333333333 0.666666667
3 2 2 0.5 0.5   0.583333333 -0.333333333 -0.833333333 -0.500000000
1 0 1
0 2 -1
2 1 1
0 1 0
1 0 -1
```

Border 1 sirf doosri row ka payment leta hai, phir bhi pehli row aadhe hisse se dhakka deti hai, kyunki wo theek kone par hai.

## Samasya samjho

- Sahi side wali row bhi deti hai jab uska margin 1 se kam ho.
- Kone wali row 0 deti hai par `corner` hisse se dhakka de sakti hai.
- Penalty sirf weights ki hai, bias ki kabhi nahi.

> **Note:** Kone par curve ko neeche se chhoone wali kai lines hoti hain. Har ek sahi slope hai, jise subgradient kehte hain, aur `corner` unmein se ek chunta hai.

## Hal tak pahuncho

### Example 1: ek weight, do rows

`w` 0.5 hai, `b` 0, `lam` 1. Row 1 mein 2 hai, label 1: margin 1, kone par. Row 2 mein 1 hai, label -1: margin -0.5, 1.5 deti hai. Cost 0.125 + 0.75 = 0.875. `corner` 0.5 ho to dhakke 1 aur -1 hain, isliye slope 0.5 hai.

**Kyun ye example?** Isme ek row kone par hai aur ek row galat side par.

### Brute force

Teen loops: borders, rows, numbers. Bade test mein 18 million multiplication lagte hain, plain Python mein bahut dheema.

### Optimal

`X @ W.T` ka shape `(n, m)` hai; `B` jodne se har bias apne column mein judta hai. Labels ko column bana kar guna karo to margins milte hain. 1 se compare karke hisse banao. Rows par `share * y * x` ka sum phir ek matrix product hai, shape `(m, d)`. `n` se bhaag do aur `lam * W` jodo.

## Code likho

Input padho, `street_penalty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · d) hai aur extra space O(n · m) hai.

Aam galti: `(n,)` shape wale `y` se guna karna: ya to error aata hai, ya `n` aur `m` barabar hon to rows aur borders mil jaate hain. `y[:, None]` use karo.

**Street se safe bahar wali rows kuch nahi bolti; sirf andar ya kinare wali rows border ko hilaati hain.**
