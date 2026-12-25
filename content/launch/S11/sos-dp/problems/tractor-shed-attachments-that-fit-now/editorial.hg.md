## Samasya

**Shed ko sahi rakho aur har tractor par fit hone wale attachments gino.**

```text
Input   Output
6 3     2
+ 1     2
+ 6
+ 3
? 3
- 1
? 7
```

Tractor 3 ke paas points 0 aur 1 hain. Attachment 1 ko point 0 chahiye aur attachment 3 ko dono, to do fit hain. Attachment 6 ko point 2 chahiye, wo fit nahi.

## Samasya samjho

- Attachment tab fit hota hai jab uske saare bits tractor ke bits ke andar hon.
- `-` sirf ek copy hatata hai.
- Jawab us pal ke shed ka hai.

> **Note:** Sawaalon ke beech shed badalta hai, to ek baar bani table bekaar hai.

## Hal tak pahuncho

### Example 1: chaar hook points, low half bits 0 aur 1 hain

Attachment 6 jodo. Uska low half 2 aur high half 1 hai, to rows 1 aur 3 me column 2 par 1 jodo. Tractor 7 poochho: uski row 1 aur low half 3 hai, to row 1 ke columns 0 se 3 jodo. Sum 1 hai.

**Kyun ye example?** Isse dikhta hai ki do halves ko do alag operations kaise sambhalte hain.

### Brute force

Attachments ki list rakho aur har sawaal par sab check karo, limit par karib 900 million checks. `y` ke saare submasks jodna bhi har sawaal par 65536 steps leta hai, wo bhi slow.

### Optimal

Har mask ko high half aur low half me likho. `table[H][l]` rakho: un attachments ki ginti jinka low half theek `l` aur high half `H` ke andar hai. Attachment `x` ka badlav un rows `H` ko chhoota hai jinme uska high half hai, column `low(x)` par: zyada se zyada 256 cells. `y` ka sawaal row `high(y)` padhta hai aur un columns ko jodta hai jo `low(y)` ke subsets hain: phir zyada se zyada 256 cells. Har fit attachment theek ek baar, apne low half ke column me, gina jaata hai.

## Code likho

Input padho, `shedQueries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tractor-shed-attachments-that-run]]

Time complexity O(q · 2^(m/2)) hai aur extra space O(2^m) hai.

Aam galti: submask loop ko 0 se pehle rokna, ya shed ko set ki tarah rakhna jisse barabar attachments gayab ho jaate hain.

**Jab updates aur queries dono zyada hon, to aadhe-aadhe bits dono ko do.**
