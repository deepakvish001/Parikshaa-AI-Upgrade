## Samasya

**Level s se level e tak n seconds ke walks gino, jab rukne, upar aur neeche jaane ke kai tareeke hain.**

```text
Input     Output
3 3 1 2   8
1 0 0
2 1
1 1
```

Do baar rukna aur upar jaana 2 deta hai, upar-neeche-upar 4 deta hai, aur upar-upar-neeche 2, kul 8.

## Samasya samjho

- Levels ki ek hi jodi ke upar aur neeche ke numbers alag ho sakte hain.
- `n` ek billion aur `m` 12000 ho sakta hai, to n · m steps namumkin hain.
- `s`, `e` se upar, neeche ya barabar ho sakta hai.

> **Note:** Zero ladder ko kaat sakta hai.

## Hal tak pahuncho

### Example 1: do levels, saare numbers 1, level 1 se level 1

Q = (1 - x)(1 - x) - x² = 1 - 2x. Upar wala level P = 1 - x deta hai. P/Q = 1 + x + 2x² + 4x³ + ... n = 2 par do walks hain: ruko-ruko aur upar-neeche.

**Kyun ye example?** Poora aur chhota, dono determinants haath se check ho sakte hain.

### Brute force

Saare levels ki gintiyan ek second aage badhao, n baar. Ye 12 trillion steps hain.

### Optimal

n par series 1/(I - xT) ki entry (s, e) hai. Cramer's rule se ye chhota determinant bhaag poora determinant hai. T me sirf teen diagonals hain, to chhota wala neeche ke levels, upar ke levels aur beech ke seedhe steps me toot jaata hai. Har determinant do pichhle terms wale niyam se banta hai, jo polynomials ki 2 × 2 matrices ka product hai. Unhe halves me guna karo. P/Q ke coefficient n ke liye dono ko Q(-x) se guna karo. Q even ho jaata hai, to P ke wo terms rakho jinki parity n jaisi hai, aur n ko aadha karo.

## Code likho

Input padho, `countHistories` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:atom-energy-ladder-history-run]]

Time complexity O(m log² m + m log m log n) hai aur extra space O(m log m) hai.

Aam galti: start se neeche ke levels chhod dena. Walk pehle neeche jaakar wapas aa sakta hai.

**Path par walks determinants ka bhaag hain, aur bahut bada n sirf karib 30 baar aadha hota hai.**
