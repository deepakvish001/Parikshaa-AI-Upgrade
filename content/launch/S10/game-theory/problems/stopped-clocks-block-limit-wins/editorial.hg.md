## Samasya

**Wo limits gino jinme chalne wale ki position haari hui hai.**

```text
Input   Output
2 10    3
2 2
4 4
```

Ghadi 2 aur 4 band hain. Unki values sirf limits 1, 2 aur 3 par barabar hain.

## Samasya samjho

- Do baar ulatna flip ko mita deta hai.
- Move chalti ghadiyon ko band bhi kar sakti hai.
- M aur positions bahut bade ho sakte hain.

> **Note:** Aise flip wale games har band ghadi ke ek game me toot jaate hain.

## Hal tak pahuncho

### Example 1: teen ghadiyan

Ghadi 1, 2, 3 band karo. L = 1 par har value 1 hai, to XOR 1. L = 2 ya zyada par values 1, 2, 1 hain aur XOR 2. Koi limit achhi nahi.

**Kyun ye example?** Isse dikhta hai ki limit badhne par ghadi 2 ki value badalti hai.

### Brute force

Har limit ke liye har value mex se nikaalo. 10^18 ke aas paas positions par ye namumkin hai.

### Optimal

Band ghadi x ki value L tak ki block lengths par, block ki baaki ghadiyon ki values ke XOR ka mex hai. Chhota program pattern dikhata hai: lowbit(x), P par capped, jahan P L se bada na hone wala sabse bada power of two hai. To P se 2P - 1 tak saari L ek jaisi hain. 1..x ka XOR: 2^b < P wali values ki ginti ki parity x XOR (x >> 1) ka bit b hai. P ke barabar values ki ginti x >> log P hai, jiski parity x AND P hai. Dono hisse pehle saari ranges par XOR kar lo, phir har P par ek step.

## Code likho

Input padho, `countLimits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stopped-clocks-block-limit-win-run]]

Time complexity O(m + 60) hai aur extra space O(1) hai.

Aam galti: cap bhool jaana, ya M ke aage tak poora block ginna.

**Formula andaaze se pehle chhoti Grundy values print karke dekho.**
