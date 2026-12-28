## Samasya

**Pata karo ki saare blocks kitne tez ho sakte hain taaki stream chahe gaye variance par khatam ho, aur ek aam rule ko jaancho.**

```text
Input     Output
1         1.414213562 0.000000000 -1.000000000
2 3 1     0.352182518
1 1
4 1 0.5
```

Gain 1 wale do blocks ko 1 se 4 tak jaana hai, isliye har ek ko variance double karna hai. Uske liye a = 1 chahiye, aur do blocks ke saath c = √2.

## Samasya samjho

- Jawab `c` hai, multiplier nahi: multiplier ke liye `N` ke root se divide karo.
- Stream sirf badh sakti hai, isliye `v0` se neeche wale target ka jawab `-1` hai.
- Logarithm ka base 10 hai aur usme `v0` bhi shamil hai.

> **Note:** Network kitna bhi deep ho, rule aakhri variance ko seema mein rakhta hai. Gains 1 ke paas hon to wo shuruaat ka lagbhag 2.72 guna hota hai.

## Hal tak pahuncho

### Example 1: do alag blocks

v0 = 1, gains 2 aur 6, target 21 lo. s = a² ke saath growth (1 + 2s)(1 + 6s) hai. s = 0.5 par 2 · 4 = 8, chhota. s = 2 par 5 · 13 = 65, bada. s = 1 par 3 · 7 = 21. Isliye a = 1 aur c = √2.

**Kyun ye example?** Average gain 4 usi jagah (1 + 4)² = 25 deta, 21 nahi.

### Brute force

Har target ko alag se dhoondho, blocks par loop chala kar. 20 targets aur 100,000 blocks ke saath ye karodon logarithms hain.

### Optimal

Jin hisson ka correlation nahi, unke variance judte hain, isliye block i variance ko 1 + s·g se multiply karta hai, jahan s = a². Alag gains ke liye koi seedha formula nahi hai, par logs ka sum s ke saath badhta hai. Sum zyada se zyada s guna gains ka sum hai, isse neeche ki seema milti hai. Sabse tez block akela upar ki seema deta hai. Unke beech log scale par aadha karte jao, har koshish mein ek array operation.

## Code likho

Input padho, `tune_branches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · N · 45) hai aur extra space O(N) hai.

Aam galti: Shuruaat mein a² guna gains ka sum jod dena. Har block ko pehle se badhi hui stream milti hai, isliye factors multiply hote hain.

**Lambe product ko logs ke sum mein badlo, aur wahan dhoondho jahan wo sirf badh sakta hai.**
