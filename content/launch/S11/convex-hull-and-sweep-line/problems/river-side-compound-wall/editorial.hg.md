## Samasya

**Us rectangle ki teen deewaron ki sabse kam total length batao jisme saare posts aayein aur khuli side do posts se guzre.**

```text
Input   Output
5       16.000000000
0 0
10 0
10 3
0 3
5 1
```

Posts 10 by 3 ka rectangle banate hain aur ek post andar hai. Lambi side khuli rakhne par 10 + 3 + 3 = 16 lagta hai.

## Samasya samjho

- Khuli side posts ke bahari kinare par hai, kyunki har post rectangle me hai.
- Teen deewaron me ek khuli side jitni lambi hai aur do height jitni.
- Saare posts ek line par hon to jawab us line ki length hai.

> **Note:** To cost `width + 2 * height` hai, khuli side ke saath aur uske across naapi hui.

## Hal tak pahuncho

### Example 1: ek kund corner wala triangle

Posts (0, 0), (10, 0), (15, 2). Khuli side neeche: posts uske saath 0 se 15 tak jaate hain, width 15, height 2, to 19. Baaki sides par lagbhag 15.13 + 2 * 1.32 aur 14.67 + 2 * 3.71 aata hai. Jawab lagbhag 17.77 hai.

**Kyun ye example?** Ek post neeche wali edge ke sire se aage hai, to width edge se badi hai.

### Brute force

Posts ka har joda khuli side maan kar saare posts naapo. Ye cubic hai aur 20000 ke liye bahut slow.

### Optimal

Khuli side do posts se guzarti hai aur saare posts ek taraf hain, to wo kisi hull edge ke saath chalti hai. Edge ki disha `e` ke liye width, `e` ke saath sabse bada minus sabse chhota dot product hai, aur height sabse bada cross product, sab `e` ki length se divide. Edge hull par ghoomti hai to front, far aur back corners sirf aage badhte hain. Isliye sorting ke baad teen pointers saari edges linear time me nipta dete hain.

## Code likho

Input padho, `shortestWall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:river-side-compound-wall-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: width ko edge ke pehle post se shuru karna, ya maan lena ki sabse chhota area sabse chhoti deewar dega.

**Calipers har us cost par chalte hain jo edge ke saath aur across ke extremes se banti hai.**
