## Samasya

**Staple karne ka niyam follow karke aakhri gaddi batao.**

```text
Input     Output
4 10      3
3 3 5 2   6 5 2
```

3 pages wali do files 6 banati hain. Phir 5, 6 ke upar hai aur 2, 5 ke upar. Dono jagah neeche wala bundle bada hai, to aur kuch staple nahi hota.

## Samasya samjho

- Staple sirf upar ke do bundles ke beech check hota hai.
- Ek nayi file lagataar kai staples chala sakti hai.
- Dono conditions zaroori hain: sizes ka kram aur capacity.

> **Note:** Gaddi me neeche wala bundle tab tak nahi badalta jab tak uske upar ka sab kuch uske padosi me na mil jaaye.

## Hal tak pahuncho

### Example 1: ek badi file se chain

`c = 20` aur files 7, 4, 2, 6 lo. Gaddi 7, phir 7 4, phir 7 4 2 hai. 6 aane par 2 aur 6 milkar 8. Ab 4, 8 se chhota hai aur total 12 hai, to 4 aur 8 milkar 12. Phir 7 aur 12 milkar 19, jo 20 me fit hai. 19 ka ek bundle bacha.

**Kyun ye example?** Isse dikhta hai ki ek check kaafi nahi, aur capacity bade ho chuke bundle par lagti hai.

### Brute force

Har file ke baad poori gaddi me staple hone wali jodi dhoondho. Gaddi sahi aati hai, par 100000 files jo kabhi nahi judti un par karib 5 billion checks lagte hain.

### Optimal

Sirf top badal sakta hai, to gaddi ko stack rakho. Nayi file ko `top` maano. Jab tak neeche wala bundle `top` se bada nahi aur dono ka total `c` ke andar hai, use pop karke `top` me jodo. Phir `top` push karo. Har file ek baar push aur zyada se zyada ek baar pop hoti hai, to kaam linear hai.

## Code likho

Input padho, `finalPile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:staple-file-bundles-on-desk-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `while` ki jagah `if` lagana, ya totals ko 32-bit number me rakhna.

**Jab sirf ek end badalta ho, to stack kaam karta hai.**
