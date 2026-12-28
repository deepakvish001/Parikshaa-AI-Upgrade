## Samasya

**Jab ghante sirf landmarks ke zariye jude hon, tab readings ki log density aur naye ghanton ka mean aur variance nikalo, n by n matrix ke bina.**

```text
Input         Output
1             -2.96824468
1 1 2 2 1 1   2.00000000 0.66666667
0             0.00000000 2.00000000
3
0
0 50
```

Akela landmark reading par hi baitha hai, isliye kuch nahi khota: model wahi aam jawab deta hai, reading ka do tihai aur variance 0.666667.

## Samasya samjho

- `q` asli variance se kabhi zyada nahi ho sakta: saare landmarks se door wo 0 hai.
- Naya ghanta apna poora variance `s` rakhta hai, isliye model wahan unsure hai.
- `v` variance hai aur sirf readings ka hai.

> **Note:** Mean to `m` columns par seedhi ridge se bhi aa sakta hai. Density ko determinant bhi chahiye, aur zyada galtiyan wahin chhupti hain.

## Hal tak pahuncho

### Example 1: ek landmark, do readings

B ko column (1, 1) maano, v = 1 aur y = (2, 0). Tab S = 1 + 2 = 3 aur b = 2. Fit (4 - 4/3) / 1 = 2.6667 hai, aur C ka determinant 3 guna 1 ki power 1, yaani 3. Seedhe dekho to C ke diagonal par 2 aur bagal mein 1 hai: determinant 4 - 1 = 3.

**Kyun ye example?** Dono taraf haath se check ho jaati hain, badi bhi aur chhoti bhi.

### Brute force

C banao aur solve karo. 20,000 readings par use 3.2 GB aur trillions steps chahiye.

### Optimal

M ko L guna uske transpose mein todo. Tab Q, B guna uska transpose hai, jahan B landmarks aur readings ke kernel par L ko solve karke milti hai. vI + BB' ke inverse ko sirf size m ki S = vI + B'B chahiye, aur det C, det S guna v ki power n - m hai. Sab kuch S ke triangle se likho: fit y'y minus squares ka sum hai, v se divide; mean do solve kiye vectors ka product hai; variance s hai, minus jo hissa landmarks samjha sakte hain, plus v guna jo hissa readings ne khula chhoda.

## Code likho

Input padho, `landmark_gp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m^2 + r m^2) hai aur extra space O(n m) hai.

Aam galti: Variance ko q(x, x) se shuru karna. Tab model wahin sabse zyada sure hota jahan koi landmark nahi khada.

**Jab badi matrix noise plus koi patli cheez ho, to saara kaam patle hisse mein karo.**
