## Samasya

**Weight matrix ko low-rank update wali column dishaon aur column lambaiyon mein baanto, phir loss, do modes mein gradients aur ek step ke baad ka loss nikalo.**

```text
Input                 Output
1                     0.50000000 0.35051699
2 1 1 1 2 0.01 full   0.60000000
1                     2.56000000
4                     2.56000000
1                     -1.92000000
1
0
10
1
5 8
```

V (3, 4) hai aur m 10, isliye W (6, 8) hai, pehle output mein ek zyada: loss 0.5. Full gradients m ke liye 0.6, A ke liye 2.56 aur B ke liye (2.56, -1.92) hain; ek step se loss 0.35051699 ho jaata hai.

## Samasya samjho

- Har input feature ki ek lambai hai, jo column ki rows par neeche ki taraf naapi jaati hai.
- Loss ka average inputs par hai, outputs par nahi.
- `frozen` sirf $A$ aur $B$ ke gradients badalta hai, $m$ ke kabhi nahi.

> **Note:** Sirf low-rank tuning ko lambai aur disha dono unhi thode numbers se badalni padti hain. Alag karne se lambai ko apna number milta hai aur low-rank hissa columns ko ghumane ke liye bachta hai.

## Hal tak pahuncho

### Example 1: frozen mode mein ek column

V = (3, 4) ki lambai 5 hai, m = 10, isliye W = (6, 8). Target (5, 8) aur input 1 ke saath W ka gradient (1, 0) hai. (0.6, 0.8) ki taraf uske hisse ka size 0.6 hai, yahi m ka gradient hai. Frozen mein V ko (1, 0) guna 10 / 5 = (2, 0) milta hai. Full mein pehle (0.36, 0.48) hatta hai: (0.64, -0.48) guna 2 = (1.28, -0.96).

**Kyun ye example?** Full gradient V se right angle par hai: 3 guna 1.28 minus 4 guna 0.96 barabar 0 hai. Ye check har size par chalta hai.

### Brute force

Har train hone wale number ko hilao aur loss phir naapo. Ye sahi hai par har number ke liye chaar poore pass lagte hain; ise apne formulas ke test ke liye rakho.

### Optimal

Error nikalo, phir W ka gradient: errors guna inputs, bata N. Use V ke unit columns se guna karke har column mein jodo: ye m ka gradient hai. Full mode mein ye hissa ghatao. Columns ko m bata lambai se scale karo. Scale alpha / r ke saath, B ko ye matrix guna A transpose milta hai, aur A ko B transpose guna ye matrix.

## Code likho

Input padho, `dora_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N * d * k + r * d * k) hai aur extra space O(d * k) hai.

Aam galti: Lambai rows par naapna. Square matrix mein kuch crash nahi hota aur numbers theek lagte hain. d aur k alag rakh kar test karo.

**Jo forward pass bhaag mein kaat deta hai, wo asli gradient mein nahi hona chahiye.**
