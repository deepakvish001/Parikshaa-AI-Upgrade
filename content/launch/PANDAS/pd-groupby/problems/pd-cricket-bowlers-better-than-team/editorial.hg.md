## Samasya

**Kaunse bowlers apni team se kam runs per ball dete hain, aur har team mein unme se best k kaun?**

```text
Input                Output
1                    Lions Ravi 2 18 16 5.33
4 12 2
1 Lions Ravi 12 10
1 Lions Amit 6 14
2 Lions Ravi 6 6
2 Lions Sonu 6 12
```

Lions 30 balls mein 42 runs dete hain. Ravi 18 mein 16 deta hai, saaf kam, aur uski balls kaafi hain. Baaki dono ki sirf 6 balls hain.

## Samasya samjho

- Bowler team aur naam dono se pehchana jaata hai.
- Economy sums ka ratio hai, ratios ka mean kabhi nahi.
- Team ke figure mein har spell aata hai, unka bhi jo qualify nahi karenge.

> **Note:** `matches` alag matches ginta hai, rows nahi.

## Hal tak pahuncho

### Example 1: mehenga part-time bowler

A 12 balls mein 14 runs, B 12 mein 16, aur C 1 ball mein 6, `B = 12` ke saath. Team 25 balls mein 36 deti hai, 8.64. A ka 7.00 aur B ka 8.00, to dono qualify. C ke bina team 7.50 hoti aur B galat tareeke se bahar ho jaata.

**Kyun ye example?** ye dikhata hai ki baseline filter se pehle banana zaroori hai.

### Brute force

Har team ke har bowler ke liye saare spells dekh kar uske aur team ke totals nikalo. Sahi hai, par har bowler ke liye table ek baar padhni padti hai.

### Optimal

Team aur bowler par ek named aggregation matches ka `nunique` aur sums deta hai. Team par `transform("sum")` har row par team totals rakh deta hai. Cross-multiply karne se do ratios poore numbers mein compare ho jaate hain. Phir dono rules se filter karo, economy nikalo, team, economy aur naam se sort karo, aur har team ka `head(k)` lo.

## Code likho

Input padho, `tight_bowlers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: spell economies ka average lena, ya team economy se pehle chhote bowlers ko hata dena.

**Baseline sab kuch se banao, filter baad mein karo.**
