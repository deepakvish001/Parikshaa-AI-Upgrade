## Samasya

**"Ye us se pehle" wale lessons se ek baar guzro, har baar teen rows hilao, aur ant mein naapo ki order kitna sahi hai.**

```text
Input           Output
1               0.693147 1.000000
1 2 1 1 0.5 0   2.000000
2               1.500000
1               0.500000
1
0 0 1
1 0
```

Barabar scores par loss log 2 = 0.693147 hota hai, aur li hui comic utni hi upar jaati hai jitni chhodi hui neeche.

## Samasya samjho

- Lesson ka loss uske apne hilne se pehle, lekin pichhle sab lessons ke baad naapa jaata hai.
- Order score `took` se banta hai, lessons se nahi, aur aakhri numbers leta hai.
- Har student ki baat barabar ginti hai, chahe usne kitni bhi comics li hon.

> **Note:** Sirf badhat maayne rakhti hai, isliye ek student ke sab scores mein barabar maatra jodne se kuch nahi badalta. Ye numbers order ke liye achhe hain, stars guess karne ke liye nahi.

## Hal tak pahuncho

### Example 1: sabka ek ek number

Maano p = 1, li hui 0, chhodi hui 1, rate 1, koi penalty nahi. Badhat −1 hai, loss 1.313, g = 0.731. Naya p 1 − 0.731 = 0.269 hai, li hui comic 0.731, chhodi hui 0.269. Ab badhat 0.124 hai.

**Kyun ye example?** Ek hi step order palat deta hai, aur p dikhata hai ki purani values kaise lagti hain.

### Brute force

Har student ke liye comics ke saare pairs compare karo: 62,500 tak pairs guna 300 students, yaani lagbhag 19 million comparisons.

### Optimal

Kuch bhi likhne se pehle student ki row copy karo aur dono comics ka gap nikalo. Phir $g = 1 / (1 + \exp(x))$, jahan $x$ par ek had hai taaki exponential finite rahe. Badhat sambhal kar rakho aur ant mein `logaddexp(0, -x)` se loss nikalo. Order ke liye student ke chhode hue scores sort karo; har li hui comic ke liye do binary searches neeche walon ki ginti aur barabar tak ki ginti dete hain, aur unke sum ka aadha hi points hain.

## Code likho

Input padho, `learn_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s f + students * comics log comics) hai aur extra space O((students + comics) f) hai.

Aam galti: `p = P[u]` likhna aur phir `P[u]` ko wahin badal dena. Tab naam `p` bhi badal jaata hai, aur dono comics galat row se hilti hain.

**Ranking ke liye farq se seekho aur logarithm ko sambhalo.**
