## Samasya

**Readings ke har pair ke liye, apne apne mean se dooriyon ke product ka average nikalo, us divisor ke saath jo case batata hai.**

```text
Input     Output
1         4.000000 -3.000000
3 2 1     -3.000000 3.000000
1.0 4.0
3.0 1.0
5.0 1.0
```

Jis patient ki pehli reading sabse kam hai uski doosri sabse zyada hai, isliye products negative hain aur dono ka cell -3 hai.

## Samasya samjho

- Grid symmetric hai: pair (a, b) aur pair (b, a) ek hi hain.
- Diagonal par variances hain, jo kabhi negative nahi hote.
- Jo reading kabhi nahi badalti, uski row aur column 0 hote hain.

> **Note:** Cell ka size units par tika hai. Kilogram ki jagah gram mein wo hazaar guna bada hota hai, isliye alag readings ke cells ko aapas mein mat tolna.

## Hal tak pahuncho

### Example 1: shaam ki clinic ke do patients

Readings (2, 10) aur (6, 4) hain, ddof 0. Means 4 aur 7 hain. Dooriyan -2, 2 aur 3, -3 hain. Products -6 aur -6 hain, isliye cell -12 / 2 = -6 hai. Variances 4 aur 9 hain.

**Kyun ye example?** Har step mann mein check ho sakta hai, aur minus sign ki wajah saaf dikhti hai.

### Brute force

Readings ke har pair ke liye har do patients ko compare karo. 20,000 patients par har cell ke liye lagbhag 200 million patient pairs bante hain.

### Optimal

Column means hatao. Ab ek cell do columns ke product ka patients par sum hai, aur aise saare sums ek saath, palti hui table guna table, ek matrix product hain. n - ddof se divide karo, aur wo 0 ho to zeros return karo.

## Code likho

Input padho, `spread_grid` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2) hai aur extra space O(n d + d^2) hai.

Aam galti: Products ke mean mein se means ka product ghatana. Kaagaz par ye barabar hai, par million ke paas dono hisse lagbhag 10^12 hote hain aur chhota spread rounding mein kho jaata hai.

**Pehle centre karo, phir multiply.**
