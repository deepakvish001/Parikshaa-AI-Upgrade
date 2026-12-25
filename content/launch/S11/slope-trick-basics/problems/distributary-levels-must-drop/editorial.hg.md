## Samasya

**Har branch ko uske feeder se kam se kam d_i neeche karo, sabse kam total badlaav ke saath.**

```text
Input       Output
4           3
10 12 8 7
1 1
1 1
2 2
```

Sirf reach 2 niyam todti hai: use zyada se zyada 9 hona chahiye. 12 se 9 par lane me 3 lagta hai, aur 7 wali reach 4 tab bhi usse 2 neeche hai. Isse sasta kuch nahi.

## Samasya samjho

- `p_i` reach i ka feeder hai, aur uska number chhota hai.
- `d_i` feeder se reach i tak sabse chhota drop hai. Ye 0 bhi ho sakta hai.
- Naye levels 0 se neeche ja sakte hain.

> **Note:** Bade number wali reaches se reach 1 ki taraf jaane par har branch apne feeder se pehle aati hai.

## Hal tak pahuncho

### Example 1: ek feeder aur do branches

Feeder 4 par aur do branches 8 aur 9 par lo, sab drops 0. Dono branches feeder se upar nahi ho sakti. Feeder ko 8 par uthao to 4 lagta hai, phir 9 wali branch ko 8 par lane me 1, total 5. 9 par uthane me 5 lagta hai. 4 par rakhne me 4 + 5 = 9. To jawab 5 hai.

**Kyun ye example?** Sirf neeche karna ya sirf upar karna best nahi, aur ye is par depend karta hai ki kitni branches dhakel rahi hain.

### Brute force

Reaches aur levels ki table. Levels 10^9 tak hain, to ye ban hi nahi sakti.

### Optimal

F(x) maano subtree ka sabse sasta kaam jab uski top reach zyada se zyada x par ho. F convex hai aur kabhi nahi badhta, to slope badalne wale points ka max-heap use batata hai. Bachchon ke functions heaps merge karke judte hain. Unki limit x - d hai, to har child heap d se shift hota hai. Phir reach ka apna kharch |level - a| jodo: a do baar push karo aur top pop karo, kaam me top - a jodo. Hamesha chhota heap bade me daalo.

## Code likho

Input padho, `branchCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:distributary-levels-must-drop-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: lazy shifts badle bina heaps merge karna, ya hamesha child ko feeder me daalna.

**Tree par convex functions apne heaps milaakar judte hain.**
