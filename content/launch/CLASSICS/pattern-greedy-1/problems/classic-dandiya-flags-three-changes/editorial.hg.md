## Samasya

**Zyada se zyada teen jhande hilao taaki sabse unchi minus sabse neechi unchai sabse chhoti ho.**

```text
Input           Output
6               3
3 9 1 20 4 15
```

Sort karke unchaiyan 1, 3, 4, 9, 15, 20 hain. Teen sabse badi hataane par 1 se 4 bachta hai, yaani 3. Baaki teen batware 6, 11 aur 11 dete hain.

## Samasya samjho

- Hilaya hua jhanda kahin bhi rakh sakte ho, to use bache jhandon ke beech chhupa do.
- Jawab sirf un jhandon par depend karta hai jo nahi hilte.
- 4 ya kam jhande hon to jawab 0 hai.

> **Note:** Teen se kam jhande hilane ka koi fayda nahi, isliye teeno chaal hamesha use karo.

## Hal tak pahuncho

### Example 1: ek jhanda bahut neeche aur do bahut upar

7 unchaiyan -30, 5, 6, 7, 8, 40, 41 lo. Batware (neeche, upar): (0,3) 8 - (-30) = 38, (1,2) 8 - 5 = 3, (2,1) 40 - 6 = 34, (3,0) 41 - 7 = 34. Jawab 3 hai.

**Kyun ye example?** Sabse achha batwara dono siron ko use karta hai, to sirf ek sira aazmane se wo chhoot jaata.

### Brute force

n me se teen jhande har tarah se chuno aur baaki ko naapo. 50000 jhandon ke liye lagbhag 2·10^13 chunaav hain.

### Optimal

Jhanda hilana use hataane jaisa hai. Spread chhota karne ke liye sabse neeche ya upar wale hi hataane padte hain, beech wala hataane se kuch nahi badalta. Isliye sort karke `k` = 0 se 3 tak neeche se `k` aur upar se `3 - k` hatao, aur sabse chhota `b[n-4+k] - b[k]` rakho. Sorting `O(n log n)` leti hai.

## Code likho

Input padho, `narrowestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-dandiya-flags-three-ch-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ek-ek jhanda karke faisla karna, ya sirf ek taraf se hataana. Do unchaiyon ke antar ko 64 bit bhi chahiye.

**Jab sirf sire matter karte hain, to sort karo aur sire kaatne ke saare tareeke aazmao.**
