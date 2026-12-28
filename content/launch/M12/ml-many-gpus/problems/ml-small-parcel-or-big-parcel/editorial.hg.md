## Samasya

**Har size ke liye nikaalo ki dono tareeke kitna time lete hain, aur wo size jahan tez tareeka badalta hai.**

```text
Input                 Output
1                     7.000000 7.125000
4 2 1.00 2.00 0.500   28.000000 15.000000
1.00 8.00             1.066667
```

Chaar sheds ko 2 rounds andar aur 2 bahar chahiye, yaani 4 starts aur 4 poori tables, 2 baar jodna. Circle ko 6 starts chahiye par wo sirf 6 chauthai chalata hai.

## Samasya samjho

- Odd shed intezaar karta hai, isliye 5 sheds 5, 3, 2, 1 chalte hain: teen rounds.
- Jodne ka kharch sirf sum bante waqt lagta hai, baantte waqt nahi.
- 2 aur 3 sheds par dono tareeke barabar belts shuru karte hain, isliye switch size 0 hai.

> **Note:** Asli clusters bhi aise hi badalte hain: chhote messages tree se jaate hain, lambe ring mein.

## Hal tak pahuncho

### Example 1: aath sheds, jodna muft

a = 1, B = 1, c = 0 lo. Knock-out: 6 rounds, 6 + 6S. Circle: S/8 ke tukdon ke 14 rounds, 14 + 1.75S. Dono 4.25S = 8 par milte hain, lagbhag 1.882 MB.

**Kyun ye example?** Circle 8 belts zyada shuru karta hai, aur har MB usme se 4.25 ms wapas deta hai.

### Brute force

Har size ke liye har round chalao. 10,000 sheds par circle mein lagbhag 20,000 rounds hain, aur 30,000 sizes se 600 million steps bante hain.

### Optimal

Ek tarah ke saare rounds ka kharch barabar hai, isliye sirf unki ginti maayne rakhti hai. $R$ sabse chhota number ho jismein $2^R \ge k$. Knock-out tareeka $2R(a + S/B) + RcS$ leta hai. Circle $2(k-1)(a + S/(kB)) + (k-1)cS/k$ leta hai. Dono `S` ki seedhi lines hain. Switch size `S = 0` par ka farq divide slope ka farq hai. `k ≥ 2` par knock-out line hamesha zyada khadi hai, isliye divide karna safe hai.

## Code likho

Input padho, `belt_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Logarithm ko neeche round karna. Ye 4, 8 aur 16 sheds par sahi hai aur unke beech ke saare numbers par galat.

**Starts aur MB alag alag gino; chhoti table ko pehle ki fikr hai, badi ko doosre ki.**
