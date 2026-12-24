## Samasya

**Har pack aur start day ke liye gino ki pack lagataar kitne din poore cover karta hai.**

```text
Input       Output
5 3         3
4 2 5 1 3   2
1 11        0
3 6
3 4
```

Pehla check 4 + 2 + 5 = 11 MB cover karta hai, yaani teen din. Doosra 5 + 1 = 6 MB, yaani do din. Teesra pack day 3 se hi chhota hai, to ek bhi din nahi.

## Samasya samjho

- `used[i]` ek din ka forecast hai, aur wo hamesha kam se kam 1 hai.
- Ek check agle check ke liye kuch nahi badalta.
- Ginti day `n` par ruk jaati hai, chahe data bacha ho.

> **Note:** Ye interview ka aam follow-up hai. Pehla sawaal ek check ka hota hai; phir interviewer poochta hai ki hazaaron checks ke liye kya badloge. Pehle seedhe loop ki cost bolo, phir sudhaaro.

## Hal tak pahuncho

### Example 1: ek start, do packs

Din lo 3, 3, 8, 2. Running totals 0, 3, 6, 14, 16 hain. Day 2 se 9 ka pack total 3 + 9 = 12 tak ja sakta hai. 12 ke andar aakhri total 6 hai, day 2 ke baad, to ek din cover hua. 13 ka pack 16 tak ja sakta hai, to day 2, 3 aur 4 cover hote hain.

**Kyun ye example?** Do packs me sirf 4 MB ka farak hai, par bada din jawab tay karta hai.

### Brute force

Har check ke liye din-din chalo aur ghatao. Ek check 50000 steps le sakta hai, aur 20000 checks milkar ek billion steps banate hain.

### Optimal

Saara use positive hai, to running totals sirf badhte hain. Unhe ek baar banao. Day `l` se `x` MB wala check har us din ko allow karta hai jiska total zyada se zyada `total[l-1] + x` ho. Binary search aisa aakhri din dhoondhta hai, aur jawab us din ka number minus `l - 1` hai.

## Code likho

Input padho, `daysCovered` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:data-pack-lasts-how-many-days-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: totals ko 32-bit integer me rakhna. Sum 5 · 10^10 tak ja sakta hai.

**Fixed data par bahut range sawaal ho to ek baar taiyaari karo, phir tez jawab do.**
