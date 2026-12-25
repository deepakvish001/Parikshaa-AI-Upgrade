## Samasya

**Dukaan se shuru hokar har hamper wale junction tak pahunchne wali sabse chhoti ride batao.**

```text
Input   Output
5 2     12
1 3
1 9
2 2
2 5
4 5
```

Zaroori galiyan 1-2 (3), 2-4 (2) aur 2-5 (5) hain, total 10. Dugna 20. Sabse door hamper junction 5 par, 8 door, to ride 12 hai.

## Samasya samjho

- Colony dukaan par rooted tree hai.
- Gali tab zaroori hai jab uske neeche koi hamper ho.
- Ride hamper par khatam hoti hai, to ghar ka ek raasta bach jata hai.

> **Note:** Orders par koi search nahi karni. Tree tay kar deta hai kaun si galiyan chalengi, sirf aakhri point free hai.

## Hal tak pahuncho

### Example 1: alag lambai wali do baahen

Dukaan se 2 aur 7 lambai ki do galiyan lo, dono ke end par hamper. Dono par aana jana 18 ka hai. Door wale par khatam karne se 7 bachta hai, to jawab 11: 2 jao, 2 lauto, 7 jao.

**Kyun ye example?** Isse dikhta hai ki order sirf ye badalta hai ki ride kahan khatam hoti hai.

### Brute force

Hampers ka har order try karke distance jodo. Das hampers par hi lakhon orders ho jate hain.

### Optimal

Zaroori gali neeche jate waqt chalni padti hai, aur wapas bhi, jab tak ride uske neeche khatam na ho. Round trip zaroori lambai ka dugna hota. Jo galiyan do baar nahi chalti wo dukaan se aakhri hamper tak ka path hain, isliye sabse gehra hamper chuno. Parent ka number child se chhota hai, to ek ulta pass zaroori galiyan mark karta hai aur ek seedha pass depth deta hai.

## Code likho

Input padho, `shortestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gift-hampers-lanes-without-ret-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse gehre hamper ki jagah poori colony ka sabse gehra junction ghata dena.

**Tree ko do baar chalo, phir ek sabse lamba path wapas le lo.**
