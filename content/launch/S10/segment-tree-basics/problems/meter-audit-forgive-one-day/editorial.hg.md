## Samasya

**Dino ki range me aisa best stretch sum nikalo jisme ek din kaat sakte ho, jab records badalte rehte hain.**

```text
Input      Output
4 3        13
5 -8 6 2   13
2 1 4
1 2 -1
2 1 4
```

Chaaron din rakhkar -8 kaatne par 13 milta hai, jo bina removal wale har stretch se zyada hai.

## Samasya samjho

- Type 1 event ek din sudharta hai.
- Stretch lagataar din hain, aur unme se zyada se zyada ek hat-ta hai.
- Score me kam se kam ek din rehna chahiye.

> **Note:** Pehle best stretch chunkar phir uska sabse bura din hatana kaafi nahi, kyunki removal lamba stretch lene layak bana sakta hai.

## Hal tak pahuncho

### Example 1: ek gehra gaddha

9, -30, 4, 4, -3, 4 lo. Bina removal best 9 hai, ya stretch 4, 4, -3, 4. Ek removal se wo stretch -3 hata kar 12 deta hai. 9 se end tak ka stretch -30 hataakar 9 + 4 + 4 - 3 + 4 = 18 deta hai.

**Kyun ye example?** Removal se best stretch hi badal jaata hai.

### Brute force

Saare stretches aur saare removals try karo: har sawaal par karib n^3 kaam.

### Optimal

Thodi der ke liye khaali hisson ko 0 maano. Node total, sabse chhota negative din, aur best start, end aur inside rakhta hai, saade aur ek removal ke saath. Removal wala start ya to left child ka hai, ya poora left plus right ka removal wala start, ya poora left minus uska sabse chhota din plus right ka saada start. End iska ulta hai. Beech paar karne wala stretch din ya left ke end me hatata hai ya right ke start me. Sawaal ke nodes left se right merge karo. Sabse bada din positive na ho to wahi jawab hai.

## Code likho

Input padho, `bestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meter-audit-forgive-one-day-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: har din negative hone par 0 lautana.

**Ek removal allow ho to node double ho jaata hai: har best value ki doosri copy.**
