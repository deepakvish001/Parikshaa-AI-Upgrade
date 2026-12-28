## Samasya

**Baar baar wo do groups jodo jinse kul spread sabse kam badhe, aur har jod likhte jao.**

```text
Input   Output
1       0 1 2.000000 2
4 1     2 3 8.000000 2
0       4 5 64.000000 4
2
7
11
```

0 aur 2 wale stalls sabse paas hain, phir 7 aur 11, aur aakhri jod dono centres ke beech ki distance 8 ka daam deta hai.

## Samasya samjho

- Group number kabhi wapas nahi aata: har jod naya number banata hai.
- `cost` squared distance ki badhat hai, distance nahi.
- `0.000001` se kam farq wali costs tie hain, jise group numbers tay karte hain.

> **Note:** Saari costs ka sum sabhi stalls ka apne common centre se spread hai. Sample 1 mein ye 2 + 8 + 64 = 74 hai, apne program ko jaanchne ka tez tareeka.

## Hal tak pahuncho

### Example 1: ek gali ke teen stalls

Stalls 0, 3 aur 4 par hain. Pairs ki cost 4.5, 8 aur 0.5 hai, isliye 3 aur 4 pehle judte hain. Unka centre 3.5 hai aur size 2. 0 wale stall ko jodne ki cost (1 · 2 / 3) · 12.25 = 8.1667 hai. Sum 8.6667 teeno ka 7/3 ke aas paas spread hai.

**Kyun ye example?** Ye sabse chhota case hai jahan sizes 1 aur 2 alag hain aur cost badal dete hain.

### Brute force

Har union banao aur uska spread stalls se naapo. 600 stalls par ye billions steps hain.

### Optimal

Group ke apne centre se common centre par jaane se size guna squared shift judta hai. Dono groups ke liye ise jodo to sizes aur centres wala chhota formula milta hai. Zinda groups ki cost table number ke kram mein rakho. Tie limit ke andar pehli entry lo, uski do rows aur columns hatao, aur naye group ki row ant mein jodo.

## Code likho

Input padho, `cheapest_merges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) simple steps, all inside NumPy hai aur extra space O(n^2) hai.

Aam galti: Naye centre ko purane centres ke theek beech mein rakhna. Bade group ko use apni taraf kheenchna chahiye.

**Ek jod ko jo chahiye, wo sab sizes aur centres yaad rakhte hain.**
