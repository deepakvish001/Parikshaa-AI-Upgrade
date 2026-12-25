## Samasya

**Har student ne apne block ke paise ka kitna hissa diya?**

```text
Input           Output
1               north asha 87.50
4               north binu 12.50
north asha 30   south asha 100.00
south asha 50
north binu 10
north asha 40
```

North ki rows ka jod 80 hai. asha do baar hai, 30 aur 40, to uske 70 yaani 87.50 percent, aur binu ke 12.50. South ki row same naam ke doosre student ki hai, jisne us block ke poore 50 rupees diye.

## Samasya samjho

- Kharid ko pehle block ke har student ke hisaab se jodna hai.
- Key block aur student ka pair hai, sirf naam kabhi nahi.

> **Note:** kisi block ka total 0 ho sakta hai.

## Hal tak pahuncho

### Example 1: baar baar kharid

Block red ki rows hain `x 2`, `y 5`, `x 3`. Pair se sum karne par x 5 aur y 5. Block total 10 hai aur dono students ke aage likha jaata hai. Har share `100 * 5 / 10`, yaani dono 50.00.

**Kyun ye example?** pehla sum na ho to x do baar 20 aur 30 percent ke saath dikhega.

### Brute force

Har pair ke sum ki dictionary rakho. Har pair ke liye same block ke saare pairs jodo aur divide karo. Chhote bill par theek hai, par har pair ko baar baar dekhta hai.

### Optimal

Do grouping hain. Pehle `groupby(["block", "student"], as_index=False)["rupees"].sum()` block ke har student ki ek row deta hai, dono keys se sorted. Phir in rows par block total chahiye, jo `paid.groupby("block")["rupees"].transform("sum")` deta hai. Column ko column se divide karte hi kaam khatam. Total 0 wale block mein `0 / 0` banta hai, jise pandas missing value rakhta hai, isliye `fillna(0.0)` usse 0 karta hai.

## Code likho

Input padho, `block_share` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `paid["rupees"].sum()` se divide karna, jo poore hostel mein share deta hai, block mein nahi.

**Share ka matlab pehle sum, phir apne group ke total se divide.**
