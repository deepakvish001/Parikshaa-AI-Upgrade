## Samasya

**Har sunne wale ke weights kitne teekhe hain, ye plain scores aur root `d` se divide kiye scores dono ke saath naapo.**

```text
Input     Output
1         0.866813 0.636311 0.665241 1.200893
1 3 4
1 1 1 1
1 1 1 1
1 1 0 0
0 0 0 0
```

Scores 4, 2, 0 aadhe hokar 2, 1, 0 bante hain; sabse bada weight 0.87 se 0.67 par aata hai aur entropy lagbhag 0.64 bits se 1.20 bits ho jaati hai.

## Samasya samjho

- Bada top weight aur chhoti entropy, dono ka matlab hai teekhi row.
- Entropy kabhi `n` ke base 2 logarithm se zyada nahi hoti.
- `d` = 1 par root 1 hai, isliye dono hisse ek jaise hain.

> **Note:** Agar query aur key ke numbers random hain aur unka phailaav 1 hai, to har guna-phal ka phailaav 1 hai aur `d` ke jod ka phailaav root `d`. Usi root se divide karne par wo wapas 1 ho jaata hai. Bahut teekhe softmax ke gradients bhi 0 ke paas hote hain, isliye model dheere seekhta hai.

## Hal tak pahuncho

### Example 1: size 16

`d` = 16 par scores 8 aur 0 badal kar 2 aur 0 hote hain. Plain weights 0.99966 aur 0.00034 hain: entropy lagbhag 0.004 bits. Calm weights 0.881 aur 0.119 hain: entropy 0.527 bits.

**Kyun ye example?** Ek division lagbhag band faisle ko phir se khula bana deta hai.

### Brute force

Seedhe loops se ek ek sunne wala lo. 200,000 jodon aur lambi keys par ye Python mein kai million steps hain.

### Optimal

Ek matrix product se saare plain scores milte hain. Ek helper table leta hai, har row ka sabse bada score ghatata hai, weights banata hai aur har row ka sabse bada weight aur entropy deta hai. Use do baar bulao. Jahan weight 0 hai wahan logarithm ke andar 1 rakho taaki term 0 ho.

## Code likho

Input padho, `calm_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * n * d) hai aur extra space O(m * n) hai.

Aam galti: Bolne walon ki ginti ke root se divide karna. Scores key ki lambai se badhte hain, keys ki ginti se nahi.

**Lambi keys scores ko tez karti hain; root `d` awaaz wapas kam kar deta hai.**
