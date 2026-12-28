## Samasya

**Batch ke har column ko mean 0 aur spread 1 par lao, phir spread `gamma` aur centre `beta` par, aur means aur variances bhi return karo.**

```text
Input          Output
1              5.0000000 200.0000000 4.0000000
4 3 0.000001   5.0000000 10000.0000000 4.5000000
1 2 -1         -1.3416407 8.0000000 -0.9142134
0 10 0.5       -0.4472136 12.0000000 1.9142134
2 100 7        0.4472136 12.0000000 0.5000000
4 300 1        1.3416407 8.0000000 0.5000000
6 300 4
8 100 4
```

Column 1 ke numbers 2, 4, 6, 8 ka mean 5 aur variance 5 hai. Column 2 ke numbers 200 se dono taraf 100 door hain, isliye wo 8 ya 12 par khatam hote hain.

## Samasya samjho

- Ek column doosre column ko kabhi nahi dekhta.
- Ek ghar ka result uske batch ke baaki gharon par depend karta hai.
- Constant column apne `beta` par khatam hota hai, `gamma` kuch bhi ho.

> **Note:** Poore numbers wala input ek jaal hai: means aur results mein decimals hote hain, isliye unhe apne arrays chahiye.

## Hal tak pahuncho

### Example 1: teen ghar, ek feature

Column 1, 4, 10 lo, gamma 2, beta 1 aur bahut chhota eps. Mean 5 hai, dooriyan -4, -1, 5 hain aur variance 42 / 3 = 14, jiska root 3.742 hai. To z -1.069, -0.267, 1.336 hai aur y -1.138, 0.465, 3.673.

**Kyun ye example?** Haath se dekh sakte ho ki y ka mean 1 aur spread 2 hai, theek beta aur gamma.

### Brute force

Ek ke baad ek column nikalo aur loop mein uske numbers jodo. Jawab sahi hai, par `N * D` steps mein se har ek dheeme Python mein chalta hai.

### Optimal

Axis 0 par average lo, isse har column ka ek number bachta hai, shape `(D,)`. Use table mein se ghatao: NumPy `(D,)` ko har row se mila deta hai. In dooriyon ke squares ka average axis 0 par lo, yahi variance hai; eps jodo, root lo aur divide karo. Phir gamma se guna karo aur beta jodo, unki shape bhi `(D,)` hai.

## Code likho

Input padho, `level_columns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N D) hai aur extra space O(N D) hai.

Aam galti: eps chhod dena kyunki dimaag wale samples mein kuch spread hota hai. Ek constant column aaya aur poora network `nan` se bhar gaya.

**Rows jaati hain, columns rehte hain: batch wale axis par average lo.**
