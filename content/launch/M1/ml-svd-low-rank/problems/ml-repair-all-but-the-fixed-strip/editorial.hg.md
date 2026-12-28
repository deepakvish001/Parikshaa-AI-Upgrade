## Samasya

**Sirf khule columns badlo taaki poori table simple ho aur weighted damage sabse kam ho.**

```text
Input     Output
2         5.000000 2.000000
3 3 1 2   3.000000 0.000000
1 1 1     0.000000 0.000000
2 5 2     1.000000
0 3 0     5.000000 2.000000
0 0 1     0.000000 0.000000
3 3 1 2   0.000000 1.000000
1 1 16    9.000000
2 5 2
0 3 0
0 0 1
```

Patti row 1 ko sambhalti hai. Rows 2 aur 3 ke numbers 3 aur 1 ke liye ek layer bachti hai; wo usko milti hai jise khona mehnga hai, pehle 9 aur 1 mein se, phir 9 aur 16 mein se.

## Samasya samjho

- Barabar ya mix wale patti columns apni ginti se kam layers use karte hain.
- `impossible` sirf patti par tika hai, daayein hisse par nahi.
- Care numbers badalte hain ki kaunsi directions right angle par hain, isliye wo shadow par bhi asar karte hain.

> **Note:** Saare columns repair karke patti wapas chipkana paas dikhta hai, par tab patti naye columns ke liye ajnabi hai, aur table ko k + r layers tak chahiye ho sakti hain.

## Hal tak pahuncho

### Example 1: ek row wali patti

Patti (1, 0) hai, khule columns (4, 1) aur (2, 3) hain, aur k 1 hai. Patti hi ek layer use kar leti hai, isliye naye columns (4, 0) aur (2, 0) hain. Damage 1 + 9 = 10 hai. k = 2 ho to kuch badalna nahi padta.

**Kyun ye example?** Pehli row muft hai, jabki sabse bade numbers wahin hain.

### Brute force

k dimension ki un saari spaces mein dhoondho jinme patti ho. Wo anginat hain, isliye kisi cheez ko batana hoga ki sabse achhi kaunsi hai.

### Optimal

Rows ko care ke root se scale karo. V nayi table ke saare columns ki space hai. Usme patti ki space F hai aur F ke right angle par zyada se zyada k - r directions W. Di hui V ke liye sabse achha naya column purane ki V par shadow hai. Pythagoras se damage F ke bahar bacha hua R minus W par uski shadow ke squares hai. Isliye W ko bache hue N ka zyada se zyada hissa pakadna hai, aur N ki pehli k - r layers yahi karti hain. Unhe F wali shadow mein jod do.

## Code likho

Input padho, `repair_map` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · min(m, n)) hai aur extra space O(m · n) hai.

Aam galti: Ant mein care se divide karna jabki scale uske root se kiya tha.

**Jo fixed hai uska kharch pehle do, phir jo bacha wo sabse bade bache hisson par lagao.**
